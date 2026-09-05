export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'Google-Extended',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
          'OAI-SearchBot'
        ],
        allow: '/',
      }
    ],
    sitemap: 'https://prathamsmartkids.vercel.app/sitemap.xml',
  }
}
