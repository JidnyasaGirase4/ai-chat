import { useTheme } from '../../context/ThemeContext';
import { SunIcon, MoonIcon } from './Icons';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      <span className="theme-toggle__icon-wrapper">
        <span className={`theme-toggle__icon ${isDark ? 'theme-toggle__icon--hidden' : ''}`}>
          <MoonIcon size={18} />
        </span>
        <span className={`theme-toggle__icon ${!isDark ? 'theme-toggle__icon--hidden' : ''}`}>
          <SunIcon size={18} />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
