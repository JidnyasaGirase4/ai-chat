import { useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Header from './Header';
import ChatArea from '../Chat/ChatArea';
import { useChatSessions } from '../../hooks/useChatSessions';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useLanguage } from '../../context/LanguageContext';
import { exportSession } from '../../utils/exportChat';
import './AppLayout.css';

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentTime = useCurrentTime();
  const { language, t } = useLanguage();

  const {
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
  } = useChatSessions();

  const handleNewChat = () => {
    createSession();
    setSidebarOpen(false);
  };

  const handleSwitchSession = (id) => {
    switchSession(id);
    setSidebarOpen(false);
  };

  const handleExportChat = () => {
    if (!activeSession) return;

    exportSession(activeSession, {
      locale: language === 'hi' ? 'hi-IN' : 'en-IN',
      labels: {
        userLabel: t('chat.you'),
        attachmentsLabel: t('chat.attachmentSummary'),
      },
    });
  };

  return (
    <div className="app-layout">
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        currentTime={currentTime}
        onNewChat={handleNewChat}
        onSwitchSession={handleSwitchSession}
        onDeleteSession={deleteSession}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="app-layout__main">
        <Header
          currentTime={currentTime}
          onExportChat={handleExportChat}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sessionTitle={activeSession?.title}
        />
        <ChatArea
          currentTime={currentTime}
          onDeleteMessage={deleteMessage}
          onEditMessage={editMessageAndRegenerate}
          session={activeSession}
          isLoading={isLoading}
          error={error}
          onSendMessage={sendUserMessage}
          onClearError={clearError}
        />
      </main>
    </div>
  );
};

export default AppLayout;
