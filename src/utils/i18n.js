export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'à¤¹à¤¿à¤‚à¤¦à¥€' },
];

export const UI_TEXT = {
  en: {
    sidebar: {
      newChat: 'New Chat',
      chatHistory: 'Chat History',
      searchPlaceholder: 'Search chat history...',
      noResults: 'No chats matched your search.',
      deleteChat: 'Delete chat',
      languageLabel: 'Language',
    },
    header: {
      toggleSidebar: 'Toggle sidebar',
      exportChat: 'Export chat',
    },
    chat: {
      placeholder: 'Message ThinkWave...',
      disclaimer: 'ThinkWave can make mistakes. Consider checking important information.',
      welcomeTitle: 'Welcome to',
      welcomeSubtitle: "Your intelligent AI assistant. Ask me anything - I'm here to help.",
      welcomeMessage:
        "Hello! I'm ThinkWave, your intelligent assistant. How can I help you today? You can ask me anything - from coding questions to creative writing, analysis, and more.",
      thinking: 'is thinking...',
      you: 'You',
      copy: 'Copy',
      copied: 'Copied',
      edit: 'Edit',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      regenerate: 'Regenerate',
      promptTemplates: 'Prompt templates',
      promptTemplatesHint: 'Tap a template to fill the input quickly.',
      attachFiles: 'Attach files',
      startVoice: 'Voice input',
      stopVoice: 'Stop voice input',
      listening: 'Listening...',
      attachmentSummary: 'Attachments',
      removeAttachment: 'Remove attachment',
      editPlaceholder: 'Update your message...',
      saveEdit: 'Save and regenerate',
      noTextMessage: 'Shared files',
      exportSuccess: 'Export chat',
    },
    errors: {
      dismiss: 'Dismiss error',
      voiceUnsupported: 'Voice input is not supported in this browser.',
      attachmentTooLarge: '{name} is too large. Please use files up to 5 MB.',
      attachmentReadFailed: 'Could not read {name}. Please try another file.',
      editEmpty: 'Please enter a message before regenerating.',
    },
  },
  hi: {
    sidebar: {
      newChat: 'à¤¨à¤ˆ à¤šà¥ˆà¤Ÿ',
      chatHistory: 'à¤šà¥ˆà¤Ÿ à¤¹à¤¿à¤¸à¥à¤Ÿà¥à¤°à¥€',
      searchPlaceholder: 'à¤šà¥ˆà¤Ÿ à¤¹à¤¿à¤¸à¥à¤Ÿà¥à¤°à¥€ à¤–à¥‹à¤œà¥‡à¤‚...',
      noResults: 'à¤†à¤ªà¤•à¥€ à¤–à¥‹à¤œ à¤¸à¥‡ à¤•à¥‹à¤ˆ à¤šà¥ˆà¤Ÿ à¤¨à¤¹à¥€à¤‚ à¤®à¤¿à¤²à¥€à¥¤',
      deleteChat: 'à¤šà¥ˆà¤Ÿ à¤¹à¤Ÿà¤¾à¤à¤‚',
      languageLabel: 'à¤­à¤¾à¤·à¤¾',
    },
    header: {
      toggleSidebar: 'à¤¸à¤¾à¤‡à¤¡à¤¬à¤¾à¤° à¤Ÿà¥‰à¤—à¤² à¤•à¤°à¥‡à¤‚',
      exportChat: 'à¤šà¥ˆà¤Ÿ à¤à¤•à¥à¤¸à¤ªà¥‹à¤°à¥à¤Ÿ à¤•à¤°à¥‡à¤‚',
    },
    chat: {
      placeholder: 'ThinkWave à¤•à¥‹ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤²à¤¿à¤–à¥‡à¤‚...',
      disclaimer: 'ThinkWave à¤—à¤²à¤¤à¥€ à¤•à¤° à¤¸à¤•à¤¤à¤¾ à¤¹à¥ˆà¥¤ à¤œà¤°à¥‚à¤°à¥€ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤à¤• à¤¬à¤¾à¤° à¤œà¤¾à¤‚à¤š à¤²à¥‡à¤‚à¥¤',
      welcomeTitle: 'à¤¸à¥à¤µà¤¾à¤—à¤¤ à¤¹à¥ˆ',
      welcomeSubtitle: 'à¤†à¤ªà¤•à¤¾ à¤¬à¥à¤¦à¥à¤§à¤¿à¤®à¤¾à¤¨ AI à¤¸à¤¹à¤¾à¤¯à¤•à¥¤ à¤•à¥à¤› à¤­à¥€ à¤ªà¥‚à¤›à¤¿à¤ - à¤®à¥ˆà¤‚ à¤®à¤¦à¤¦ à¤•à¥‡ à¤²à¤¿à¤ à¤¯à¤¹à¤¾à¤‚ à¤¹à¥‚à¤‚à¥¤',
      welcomeMessage:
        'à¤¨à¤®à¤¸à¥à¤¤à¥‡! à¤®à¥ˆà¤‚ ThinkWave à¤¹à¥‚à¤‚, à¤†à¤ªà¤•à¤¾ à¤¬à¥à¤¦à¥à¤§à¤¿à¤®à¤¾à¤¨ à¤¸à¤¹à¤¾à¤¯à¤•à¥¤ à¤†à¤œ à¤®à¥ˆà¤‚ à¤†à¤ªà¤•à¥€ à¤•à¥ˆà¤¸à¥‡ à¤®à¤¦à¤¦ à¤•à¤° à¤¸à¤•à¤¤à¤¾ à¤¹à¥‚à¤‚? à¤†à¤ª à¤®à¥à¤à¤¸à¥‡ à¤•à¥‹à¤¡à¤¿à¤‚à¤—, à¤²à¥‡à¤–à¤¨, à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£ à¤”à¤° à¤¬à¤¹à¥à¤¤ à¤•à¥à¤› à¤ªà¥‚à¤› à¤¸à¤•à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤',
      thinking: 'à¤¸à¥‹à¤š à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
      you: 'à¤†à¤ª',
      copy: 'à¤•à¥‰à¤ªà¥€',
      copied: 'à¤•à¥‰à¤ªà¥€ à¤¹à¥‹ à¤—à¤¯à¤¾',
      edit: 'à¤¸à¤‚à¤ªà¤¾à¤¦à¤¿à¤¤ à¤•à¤°à¥‡à¤‚',
      save: 'à¤¸à¥‡à¤µ à¤•à¤°à¥‡à¤‚',
      cancel: 'à¤°à¤¦à¥à¤¦ à¤•à¤°à¥‡à¤‚',
      delete: 'à¤¹à¤Ÿà¤¾à¤à¤‚',
      regenerate: 'à¤«à¤¿à¤° à¤¸à¥‡ à¤œà¤¨à¤°à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚',
      promptTemplates: 'à¤ªà¥à¤°à¥‰à¤®à¥à¤ªà¥à¤Ÿ à¤Ÿà¥‡à¤®à¥à¤ªà¤²à¥‡à¤Ÿà¥à¤¸',
      promptTemplatesHint: 'à¤‡à¤¨à¤ªà¥à¤Ÿ à¤œà¤²à¥à¤¦à¥€ à¤­à¤°à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤•à¥‹à¤ˆ à¤Ÿà¥‡à¤®à¥à¤ªà¤²à¥‡à¤Ÿ à¤šà¥à¤¨à¥‡à¤‚à¥¤',
      attachFiles: 'à¤«à¤¾à¤‡à¤² à¤œà¥‹à¤¡à¤¼à¥‡à¤‚',
      startVoice: 'à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ',
      stopVoice: 'à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¬à¤‚à¤¦ à¤•à¤°à¥‡à¤‚',
      listening: 'à¤¸à¥à¤¨ à¤°à¤¹à¤¾ à¤¹à¥ˆ...',
      attachmentSummary: 'à¤…à¤Ÿà¥ˆà¤šà¤®à¥‡à¤‚à¤Ÿà¥à¤¸',
      removeAttachment: 'à¤…à¤Ÿà¥ˆà¤šà¤®à¥‡à¤‚à¤Ÿ à¤¹à¤Ÿà¤¾à¤à¤‚',
      editPlaceholder: 'à¤…à¤ªà¤¨à¤¾ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤…à¤ªà¤¡à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚...',
      saveEdit: 'à¤¸à¥‡à¤µ à¤•à¤°à¥‡à¤‚ à¤”à¤° à¤«à¤¿à¤° à¤¸à¥‡ à¤œà¤¨à¤°à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚',
      noTextMessage: 'à¤«à¤¾à¤‡à¤² à¤¶à¥‡à¤¯à¤° à¤•à¥€ à¤—à¤ˆ',
      exportSuccess: 'à¤šà¥ˆà¤Ÿ à¤à¤•à¥à¤¸à¤ªà¥‹à¤°à¥à¤Ÿ à¤•à¤°à¥‡à¤‚',
    },
    errors: {
      dismiss: 'à¤à¤°à¤° à¤¬à¤‚à¤¦ à¤•à¤°à¥‡à¤‚',
      voiceUnsupported: 'à¤¯à¤¹ à¤¬à¥à¤°à¤¾à¤‰à¤œà¤° à¤µà¥‰à¤‡à¤¸ à¤‡à¤¨à¤ªà¥à¤Ÿ à¤¸à¤ªà¥‹à¤°à¥à¤Ÿ à¤¨à¤¹à¥€à¤‚ à¤•à¤°à¤¤à¤¾à¥¤',
      attachmentTooLarge: '{name} à¤¬à¤¹à¥à¤¤ à¤¬à¤¡à¤¼à¤¾ à¤¹à¥ˆà¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ 5 MB à¤¤à¤• à¤•à¥€ à¤«à¤¾à¤‡à¤² à¤‰à¤ªà¤¯à¥‹à¤— à¤•à¤°à¥‡à¤‚à¥¤',
      attachmentReadFailed: '{name} à¤•à¥‹ à¤ªà¤¢à¤¼à¤¾ à¤¨à¤¹à¥€à¤‚ à¤œà¤¾ à¤¸à¤•à¤¾à¥¤ à¤•à¥ƒà¤ªà¤¯à¤¾ à¤¦à¥‚à¤¸à¤°à¥€ à¤«à¤¾à¤‡à¤² à¤šà¥à¤¨à¥‡à¤‚à¥¤',
      editEmpty: 'à¤«à¤¿à¤° à¤¸à¥‡ à¤œà¤¨à¤°à¥‡à¤Ÿ à¤•à¤°à¤¨à¥‡ à¤¸à¥‡ à¤ªà¤¹à¤²à¥‡ à¤¸à¤‚à¤¦à¥‡à¤¶ à¤²à¤¿à¤–à¥‡à¤‚à¥¤',
    },
  },
};

