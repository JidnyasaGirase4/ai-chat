import { SparkleIcon, EditIcon, MessageIcon, BotIcon } from '../Common/Icons';
import { APP_NAME } from '../../utils/constants';
import { useLanguage } from '../../context/LanguageContext';
import './WelcomeScreen.css';

const promptIcons = {
  Idea: SparkleIcon,
  Write: EditIcon,
  Code: BotIcon,
  Analyze: MessageIcon,
};

const WelcomeScreen = ({ onSelectPrompt }) => {
  const { suggestedPrompts, t } = useLanguage();

  return (
    <div className="welcome">
      <div className="welcome__content">
        <div className="welcome__icon">
          <SparkleIcon size={40} />
        </div>
        <h1 className="welcome__title">
          {t('chat.welcomeTitle')} <span className="welcome__brand">{APP_NAME}</span>
        </h1>
        <p className="welcome__subtitle">
          {t('chat.welcomeSubtitle')}
        </p>

        <div className="welcome__prompts">
          {suggestedPrompts.map((item, index) => {
            const PromptIcon = promptIcons[item.icon] || SparkleIcon;

            return (
              <button
                key={item.title}
                className="welcome__prompt-card"
                onClick={() => onSelectPrompt(item.prompt)}
                style={{ animationDelay: `${index * 0.08}s` }}
                type="button"
              >
                <span className="welcome__prompt-icon">
                  <PromptIcon size={20} />
                </span>
                <div className="welcome__prompt-text">
                  <span className="welcome__prompt-title">{item.title}</span>
                  <span className="welcome__prompt-desc">{item.prompt}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
