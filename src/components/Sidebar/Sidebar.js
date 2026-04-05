import { useState } from 'react';
import ThemeToggle from '../Common/ThemeToggle';
import {
  PlusIcon,
  TrashIcon,
  MessageIcon,
  SparkleIcon,
  CloseIcon,
  SearchIcon,
} from '../Common/Icons';
import { formatTimestamp, truncateText } from '../../utils/helpers';
import { APP_NAME } from '../../utils/constants';
import { useLanguage } from '../../context/LanguageContext';
import './Sidebar.css';

const Sidebar = ({
  sessions,
  activeSessionId,
  currentTime,
  onNewChat,
  onSwitchSession,
  onDeleteSession,
  isOpen,
  onClose,
}) => {
  const [hoveredSession, setHoveredSession] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSessions = normalizedQuery
    ? sessions.filter((session) => {
        const titleMatch = session.title.toLowerCase().includes(normalizedQuery);
        const messageMatch = session.messages.some((message) => {
          const attachmentNames = (message.attachments || [])
            .map((attachment) => attachment.name)
            .join(' ');

          return `${message.content} ${attachmentNames}`.toLowerCase().includes(normalizedQuery);
        });

        return titleMatch || messageMatch;
      })
    : sessions;

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__header">
          <div className="sidebar__logo">
            <div className="sidebar__logo-icon">
              <SparkleIcon size={20} />
            </div>
            <span className="sidebar__logo-text">{APP_NAME}</span>
          </div>
          <button className="sidebar__close" onClick={onClose} type="button">
            <CloseIcon size={20} />
          </button>
        </div>

        <button className="sidebar__new-chat" onClick={onNewChat} type="button">
          <PlusIcon size={18} />
          <span>{t('sidebar.newChat')}</span>
        </button>

        <div className="sidebar__search">
          <SearchIcon size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t('sidebar.searchPlaceholder')}
            aria-label={t('sidebar.searchPlaceholder')}
          />
        </div>

        <div className="sidebar__sessions">
          <div className="sidebar__section-label">{t('sidebar.chatHistory')}</div>
          <nav className="sidebar__session-list">
            {filteredSessions.map((session) => (
              <div
                key={session.id}
                className={`sidebar__session ${
                  session.id === activeSessionId ? 'sidebar__session--active' : ''
                }`}
                onClick={() => onSwitchSession(session.id)}
                onMouseEnter={() => setHoveredSession(session.id)}
                onMouseLeave={() => setHoveredSession(null)}
              >
                <MessageIcon size={16} />
                <div className="sidebar__session-info">
                  <span className="sidebar__session-title">
                    {truncateText(session.title, 28)}
                  </span>
                  <span className="sidebar__session-time">
                    {formatTimestamp(session.updatedAt, currentTime)}
                  </span>
                </div>
                {(hoveredSession === session.id || session.id === activeSessionId) && (
                  <button
                    className="sidebar__session-delete"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDeleteSession(session.id);
                    }}
                    aria-label={t('sidebar.deleteChat')}
                    type="button"
                  >
                    <TrashIcon size={14} />
                  </button>
                )}
              </div>
            ))}
            {filteredSessions.length === 0 && (
              <div className="sidebar__empty">{t('sidebar.noResults')}</div>
            )}
          </nav>
        </div>

        <div className="sidebar__footer">
          <ThemeToggle />
          <div className="sidebar__footer-info">
            <span className="sidebar__footer-version">v1.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
