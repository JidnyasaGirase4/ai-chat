import { useState, useRef, useEffect } from 'react';
import { SendIcon, PaperclipIcon, MicIcon, StopCircleIcon, CloseIcon } from '../Common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import { hasMessageContent, prepareAttachments, getAttachmentMeta } from '../../utils/attachments';
import './ChatInput.css';

const ChatInput = ({ onSend, isLoading }) => {
  const { language, promptTemplates, t } = useLanguage();
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [localError, setLocalError] = useState('');
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);
  const voiceBaseRef = useRef('');

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [input]);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop?.();
    };
  }, []);

  const handleSubmit = () => {
    if (!hasMessageContent(input, attachments) || isLoading) return;

    recognitionRef.current?.stop?.();
    onSend({ content: input, attachments });
    setInput('');
    setAttachments([]);
    setLocalError('');
    setIsListening(false);

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleTemplateClick = (prompt) => {
    setInput((prev) => (prev.trim() ? `${prev}\n${prompt}` : prompt));
    setLocalError('');
    textareaRef.current?.focus();
  };

  const handleOpenFiles = () => {
    fileInputRef.current?.click();
  };

  const handleFilesSelected = async (event) => {
    const { files } = event.target;
    if (!files?.length) return;

    try {
      const prepared = await prepareAttachments(files, t);
      setAttachments((prev) => [...prev, ...prepared]);
      setLocalError('');
    } catch (error) {
      setLocalError(error.message);
    } finally {
      event.target.value = '';
    }
  };

  const handleRemoveAttachment = (attachmentId) => {
    setAttachments((prev) => prev.filter((attachment) => attachment.id !== attachmentId));
  };

  const handleVoiceToggle = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setLocalError(t('errors.voiceUnsupported'));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let transcript = '';

        for (let index = 0; index < event.results.length; index += 1) {
          transcript += `${event.results[index][0].transcript} `;
        }

        setInput(`${voiceBaseRef.current}${transcript}`.trim());
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    voiceBaseRef.current = input.trim() ? `${input.trim()} ` : '';
    recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    setLocalError('');
    setIsListening(true);
    recognitionRef.current.start();
  };

  return (
    <div className="chat-input">
      <div className="chat-input__container">
        <div className="chat-input__wrapper">
          <div className="chat-input__templates">
            <div className="chat-input__templates-header">
              <span>{t('chat.promptTemplates')}</span>
              <span>{t('chat.promptTemplatesHint')}</span>
            </div>
            <div className="chat-input__template-list">
              {promptTemplates.map((template) => (
                <button
                  key={template.id}
                  className="chat-input__template-btn"
                  onClick={() => handleTemplateClick(template.prompt)}
                  type="button"
                >
                  {template.label}
                </button>
              ))}
            </div>
          </div>

          {attachments.length > 0 && (
            <div className="chat-input__attachments">
              {attachments.map((attachment) => (
                <div key={attachment.id} className="chat-input__attachment">
                  <div className="chat-input__attachment-info">
                    <span className="chat-input__attachment-name">{attachment.name}</span>
                    <span className="chat-input__attachment-meta">{getAttachmentMeta(attachment)}</span>
                  </div>
                  <button
                    className="chat-input__attachment-remove"
                    onClick={() => handleRemoveAttachment(attachment.id)}
                    type="button"
                    aria-label={t('chat.removeAttachment')}
                  >
                    <CloseIcon size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="chat-input__main">
            <textarea
              ref={textareaRef}
              className="chat-input__textarea"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('chat.placeholder')}
              rows={1}
              disabled={isLoading}
            />
            <div className="chat-input__actions">
              <input
                ref={fileInputRef}
                type="file"
                className="sr-only"
                multiple
                onChange={handleFilesSelected}
              />
              <button
                className="chat-input__tool-btn"
                type="button"
                onClick={handleOpenFiles}
                aria-label={t('chat.attachFiles')}
              >
                <PaperclipIcon size={18} />
              </button>
              <button
                className={`chat-input__tool-btn ${isListening ? 'chat-input__tool-btn--active' : ''}`}
                type="button"
                onClick={handleVoiceToggle}
                aria-label={isListening ? t('chat.stopVoice') : t('chat.startVoice')}
              >
                {isListening ? <StopCircleIcon size={18} /> : <MicIcon size={18} />}
              </button>
              <button
                className={`chat-input__send ${
                  hasMessageContent(input, attachments) && !isLoading ? 'chat-input__send--active' : ''
                }`}
                onClick={handleSubmit}
                disabled={!hasMessageContent(input, attachments) || isLoading}
                aria-label="Send message"
                type="button"
              >
                <SendIcon size={18} />
              </button>
            </div>
          </div>
        </div>
        {(localError || isListening) && (
          <p className={`chat-input__status ${localError ? 'chat-input__status--error' : ''}`}>
            {localError || t('chat.listening')}
          </p>
        )}
        <p className="chat-input__disclaimer">
          {t('chat.disclaimer')}
        </p>
      </div>
    </div>
  );
};

export default ChatInput;
