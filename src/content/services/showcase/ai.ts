import type { Showcase } from '../types'
import { aiDash } from './aiDash'

export const aiShowcase: Showcase = {
  hero: { status: 'Answer found', meta: 'plan finder · 1.2s', track: ['Ask', 'Search', 'Answer'], statLabel: 'Sources cited', statValue: '3' },
  request: { title: 'AI plan finder', meta: 'AI feature · Remote' },
  journey: [
    { title: ['Use-case', 'workshop'], icon: 'chat', tag: 'Day 1', text: 'We pick one job AI should do well, such as answering plan questions, and define what a good answer looks like.' },
    { title: ['Data', 'review'], icon: 'search', tag: 'Week 1', text: 'Docs, products and past tickets are reviewed and cleaned, because answers are only as good as the source material.' },
    { title: ['Search', 'index'], icon: 'box', tag: 'Week 1', text: 'Content is chunked and indexed for retrieval, so the model answers from your own information, not guesses.' },
    { title: ['Prompts &', 'guardrails'], icon: 'shield', tag: 'Week 2', text: 'Instructions, refusal rules and source citations keep answers on-topic, on-brand and safe for customers.' },
    { title: ['Product', 'UI'], icon: 'layout', tag: 'Week 2', text: 'A search box, plan finder or assistant built into your existing site, designed to feel native to it.' },
    { title: ['Evals &', 'testing'], icon: 'gauge', tag: 'Week 3', text: 'A test set of real questions scores every change, so improvements are measured instead of assumed.' },
    { title: ['Launch &', 'learn'], icon: 'rocket', tag: 'Go-live', text: 'Gradual rollout with feedback buttons and logs, so weak answers are spotted and fixed quickly.' },
  ],
  dashboard: aiDash,
  story: {
    channel: '#product-ai',
    ask: 'Visitors cannot tell which hosting plan they need. Could AI recommend one from a few questions?',
    reply: 'Yes. I will build a plan finder that asks three questions and answers from your plan data with sources. Demo next week.',
    question: 'How should the plan finder answer?',
    options: [['Cite the plan it recommends', true], ['Hand off to sales when unsure', true], ['Free-form chat on any topic', false]],
    tasks: [['Plan data index', 'tested'], ['Finder widget', 'building'], ['Eval set (50 Qs)', 'done']],
    prompt: 'eval run plan-finder --set core-50',
  },
}