export const SUGGESTED_PROMPTS_BY_LANGUAGE = {
  en: [
    {
      icon: 'Idea',
      title: 'Explain a concept',
      prompt: 'Explain quantum computing in simple terms',
    },
    {
      icon: 'Write',
      title: 'Help me write',
      prompt: 'Write a professional email to request a meeting',
    },
    {
      icon: 'Code',
      title: 'Write code',
      prompt: 'Write a Python function to sort a list using merge sort',
    },
    {
      icon: 'Analyze',
      title: 'Analyze something',
      prompt: 'What are the pros and cons of microservices vs monolith architecture?',
    },
  ],
  hi: [
    {
      icon: 'Idea',
      title: 'à¤•à¥‹à¤ˆ à¤•à¥‰à¤¨à¥à¤¸à¥‡à¤ªà¥à¤Ÿ à¤¸à¤®à¤à¤¾à¤à¤‚',
      prompt: 'à¤•à¥à¤µà¤¾à¤‚à¤Ÿà¤® à¤•à¤‚à¤ªà¥à¤¯à¥‚à¤Ÿà¤¿à¤‚à¤— à¤•à¥‹ à¤†à¤¸à¤¾à¤¨ à¤­à¤¾à¤·à¤¾ à¤®à¥‡à¤‚ à¤¸à¤®à¤à¤¾à¤‡à¤',
    },
    {
      icon: 'Write',
      title: 'à¤²à¥‡à¤–à¤¨ à¤®à¥‡à¤‚ à¤®à¤¦à¤¦',
      prompt: 'à¤®à¥€à¤Ÿà¤¿à¤‚à¤— à¤•à¥‡ à¤²à¤¿à¤ à¤ªà¥à¤°à¥‹à¤«à¥‡à¤¶à¤¨à¤² à¤ˆà¤®à¥‡à¤² à¤²à¤¿à¤–à¤¿à¤',
    },
    {
      icon: 'Code',
      title: 'à¤•à¥‹à¤¡ à¤²à¤¿à¤–à¤¿à¤',
      prompt: 'à¤®à¤°à¥à¤œ à¤¸à¥‰à¤°à¥à¤Ÿ à¤•à¥‡ à¤²à¤¿à¤ Python à¤«à¤¼à¤‚à¤•à¥à¤¶à¤¨ à¤²à¤¿à¤–à¤¿à¤',
    },
    {
      icon: 'Analyze',
      title: 'à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£ à¤•à¤°à¥‡à¤‚',
      prompt: 'à¤®à¤¾à¤‡à¤•à¥à¤°à¥‹à¤¸à¤°à¥à¤µà¤¿à¤¸ à¤”à¤° à¤®à¥‹à¤¨à¥‹à¤²à¤¿à¤¥ à¤†à¤°à¥à¤•à¤¿à¤Ÿà¥‡à¤•à¥à¤šà¤° à¤•à¥‡ à¤«à¤¾à¤¯à¤¦à¥‡ à¤”à¤° à¤¨à¥à¤•à¤¸à¤¾à¤¨ à¤¬à¤¤à¤¾à¤‡à¤',
    },
  ],
};

