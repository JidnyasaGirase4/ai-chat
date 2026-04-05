import { CloseIcon } from '../Common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import './ErrorBanner.css';

const ErrorBanner = ({ message, onDismiss }) => {
  const { t } = useLanguage();

  if (!message) return null;

  return (
    <div className="error-banner" role="alert">
      <div className="error-banner__content">
        <span className="error-banner__icon">!</span>
        <p className="error-banner__message">{message}</p>
      </div>
      <button className="error-banner__close" onClick={onDismiss} aria-label={t('errors.dismiss')}>
        <CloseIcon size={16} />
      </button>
    </div>
  );
};

export default ErrorBanner;
