import type { ServicePage } from './types'

export const aiService: ServicePage = {
  key: 'ai',
  slug: 'ai-integration',
  name: 'AI features',
  h1: 'AI integration for web products',
  title: 'AI Integration for Websites & SaaS | Ikram Zafar',
  description:
    'Add useful AI to your product: AI search, plan finders, recommendations and assistants built into your website or SaaS, with guardrails and measured results.',
  answer:
    'I add AI features to existing websites and SaaS products where they genuinely help users: natural-language search, plan and product finders, recommendations and support assistants. Each feature is connected to your own data, given clear guardrails and measured, so it saves time instead of adding noise.',
  facts: [
    ['Best for', 'Products with real data and repetitive questions or choices for users'],
    ['You get', 'An AI feature in your product, connected to your data, with guardrails'],
    ['Core stack', 'Next.js, Node.js, Python, LLM APIs, vector search'],
    ['Working style', 'Remote from Lahore, Pakistan, with clients in the US, UK and UAE'],
  ],
  deliverables: [
    { icon: 'search', title: 'AI search', text: 'Ask in plain language, get answers from your own content.' },
    { icon: 'spark', title: 'Finders & recommendations', text: 'Guide users to the right plan or product from a short brief.' },
    { icon: 'chat', title: 'Assistants', text: 'Support or onboarding helpers that know your product.' },
    { icon: 'shield', title: 'Guardrails', text: 'Scoped answers, safe fallbacks and no leaking of private data.' },
    { icon: 'chart', title: 'Measurement', text: 'Usage, answer quality and cost tracked from day one.' },
    { icon: 'code', title: 'Clean integration', text: 'Server-side calls, rate limits and caching inside your stack.' },
  ],
  steps: [
    { title: 'Pick', text: 'One task where AI clearly saves users time.' },
    { title: 'Prototype', text: 'Test it on your real data before building UI.' },
    { title: 'Build', text: 'Ship it into the product with guardrails.' },
    { title: 'Measure', text: 'Track quality and cost; improve or remove.' },
  ],
  stack: ['Next.js', 'Node.js', 'Python', 'PostgreSQL', 'Vercel'],
  related: ['mdmhost', 'runracks'],
  faqs: [
    {
      q: 'What AI features can you add to my website?',
      a: 'Common ones are natural-language search over your content, a finder that recommends the right plan or product from a short description, and an assistant that answers support or onboarding questions. MdmHost’s and RunRacks’ AI plan finders are live examples.',
    },
    {
      q: 'Will an AI feature use my private data safely?',
      a: 'Yes, if it is designed for it. Model calls run on your server, not in the browser, only the data needed for each answer is sent, and private customer information is excluded or masked. Provider settings that prevent training on your data are switched on.',
    },
    {
      q: 'Which AI models do you work with?',
      a: 'I integrate hosted large language models through their APIs and choose the model per task, balancing quality, speed and cost. The integration is written so the model can be swapped later without rebuilding the feature.',
    },
    {
      q: 'How do you stop the AI from giving wrong answers?',
      a: 'By grounding answers in your own content, limiting the topics it will discuss, showing sources where possible, and falling back to a human or a normal search when confidence is low. Real conversations are reviewed to keep improving it.',
    },
    {
      q: 'How much does it cost to run an AI feature?',
      a: 'Running cost depends on traffic and the model chosen. I estimate it before building, add caching and rate limits to keep it predictable, and track spend from launch so there are no surprises.',
    },
  ],
  serviceType: 'Artificial intelligence integration',
}