export const PROMPT_TEMPLATES_BY_LANGUAGE = {
  en: [
    {
      id: 'email',
      label: 'Email',
      prompt: 'Write a polite follow-up email after an interview.',
    },
    {
      id: 'summary',
      label: 'Summary',
      prompt: 'Summarize this topic in 5 simple bullet points:',
    },
    {
      id: 'code',
      label: 'Code Help',
      prompt: 'Help me debug this code and explain the fix clearly:',
    },
    {
      id: 'translate',
      label: 'Translate',
      prompt: 'Translate this text into professional English:',
    },
  ],
  hi: [
    {
      id: 'email',
      label: 'à¤ˆà¤®à¥‡à¤²',
      prompt: 'à¤‡à¤‚à¤Ÿà¤°à¤µà¥à¤¯à¥‚ à¤•à¥‡ à¤¬à¤¾à¤¦ à¤µà¤¿à¤¨à¤®à¥à¤° à¤«à¥‰à¤²à¥‹-à¤…à¤ª à¤ˆà¤®à¥‡à¤² à¤²à¤¿à¤–à¤¿à¤à¥¤',
    },
    {
      id: 'summary',
      label: 'à¤¸à¤¾à¤°à¤¾à¤‚à¤¶',
      prompt: 'à¤‡à¤¸ à¤µà¤¿à¤·à¤¯ à¤•à¤¾ 5 à¤†à¤¸à¤¾à¤¨ à¤¬à¤¿à¤‚à¤¦à¥à¤“à¤‚ à¤®à¥‡à¤‚ à¤¸à¤¾à¤°à¤¾à¤‚à¤¶ à¤¦à¥€à¤œà¤¿à¤:',
    },
    {
      id: 'code',
      label: 'à¤•à¥‹à¤¡ à¤¹à¥‡à¤²à¥à¤ª',
      prompt: 'à¤‡à¤¸ à¤•à¥‹à¤¡ à¤•à¥‹ à¤¡à¤¿à¤¬à¤— à¤•à¤°à¤¨à¥‡ à¤”à¤° à¤¸à¤¾à¤«à¤¼ à¤¤à¤°à¥€à¤•à¥‡ à¤¸à¥‡ à¤¸à¤®à¤à¤¾à¤¨à¥‡ à¤®à¥‡à¤‚ à¤®à¤¦à¤¦ à¤•à¤°à¥‡à¤‚:',
    },
    {
      id: 'translate',
      label: 'à¤…à¤¨à¥à¤µà¤¾à¤¦',
      prompt: 'à¤‡à¤¸ à¤Ÿà¥‡à¤•à¥à¤¸à¥à¤Ÿ à¤•à¥‹ à¤ªà¥à¤°à¥‹à¤«à¥‡à¤¶à¤¨à¤² à¤¹à¤¿à¤‚à¤¦à¥€ à¤®à¥‡à¤‚ à¤…à¤¨à¥à¤µà¤¾à¤¦ à¤•à¤°à¥‡à¤‚:',
    },
  ],
};

export const getNestedValue = (source, path) => {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), source);
};
