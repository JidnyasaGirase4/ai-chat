import { BotIcon } from '../Common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import './LoadingIndicator.css';

const LoadingIndicator = () => {
  const { t } = useLanguage();

  return (
    <div className="loading-message">
      <div className="loading-message__avatar">
        <div className="loading-message__avatar-icon">
          <BotIcon size={18} />
        </div>
      </div>
      <div className="loading-message__body">
        <div className="loading-message__meta">
          <span className="loading-message__sender">ThinkWave</span>
          <span className="loading-message__status">{t('chat.thinking')}</span>
        </div>
        <div className="loading-message__dots">
          <span className="loading-message__dot" />
          <span className="loading-message__dot" />
          <span className="loading-message__dot" />
        </div>
        <div className="loading-message__skeleton">
          <div className="loading-message__skeleton-line loading-message__skeleton-line--long" />
          <div className="loading-message__skeleton-line loading-message__skeleton-line--medium" />
          <div className="loading-message__skeleton-line loading-message__skeleton-line--short" />
        </div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
