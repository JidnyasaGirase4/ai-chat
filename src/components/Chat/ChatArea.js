import { useEffect, useRef, useCallback } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingIndicator from './LoadingIndicator';
import ErrorBanner from './ErrorBanner';
import WelcomeScreen from './WelcomeScreen';
import { MESSAGE_ROLES } from '../../utils/constants';
import './ChatArea.css';

const ChatArea = ({
  session,
  currentTime,
  isLoading,
  error,
  onSendMessage,
  onDeleteMessage,
  onEditMessage,
  onClearError,
}) => {
  const messagesEndRef = useRef(null);
  const chatBodyRef = useRef(null);

  // Filter out the welcome message for "empty" check
  const userMessages = session.messages.filter((m) => m.role === MESSAGE_ROLES.USER);
  const showWelcome = userMessages.length === 0;

  // Find latest AI message for typing animation
  const aiMessages = session.messages.filter((m) => m.role === MESSAGE_ROLES.ASSISTANT);
  const latestAiId = aiMessages.length > 0 ? aiMessages[aiMessages.length - 1].id : null;

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [session.messages, isLoading, scrollToBottom]);

  const handleSelectPrompt = (prompt) => {
    onSendMessage(prompt);
  };

  if (showWelcome) {
    return (
      <div className="chat-area">
        <WelcomeScreen onSelectPrompt={handleSelectPrompt} />
        <ErrorBanner message={error} onDismiss={onClearError} />
        <ChatInput onSend={onSendMessage} isLoading={isLoading} />
      </div>
    );
  }

  return (
    <div className="chat-area">
      <div className="chat-area__messages" ref={chatBodyRef}>
        {session.messages
          .filter((m) => m.id !== 'welcome')
          .map((message) => (
            <ChatMessage
              key={message.id}
              currentTime={currentTime}
              isBusy={isLoading}
              onDeleteMessage={onDeleteMessage}
              onEditMessage={onEditMessage}
              message={message}
              isLatestAi={message.id === latestAiId}
            />
          ))}
        {isLoading && <LoadingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      <ErrorBanner message={error} onDismiss={onClearError} />
      <ChatInput onSend={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatArea;
