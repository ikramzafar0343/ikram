import type { Showcase } from '../types'

export const aiShowcase: Showcase = {
  hero: { status: 'Answer found', meta: 'plan finder · 1.2s', track: ['Ask', 'Search', 'Answer'], statLabel: 'Sources cited', statValue: '3' },
  journey: [
    { title: ['Use-case', 'workshop'], icon: 'chat', tag: 'Day 1', text: 'We pick one job AI should do well, such as answering plan questions, and define what a good answer looks like.' },
    { title: ['Data', 'review'], icon: 'search', tag: 'Week 1', text: 'Docs, products and past tickets are reviewed and cleaned, because answers are only as good as the source material.' },
    { title: ['Search', 'index'], icon: 'box', tag: 'Week 1', text: 'Content is chunked and indexed for retrieval, so the model answers from your own information, not guesses.' },
    { title: ['Prompts &', 'guardrails'], icon: 'shield', tag: 'Week 2', text: 'Instructions, refusal rules and source citations keep answers on-topic, on-brand and safe for customers.' },
    { title: ['Product', 'UI'], icon: 'layout', tag: 'Week 2', text: 'A search box, plan finder or assistant built into your existing site, designed to feel native to it.' },
    { title: ['Evals &', 'testing'], icon: 'gauge', tag: 'Week 3', text: 'A test set of real questions scores every change, so improvements are measured instead of assumed.' },
    { title: ['Launch &', 'learn'], icon: 'rocket', tag: 'Go-live', text: 'Gradual rollout with feedback buttons and logs, so weak answers are spotted and fixed quickly.' },
  ],
  dashboard: {
    app: 'assist.console',
    title: 'Assistant insights',
    subtitle: 'Questions, quality and cost for a sample AI plan finder.',
    status: 'Model responding',
    nav: ['Overview', 'Conversations', 'Sources', 'Evals', 'Settings'],
    kpis: [
      { label: 'Questions', values: ['2,140', '8,905', '41,200'] },
      { label: 'Answered', values: ['94%', '92%', '91%'], bar: [94, 92, 91] },
      { label: 'Helpful votes', values: ['88%', '86%', '84%'], bar: [88, 86, 84] },
      { label: 'Tickets avoided', values: ['312', '1,240', '5,870'] },
      { label: 'Median latency', values: ['1.2 s', '1.3 s', '1.4 s'] },
      { label: 'Cost / answer', values: ['$0.004', '$0.004', '$0.005'] },
    ],
    chartLabel: 'Questions',
    series: [
      [20, 24, 30, 28, 35, 41, 39, 46, 52, 50, 58, 63],
      [80, 95, 90, 120, 130, 125, 150, 170, 165, 190, 210, 230],
      [300, 420, 480, 610, 700, 820, 900, 1040, 1180, 1300, 1450, 1620],
    ],
    radar: { labels: ['Accuracy', 'Speed', 'Coverage', 'Safety', 'Cost'], values: [0.86, 0.82, 0.74, 0.95, 0.88] },
    activity: [
      ['14:08', 'Answered: "Which plan fits a WooCommerce store?"'],
      ['13:52', 'Low-confidence answer flagged for review'],
      ['13:30', 'Source index refreshed: 214 pages'],
      ['13:05', 'Eval run passed: 47 of 50 questions'],
    ],
  },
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
