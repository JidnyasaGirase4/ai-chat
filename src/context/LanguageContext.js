import { createContext, useContext, useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_OPTIONS,
  PROMPT_TEMPLATES_BY_LANGUAGE,
  SUGGESTED_PROMPTS_BY_LANGUAGE,
  UI_TEXT,
  getNestedValue,
} from '../utils/i18n';

const LanguageContext = createContext();

const interpolate = (template, variables = {}) => {
  return Object.entries(variables).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template
  );
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    return storage.getLanguage() || DEFAULT_LANGUAGE;
  });

  useEffect(() => {
    storage.setLanguage(language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage) => {
    const exists = LANGUAGE_OPTIONS.some((option) => option.code === nextLanguage);
    if (exists) {
      setLanguageState(nextLanguage);
    }
  };

  const t = (path, variables) => {
    const currentValue = getNestedValue(UI_TEXT[language], path);
    const fallbackValue = getNestedValue(UI_TEXT[DEFAULT_LANGUAGE], path);
    const resolved = currentValue ?? fallbackValue ?? path;

    return typeof resolved === 'string' ? interpolate(resolved, variables) : resolved;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        languageOptions: LANGUAGE_OPTIONS,
        suggestedPrompts:
          SUGGESTED_PROMPTS_BY_LANGUAGE[language] || SUGGESTED_PROMPTS_BY_LANGUAGE[DEFAULT_LANGUAGE],
        promptTemplates:
          PROMPT_TEMPLATES_BY_LANGUAGE[language] || PROMPT_TEMPLATES_BY_LANGUAGE[DEFAULT_LANGUAGE],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

