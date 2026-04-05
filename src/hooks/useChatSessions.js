import { useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { generateId, getSessionTitle } from '../utils/helpers';
import { MESSAGE_ROLES } from '../utils/constants';
import { sendMessage } from '../services/aiService';
import { buildPromptContent, hasMessageContent } from '../utils/attachments';
import { useLanguage } from '../context/LanguageContext';

const createWelcomeMessage = (welcomeText) => ({
  id: generateId(),
  role: MESSAGE_ROLES.ASSISTANT,
  content: welcomeText,
  timestamp: new Date().toISOString(),
});

const createNewSession = (title, welcomeText) => ({
  id: generateId(),
  title,
  messages: [createWelcomeMessage(welcomeText)],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
});

export const useChatSessions = () => {
  const { t, language } = useLanguage();
  const newChatTitle = t('sidebar.newChat');
  const welcomeMessage = t('chat.welcomeMessage');

  const [sessions, setSessions] = useState(() => {
    const saved = storage.getSessions();
    if (saved.length > 0) return saved;
    const initial = createNewSession(newChatTitle, welcomeMessage);
    return [initial];
  });

  const [activeSessionId, setActiveSessionId] = useState(() => {
    const saved = storage.getActiveSessionId();
    if (saved) return saved;
    const savedSessions = storage.getSessions();
    return savedSessions.length > 0 ? savedSessions[0].id : null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Persist to localStorage
  useEffect(() => {
    storage.saveSessions(sessions);
  }, [sessions]);

  useEffect(() => {
    storage.setActiveSessionId(activeSessionId);
  }, [activeSessionId]);

  useEffect(() => {
    if (!sessions.length) return;

    const activeExists = sessions.some((session) => session.id === activeSessionId);
    if (!activeSessionId || !activeExists) {
      setActiveSessionId(sessions[0].id);
    }
  }, [activeSessionId, sessions]);

  useEffect(() => {
    setSessions((prev) =>
      prev.map((session) => {
        const hasConversation = session.messages.some((message) => message.role === MESSAGE_ROLES.USER);
        if (hasConversation) {
          return session;
        }

        return {
          ...session,
          title: newChatTitle,
          messages: [createWelcomeMessage(welcomeMessage)],
        };
      })
    );
  }, [language, newChatTitle, welcomeMessage]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];

  const createSession = useCallback(() => {
    const newSession = createNewSession(newChatTitle, welcomeMessage);
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setError(null);
    return newSession.id;
  }, [newChatTitle, welcomeMessage]);

  const deleteSession = useCallback(
    (sessionId) => {
      setSessions((prev) => {
        const filtered = prev.filter((s) => s.id !== sessionId);
        if (filtered.length === 0) {
          const newSession = createNewSession(newChatTitle, welcomeMessage);
          setActiveSessionId(newSession.id);
          return [newSession];
        }
        if (sessionId === activeSessionId) {
          setActiveSessionId(filtered[0].id);
        }
        return filtered;
      });
    },
    [activeSessionId, newChatTitle, welcomeMessage]
  );

  const switchSession = useCallback((sessionId) => {
    setActiveSessionId(sessionId);
    setError(null);
  }, []);

  const sendUserMessage = useCallback(
    async (payload) => {
      const input = typeof payload === 'string' ? { content: payload, attachments: [] } : payload;
      const content = input?.content || '';
      const attachments = input?.attachments || [];

      if (!hasMessageContent(content, attachments) || isLoading) return;

      const userMessage = {
        id: generateId(),
        role: MESSAGE_ROLES.USER,
        content: content.trim(),
        attachments,
        timestamp: new Date().toISOString(),
      };

      // Add user message
      setSessions((prev) =>
        prev.map((s) => {
          if (s.id !== activeSessionId) return s;
          const updatedMessages = [...s.messages, userMessage];
          return {
            ...s,
            messages: updatedMessages,
            title: s.title === newChatTitle ? getSessionTitle(updatedMessages) : s.title,
            updatedAt: new Date().toISOString(),
          };
        })
      );

      setIsLoading(true);
      setError(null);

      try {
        const currentSession = sessions.find((s) => s.id === activeSessionId);
        const history = currentSession ? currentSession.messages : [];
        const response = await sendMessage(buildPromptContent(content, attachments), history);

        const aiMessage = {
          id: generateId(),
          role: MESSAGE_ROLES.ASSISTANT,
          content: response.content,
          timestamp: new Date().toISOString(),
          model: response.model,
        };

        setSessions((prev) =>
          prev.map((s) => {
            if (s.id !== activeSessionId) return s;
            return {
              ...s,
              messages: [...s.messages, aiMessage],
              updatedAt: new Date().toISOString(),
            };
          })
        );
      } catch (err) {
        setError(err.message || 'Something went wrong. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    [activeSessionId, isLoading, newChatTitle, sessions]
  );

  const deleteMessage = useCallback(
    (messageId) => {
      setSessions((prev) =>
        prev.map((session) => {
          if (session.id !== activeSessionId) return session;

          const messages = session.messages.filter((message) => message.id !== messageId);
          const hasUserMessages = messages.some((message) => message.role === MESSAGE_ROLES.USER);

          return {
            ...session,
            messages,
            title: hasUserMessages ? getSessionTitle(messages) : newChatTitle,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [activeSessionId, newChatTitle]
  );

  const editMessageAndRegenerate = useCallback(
    async (messageId, nextContent) => {
      if (isLoading) return;

      const currentSession = sessions.find((session) => session.id === activeSessionId);
      if (!currentSession) return;

      const messageIndex = currentSession.messages.findIndex((message) => message.id === messageId);
      const targetMessage = currentSession.messages[messageIndex];

      if (!targetMessage || targetMessage.role !== MESSAGE_ROLES.USER) {
        return;
      }

      if (!hasMessageContent(nextContent, targetMessage.attachments)) {
        setError(t('errors.editEmpty'));
        return;
      }

      const timestamp = new Date().toISOString();
      const updatedUserMessage = {
        ...targetMessage,
        content: nextContent.trim(),
        editedAt: timestamp,
        timestamp,
      };

      const preservedHistory = currentSession.messages.slice(0, messageIndex);
      const nextMessages = [...preservedHistory, updatedUserMessage];

      setSessions((prev) =>
        prev.map((session) =>
          session.id === activeSessionId
            ? {
                ...session,
                messages: nextMessages,
                title: getSessionTitle(nextMessages),
                updatedAt: timestamp,
              }
            : session
        )
      );

      setIsLoading(true);
      setError(null);

      try {
        const response = await sendMessage(
          buildPromptContent(updatedUserMessage.content, updatedUserMessage.attachments),
          preservedHistory
        );

        const aiMessage = {
          id: generateId(),
          role: MESSAGE_ROLES.ASSISTANT,
          content: response.content,
          timestamp: new Date().toISOString(),
          model: response.model,
        };

        setSessions((prev) =>
          prev.map((session) =>
            session.id === activeSessionId
              ? {
                  ...session,
                  messages: [...session.messages, aiMessage],
                  updatedAt: new Date().toISOString(),
                }
              : session
          )
        );
      } catch (err) {
        setError(err.message || 'Something went wrong. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    [activeSessionId, isLoading, sessions, t]
  );

  const clearError = useCallback(() => setError(null), []);

  return {
    sessions,
    activeSession,
    activeSessionId,
    isLoading,
    error,
    createSession,
    deleteSession,
    deleteMessage,
    editMessageAndRegenerate,
    switchSession,
    sendUserMessage,
    clearError,
  };
};
