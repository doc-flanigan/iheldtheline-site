import type { MetadataRoute } from 'next'
import { SITE } from '@/data/site'

// Same AI-crawler list as dayonecitizen.com, starcitizenhelp.com and freeflyevent.com.
const AI_BOTS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      // Explicit allow for AI crawlers and answer engines.
      { userAgent: AI_BOTS, allow: '/' },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
