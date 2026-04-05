export const STORAGE_KEYS = {
  CHAT_SESSIONS: 'ai_chat_sessions',
  ACTIVE_SESSION: 'ai_chat_active_session',
  THEME: 'ai_chat_theme',
  LANGUAGE: 'ai_chat_language',
};

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
};

export const MESSAGE_ROLES = {
  USER: 'user',
  ASSISTANT: 'assistant',
  SYSTEM: 'system',
};

export const APP_NAME = 'ThinkWave';
export const APP_LOCALE = 'en-IN';
export const APP_TIME_ZONE = 'Asia/Kolkata';

export const WELCOME_MESSAGE = {
  id: 'welcome',
  role: MESSAGE_ROLES.ASSISTANT,
  content:
    "Hello! I'm ThinkWave, your intelligent assistant. How can I help you today? You can ask me anything - from coding questions to creative writing, analysis, and more.",
  timestamp: new Date().toISOString(),
};

export const SUGGESTED_PROMPTS = [
  {
    icon: 'ðŸ’¡',
    title: 'Explain a concept',
    prompt: 'Explain quantum computing in simple terms',
  },
  {
    icon: 'âœï¸',
    title: 'Help me write',
    prompt: 'Write a professional email to request a meeting',
  },
  {
    icon: 'ðŸ§‘â€ðŸ’»',
    title: 'Write code',
    prompt: 'Write a Python function to sort a list using merge sort',
  },
  {
    icon: 'ðŸ”',
    title: 'Analyze something',
    prompt: 'What are the pros and cons of microservices vs monolith architecture?',
  },
];
