export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: '\u0939\u093f\u0902\u0926\u0940' },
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
      newChat: '\u0928\u0908 \u091a\u0948\u091f',
      chatHistory: '\u091a\u0948\u091f \u0939\u093f\u0938\u094d\u091f\u094d\u0930\u0940',
      searchPlaceholder: '\u091a\u0948\u091f \u0939\u093f\u0938\u094d\u091f\u094d\u0930\u0940 \u0916\u094b\u091c\u0947\u0902...',
      noResults: '\u0906\u092a\u0915\u0940 \u0916\u094b\u091c \u0938\u0947 \u0915\u094b\u0908 \u091a\u0948\u091f \u0928\u0939\u0940\u0902 \u092e\u093f\u0932\u0940\u0964',
      deleteChat: '\u091a\u0948\u091f \u0939\u091f\u093e\u090f\u0902',
      languageLabel: '\u092d\u093e\u0937\u093e',
    },
    header: {
      toggleSidebar: '\u0938\u093e\u0907\u0921\u092c\u093e\u0930 \u091f\u0949\u0917\u0932 \u0915\u0930\u0947\u0902',
      exportChat: '\u091a\u0948\u091f \u090f\u0915\u094d\u0938\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902',
    },
    chat: {
      placeholder: 'ThinkWave \u0915\u094b \u0938\u0902\u0926\u0947\u0936 \u0932\u093f\u0916\u0947\u0902...',
      disclaimer: 'ThinkWave \u0917\u0932\u0924\u0940 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0948\u0964 \u091c\u0930\u0942\u0930\u0940 \u091c\u093e\u0928\u0915\u093e\u0930\u0940 \u090f\u0915 \u092c\u093e\u0930 \u091c\u093e\u0902\u091a \u0932\u0947\u0902\u0964',
      welcomeTitle: '\u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948',
      welcomeSubtitle: '\u0906\u092a\u0915\u093e \u092c\u0941\u0926\u094d\u0927\u093f\u092e\u093e\u0928 AI \u0938\u0939\u093e\u092f\u0915\u0964 \u0915\u0941\u091b \u092d\u0940 \u092a\u0942\u091b\u093f\u090f - \u092e\u0948\u0902 \u092e\u0926\u0926 \u0915\u0947 \u0932\u093f\u090f \u092f\u0939\u093e\u0902 \u0939\u0942\u0902\u0964',
      welcomeMessage:
        '\u0928\u092e\u0938\u094d\u0924\u0947! \u092e\u0948\u0902 ThinkWave \u0939\u0942\u0902, \u0906\u092a\u0915\u093e \u092c\u0941\u0926\u094d\u0927\u093f\u092e\u093e\u0928 \u0938\u0939\u093e\u092f\u0915\u0964 \u0906\u091c \u092e\u0948\u0902 \u0906\u092a\u0915\u0940 \u0915\u0948\u0938\u0947 \u092e\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u093e \u0939\u0942\u0902? \u0906\u092a \u092e\u0941\u091d\u0938\u0947 \u0915\u094b\u0921\u093f\u0902\u0917, \u0932\u0947\u0916\u0928, \u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923 \u0914\u0930 \u092c\u0939\u0941\u0924 \u0915\u0941\u091b \u092a\u0942\u091b \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964',
      thinking: '\u0938\u094b\u091a \u0930\u0939\u093e \u0939\u0948...',
      you: '\u0906\u092a',
      copy: '\u0915\u0949\u092a\u0940',
      copied: '\u0915\u0949\u092a\u0940 \u0939\u094b \u0917\u092f\u093e',
      edit: '\u0938\u0902\u092a\u093e\u0926\u093f\u0924 \u0915\u0930\u0947\u0902',
      save: '\u0938\u0947\u0935 \u0915\u0930\u0947\u0902',
      cancel: '\u0930\u0926\u094d\u0926 \u0915\u0930\u0947\u0902',
      delete: '\u0939\u091f\u093e\u090f\u0902',
      regenerate: '\u092b\u093f\u0930 \u0938\u0947 \u091c\u0928\u0930\u0947\u091f \u0915\u0930\u0947\u0902',
      promptTemplates: '\u092a\u094d\u0930\u0949\u092e\u094d\u092a\u094d\u091f \u091f\u0947\u092e\u094d\u092a\u0932\u0947\u091f\u094d\u0938',
      promptTemplatesHint: '\u0907\u0928\u092a\u0941\u091f \u091c\u0932\u094d\u0926\u0940 \u092d\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u094b\u0908 \u091f\u0947\u092e\u094d\u092a\u0932\u0947\u091f \u091a\u0941\u0928\u0947\u0902\u0964',
      attachFiles: '\u092b\u093e\u0907\u0932 \u091c\u094b\u0921\u093c\u0947\u0902',
      startVoice: '\u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f',
      stopVoice: '\u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u092c\u0902\u0926 \u0915\u0930\u0947\u0902',
      listening: '\u0938\u0941\u0928 \u0930\u0939\u093e \u0939\u0948...',
      attachmentSummary: '\u0905\u091f\u0948\u091a\u092e\u0947\u0902\u091f\u094d\u0938',
      removeAttachment: '\u0905\u091f\u0948\u091a\u092e\u0947\u0902\u091f \u0939\u091f\u093e\u090f\u0902',
      editPlaceholder: '\u0905\u092a\u0928\u093e \u0938\u0902\u0926\u0947\u0936 \u0905\u092a\u0921\u0947\u091f \u0915\u0930\u0947\u0902...',
      saveEdit: '\u0938\u0947\u0935 \u0915\u0930\u0947\u0902 \u0914\u0930 \u092b\u093f\u0930 \u0938\u0947 \u091c\u0928\u0930\u0947\u091f \u0915\u0930\u0947\u0902',
      noTextMessage: '\u092b\u093e\u0907\u0932 \u0936\u0947\u092f\u0930 \u0915\u0940 \u0917\u0908',
      exportSuccess: '\u091a\u0948\u091f \u090f\u0915\u094d\u0938\u092a\u094b\u0930\u094d\u091f \u0915\u0930\u0947\u0902',
    },
    errors: {
      dismiss: '\u090f\u0930\u0930 \u092c\u0902\u0926 \u0915\u0930\u0947\u0902',
      voiceUnsupported: '\u092f\u0939 \u092c\u094d\u0930\u093e\u0909\u091c\u0930 \u0935\u0949\u0907\u0938 \u0907\u0928\u092a\u0941\u091f \u0938\u092a\u094b\u0930\u094d\u091f \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u093e\u0964',
      attachmentTooLarge: '{name} \u092c\u0939\u0941\u0924 \u092c\u0921\u093c\u093e \u0939\u0948\u0964 \u0915\u0943\u092a\u092f\u093e 5 MB \u0924\u0915 \u0915\u0940 \u092b\u093e\u0907\u0932 \u0909\u092a\u092f\u094b\u0917 \u0915\u0930\u0947\u0902\u0964',
      attachmentReadFailed: '{name} \u0915\u094b \u092a\u0922\u093c\u093e \u0928\u0939\u0940\u0902 \u091c\u093e \u0938\u0915\u093e\u0964 \u0915\u0943\u092a\u092f\u093e \u0926\u0942\u0938\u0930\u0940 \u092b\u093e\u0907\u0932 \u091a\u0941\u0928\u0947\u0902\u0964',
      editEmpty: '\u092b\u093f\u0930 \u0938\u0947 \u091c\u0928\u0930\u0947\u091f \u0915\u0930\u0928\u0947 \u0938\u0947 \u092a\u0939\u0932\u0947 \u0938\u0902\u0926\u0947\u0936 \u0932\u093f\u0916\u0947\u0902\u0964',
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
      title: '\u0915\u094b\u0908 \u0915\u0949\u0928\u094d\u0938\u0947\u092a\u094d\u091f \u0938\u092e\u091d\u093e\u090f\u0902',
      prompt: '\u0915\u094d\u0935\u093e\u0902\u091f\u092e \u0915\u0902\u092a\u094d\u092f\u0942\u091f\u093f\u0902\u0917 \u0915\u094b \u0906\u0938\u093e\u0928 \u092d\u093e\u0937\u093e \u092e\u0947\u0902 \u0938\u092e\u091d\u093e\u0907\u090f',
    },
    {
      icon: 'Write',
      title: '\u0932\u0947\u0916\u0928 \u092e\u0947\u0902 \u092e\u0926\u0926',
      prompt: '\u092e\u0940\u091f\u093f\u0902\u0917 \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u094b\u092b\u0947\u0936\u0928\u0932 \u0908\u092e\u0947\u0932 \u0932\u093f\u0916\u093f\u090f',
    },
    {
      icon: 'Code',
      title: '\u0915\u094b\u0921 \u0932\u093f\u0916\u093f\u090f',
      prompt: '\u092e\u0930\u094d\u091c \u0938\u0949\u0930\u094d\u091f \u0915\u0947 \u0932\u093f\u090f Python \u092b\u093c\u0902\u0915\u094d\u0936\u0928 \u0932\u093f\u0916\u093f\u090f',
    },
    {
      icon: 'Analyze',
      title: '\u0935\u093f\u0936\u094d\u0932\u0947\u0937\u0923 \u0915\u0930\u0947\u0902',
      prompt: '\u092e\u093e\u0907\u0915\u094d\u0930\u094b\u0938\u0930\u094d\u0935\u093f\u0938 \u0914\u0930 \u092e\u094b\u0928\u094b\u0932\u093f\u0925 \u0906\u0930\u094d\u0915\u093f\u091f\u0947\u0915\u094d\u091a\u0930 \u0915\u0947 \u092b\u093e\u092f\u0926\u0947 \u0914\u0930 \u0928\u0941\u0915\u0938\u093e\u0928 \u092c\u0924\u093e\u0907\u090f',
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
      label: '\u0908\u092e\u0947\u0932',
      prompt: '\u0907\u0902\u091f\u0930\u0935\u094d\u092f\u0942 \u0915\u0947 \u092c\u093e\u0926 \u0935\u093f\u0928\u092e\u094d\u0930 \u092b\u0949\u0932\u094b-\u0905\u092a \u0908\u092e\u0947\u0932 \u0932\u093f\u0916\u093f\u090f\u0964',
    },
    {
      id: 'summary',
      label: '\u0938\u093e\u0930\u093e\u0902\u0936',
      prompt: '\u0907\u0938 \u0935\u093f\u0937\u092f \u0915\u093e 5 \u0906\u0938\u093e\u0928 \u092c\u093f\u0902\u0926\u0941\u0913\u0902 \u092e\u0947\u0902 \u0938\u093e\u0930\u093e\u0902\u0936 \u0926\u0940\u091c\u093f\u090f:',
    },
    {
      id: 'code',
      label: '\u0915\u094b\u0921 \u0939\u0947\u0932\u094d\u092a',
      prompt: '\u0907\u0938 \u0915\u094b\u0921 \u0915\u094b \u0921\u093f\u092c\u0917 \u0915\u0930\u0928\u0947 \u0914\u0930 \u0938\u093e\u092b\u093c \u0924\u0930\u0940\u0915\u0947 \u0938\u0947 \u0938\u092e\u091d\u093e\u0928\u0947 \u092e\u0947\u0902 \u092e\u0926\u0926 \u0915\u0930\u0947\u0902:',
    },
    {
      id: 'translate',
      label: '\u0905\u0928\u0941\u0935\u093e\u0926',
      prompt: '\u0907\u0938 \u091f\u0947\u0915\u094d\u0938\u094d\u091f \u0915\u094b \u092a\u094d\u0930\u094b\u092b\u0947\u0936\u0928\u0932 \u0939\u093f\u0902\u0926\u0940 \u092e\u0947\u0902 \u0905\u0928\u0941\u0935\u093e\u0926 \u0915\u0930\u0947\u0902:',
    },
  ],
};

export const getNestedValue = (source, path) => {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), source);
};
