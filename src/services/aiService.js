const MOCK_RESPONSES = [
  "That's a great question! Let me break it down for you.\n\nThe concept you're asking about involves several key components:\n\n1. **Foundation**: Understanding the basics is crucial before diving deeper.\n2. **Application**: Once you grasp the fundamentals, applying them becomes more intuitive.\n3. **Optimization**: With practice, you'll find ways to refine and improve your approach.\n\nWould you like me to elaborate on any of these points?",

  "Here's a comprehensive answer to your question:\n\n## Overview\nThis is a fascinating topic that spans multiple domains.\n\n### Key Points\n- **First**, consider the underlying principles that govern this area.\n- **Second**, look at real-world applications and case studies.\n- **Third**, evaluate the trade-offs involved in different approaches.\n\n### Code Example\n```javascript\nfunction solve(input) {\n  // Process the input\n  const result = input\n    .filter(item => item.isValid)\n    .map(item => transform(item))\n    .reduce((acc, val) => acc + val, 0);\n  \n  return result;\n}\n```\n\nLet me know if you'd like to explore any aspect further!",

  "Absolutely! Here's what I think about that:\n\nThe short answer is that it depends on your specific context and requirements. However, I can share some general guidelines:\n\n> \"The best solution is often the simplest one that meets all your requirements.\"\n\n**Pros:**\n- Increased efficiency and productivity\n- Better scalability for future growth\n- Improved maintainability\n\n**Cons:**\n- Initial learning curve\n- Potential complexity overhead\n- Migration costs if changing from existing solutions\n\nMy recommendation would be to start small, validate your assumptions, and iterate from there. What specific aspect would you like to dive deeper into?",

  "Great question! Let me walk you through this step by step.\n\n### Step 1: Setup\nFirst, ensure you have the proper environment configured. This is the foundation for everything else.\n\n### Step 2: Implementation\nHere's how you'd approach the implementation:\n\n```python\ndef process_data(data):\n    \"\"\"\n    Process and transform the input data.\n    Returns cleaned and structured output.\n    \"\"\"\n    cleaned = clean(data)\n    validated = validate(cleaned)\n    return transform(validated)\n```\n\n### Step 3: Testing\nAlways test your implementation thoroughly:\n- Unit tests for individual components\n- Integration tests for the full pipeline\n- Edge cases and error scenarios\n\n### Step 4: Deployment\nOnce tested, deploy with confidence using CI/CD best practices.\n\nNeed help with any specific step?",

  "I'd be happy to help with that! Here's my analysis:\n\n## Summary\nThe topic you've raised is both important and nuanced. Let me provide a balanced perspective.\n\n### Technical Perspective\nFrom a technical standpoint, the approach involves:\n1. Understanding the problem space thoroughly\n2. Evaluating available tools and frameworks\n3. Choosing the right architecture pattern\n4. Implementing with best practices in mind\n\n### Practical Considerations\n| Factor | Weight | Notes |\n|--------|--------|-------|\n| Performance | High | Critical for user experience |\n| Scalability | Medium | Plan for growth |\n| Cost | Variable | Depends on scale |\n| Maintenance | High | Long-term sustainability |\n\n### My Recommendation\nBased on the factors above, I'd suggest taking an iterative approach. Start with a minimal viable solution and enhance it based on real feedback.\n\nWant me to go deeper on any of these areas?",
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const sendMessage = async (message, _conversationHistory = []) => {
  // Simulate network latency (1-3 seconds)
  const latency = 1000 + Math.random() * 2000;
  await delay(latency);

  // Simulate occasional errors (5% chance)
  if (Math.random() < 0.05) {
    throw new Error('Service temporarily unavailable. Please try again.');
  }

  // Pick a contextual mock response
  const index = Math.floor(Math.random() * MOCK_RESPONSES.length);
  return {
    content: MOCK_RESPONSES[index],
    model: 'nexus-ai-v1',
    usage: {
      prompt_tokens: message.length,
      completion_tokens: MOCK_RESPONSES[index].length,
    },
  };
};

/*
 * To integrate with a real API (e.g., OpenAI), replace sendMessage with:
 *
 * export const sendMessage = async (message, conversationHistory) => {
 *   const response = await fetch('https://api.openai.com/v1/chat/completions', {
 *     method: 'POST',
 *     headers: {
 *       'Content-Type': 'application/json',
 *       'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
 *     },
 *     body: JSON.stringify({
 *       model: 'gpt-4',
 *       messages: [
 *         { role: 'system', content: 'You are a helpful assistant.' },
 *         ...conversationHistory.map(m => ({ role: m.role, content: m.content })),
 *         { role: 'user', content: message },
 *       ],
 *     }),
 *   });
 *
 *   if (!response.ok) throw new Error('API request failed');
 *   const data = await response.json();
 *   return { content: data.choices[0].message.content };
 * };
 */
