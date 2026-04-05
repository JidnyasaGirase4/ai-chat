import { useState, useEffect, useRef } from 'react';
import { MESSAGE_ROLES } from '../../utils/constants';
import { copyToClipboard, formatTimestamp } from '../../utils/helpers';
import { hasMessageContent, getAttachmentMeta } from '../../utils/attachments';
import { useLanguage } from '../../context/LanguageContext';
import { BotIcon, UserIcon, CopyIcon, CheckIcon, EditIcon, TrashIcon } from '../Common/Icons';
import './ChatMessage.css';

const ChatMessage = ({ message, isLatestAi, currentTime, onDeleteMessage, onEditMessage, isBusy }) => {
  const { role, content, timestamp, attachments = [] } = message;
  const isUser = role === MESSAGE_ROLES.USER;
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [displayedContent, setDisplayedContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(content);
  const typingRef = useRef(null);

  useEffect(() => {
    if (!isUser && isLatestAi && content) {
      setIsTyping(true);
      setDisplayedContent('');
      let index = 0;
      const speed = 8;

      typingRef.current = setInterval(() => {
        index += 1;
        setDisplayedContent(content.slice(0, index));
        if (index >= content.length) {
          clearInterval(typingRef.current);
          setIsTyping(false);
        }
      }, speed);

      return () => clearInterval(typingRef.current);
    }

    setDisplayedContent(content);
  }, [content, isLatestAi, isUser]);

  useEffect(() => {
    setEditValue(content);
  }, [content]);

  const handleCopy = async () => {
    const attachmentText = attachments.map((attachment) => attachment.name).join('\n');
    const success = await copyToClipboard([content, attachmentText].filter(Boolean).join('\n'));

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveEdit = async () => {
    if (!hasMessageContent(editValue, attachments)) return;
    await onEditMessage(message.id, editValue);
    setIsEditing(false);
  };

  const renderContent = (text) => {
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, i) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.slice(3, -3).split('\n');
        const lang = lines[0].trim();
        const code = lang ? lines.slice(1).join('\n') : lines.join('\n');
        return (
          <div key={i} className="message__code-block">
            {lang && <div className="message__code-lang">{lang}</div>}
            <pre><code>{code}</code></pre>
          </div>
        );
      }

      return (
        <span key={i}>
          {part.split('\n').map((line, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {renderInline(line)}
            </span>
          ))}
        </span>
      );
    });
  };

  const renderInline = (text) => {
    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
    formattedText = formattedText.replace(/`(.*?)`/g, '<code class="message__inline-code">$1</code>');

    if (formattedText.startsWith('### ')) {
      return <h4 className="message__heading" dangerouslySetInnerHTML={{ __html: formattedText.slice(4) }} />;
    }
    if (formattedText.startsWith('## ')) {
      return <h3 className="message__heading" dangerouslySetInnerHTML={{ __html: formattedText.slice(3) }} />;
    }
    if (formattedText.startsWith('- ') || formattedText.startsWith('* ')) {
      return <li className="message__list-item" dangerouslySetInnerHTML={{ __html: formattedText.slice(2) }} />;
    }

    const numMatch = formattedText.match(/^(\d+)\.\s/);
    if (numMatch) {
      return (
        <li
          className="message__list-item"
          dangerouslySetInnerHTML={{ __html: formattedText.slice(numMatch[0].length) }}
        />
      );
    }

    if (formattedText.startsWith('> ')) {
      return <blockquote className="message__blockquote" dangerouslySetInnerHTML={{ __html: formattedText.slice(2) }} />;
    }

    if (formattedText.startsWith('|') && formattedText.endsWith('|')) {
      const cells = formattedText.split('|').filter(Boolean).map((cell) => cell.trim());
      if (cells.every((cell) => cell.match(/^[-:]+$/))) return null;

      return (
        <div className="message__table-row">
          {cells.map((cell, index) => (
            <span key={index} className="message__table-cell" dangerouslySetInnerHTML={{ __html: cell }} />
          ))}
        </div>
      );
    }

    return <span dangerouslySetInnerHTML={{ __html: formattedText }} />;
  };

  const renderAttachments = () => {
    if (!attachments.length) return null;

    return (
      <div className="message__attachments">
        {attachments.map((attachment) => (
          <div key={attachment.id} className="message__attachment-card">
            {attachment.kind === 'image' && attachment.previewUrl ? (
              <img src={attachment.previewUrl} alt={attachment.name} className="message__attachment-image" />
            ) : null}
            <div className="message__attachment-copy">
              <span className="message__attachment-name">{attachment.name}</span>
              <span className="message__attachment-meta">{getAttachmentMeta(attachment)}</span>
              {attachment.kind === 'text' && attachment.excerpt ? (
                <pre className="message__attachment-excerpt">{attachment.excerpt}</pre>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`message ${isUser ? 'message--user' : 'message--ai'}`}>
      <div className="message__avatar">
        {isUser ? (
          <div className="message__avatar-icon message__avatar-icon--user">
            <UserIcon size={18} />
          </div>
        ) : (
          <div className="message__avatar-icon message__avatar-icon--ai">
            <BotIcon size={18} />
          </div>
        )}
      </div>

      <div className="message__body">
        <div className="message__meta">
          <span className="message__sender">{isUser ? t('chat.you') : 'ThinkWave'}</span>
          <span className="message__time">{formatTimestamp(timestamp, currentTime)}</span>
        </div>
        <div className="message__content">
          {isEditing ? (
            <div className="message__editor">
              <textarea
                className="message__editor-input"
                value={editValue}
                onChange={(event) => setEditValue(event.target.value)}
                placeholder={t('chat.editPlaceholder')}
                rows={4}
              />
              {renderAttachments()}
              <div className="message__editor-actions">
                <button
                  className="message__action-btn"
                  onClick={handleSaveEdit}
                  disabled={isBusy || !hasMessageContent(editValue, attachments)}
                  type="button"
                >
                  {t('chat.saveEdit')}
                </button>
                <button
                  className="message__action-btn"
                  onClick={() => {
                    setEditValue(content);
                    setIsEditing(false);
                  }}
                  disabled={isBusy}
                  type="button"
                >
                  {t('chat.cancel')}
                </button>
              </div>
            </div>
          ) : (
            <>
              {displayedContent ? renderContent(displayedContent) : null}
              {isTyping && <span className="message__cursor" />}
              {renderAttachments()}
            </>
          )}
        </div>
        {!isEditing && (!isUser ? !isTyping : true) && (
          <div className="message__actions">
            <button className="message__action-btn" onClick={handleCopy} aria-label="Copy message" type="button">
              {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              <span>{copied ? t('chat.copied') : t('chat.copy')}</span>
            </button>
            {isUser && (
              <button
                className="message__action-btn"
                onClick={() => setIsEditing(true)}
                disabled={isBusy}
                type="button"
              >
                <EditIcon size={14} />
                <span>{t('chat.edit')}</span>
              </button>
            )}
            {isUser && (
              <button
                className="message__action-btn"
                onClick={() => onEditMessage(message.id, message.content)}
                disabled={isBusy}
                type="button"
              >
                <CheckIcon size={14} />
                <span>{t('chat.regenerate')}</span>
              </button>
            )}
            <button
              className="message__action-btn"
              onClick={() => onDeleteMessage(message.id)}
              disabled={isBusy}
              type="button"
            >
              <TrashIcon size={14} />
              <span>{t('chat.delete')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
