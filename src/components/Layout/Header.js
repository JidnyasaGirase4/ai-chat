import { MenuIcon, DownloadIcon, GlobeIcon } from '../Common/Icons';
import ThemeToggle from '../Common/ThemeToggle';
import { APP_NAME } from '../../utils/constants';
import { formatCurrentDate } from '../../utils/helpers';
import { useLanguage } from '../../context/LanguageContext';
import './Header.css';

const Header = ({ onToggleSidebar, onExportChat, sessionTitle, currentTime }) => {
  const { language, setLanguage, languageOptions, t } = useLanguage();

  return (
    <header className="header">
      <div className="header__left">
        <button className="header__menu" onClick={onToggleSidebar} aria-label={t('header.toggleSidebar')}>
          <MenuIcon size={22} />
        </button>
        <div className="header__title-wrap">
          <h2 className="header__title">{sessionTitle || APP_NAME}</h2>
          <span className="header__date">{formatCurrentDate(currentTime)}</span>
        </div>
      </div>
      <div className="header__right">
        <button className="header__action" onClick={onExportChat} aria-label={t('header.exportChat')} type="button">
          <DownloadIcon size={16} />
          <span>{t('header.exportChat')}</span>
        </button>
        <label className="header__language">
          <GlobeIcon size={16} />
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label={t('sidebar.languageLabel')}
          >
            {languageOptions.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
