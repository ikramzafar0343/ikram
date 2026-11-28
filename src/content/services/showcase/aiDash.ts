import type { Dashboard } from '../types'

export const aiDash: Dashboard = {
  app: 'assist.console',
  title: 'Assistant console',
  subtitle: 'Conversations, quality and test results for a sample AI plan finder.',
  status: 'Model responding',
  nav: [['Overview', 'chart'], ['Conversations', 'chat'], ['Sources', 'search'], ['Evals', 'shield'], ['Settings', 'gauge']],
  kpis: [
    { label: 'Questions', values: ['2,140', '8,905', '41,200'], delta: ['+11%', '+18%', '+340%'], spark: [10, 12, 15, 14, 18, 21, 20, 24, 27, 30] },
    { label: 'Helpful votes', values: ['88%', '86%', '84%'], delta: ['+2pt', '+3pt', '+9pt'], spark: [76, 78, 79, 80, 82, 83, 84, 85, 87, 88] },
    { label: 'Tickets avoided', values: ['312', '1,240', '5,870'], delta: ['+9%', '+15%', '+210%'], spark: [8, 9, 11, 12, 12, 14, 16, 17, 19, 21] },
    { label: 'Median latency', values: ['1.2 s', '1.3 s', '1.4 s'], delta: ['−0.1 s', '−0.2 s', '−0.9 s'], spark: [24, 22, 21, 19, 18, 17, 15, 14, 13, 12] },
  ],
  main: {
    label: 'Questions',
    labels: [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['W1', 'W2', 'W3', 'W4'], ['Q1', 'Q2', 'Q3', 'Q4']],
    series: [[270, 310, 335, 320, 360, 280, 265], [1980, 2150, 2290, 2485], [6200, 8900, 11800, 14300]],
  },
  panels: {
    kind: 'ai',
    convo: {
      q: 'I run a WooCommerce store with about 2,000 visits a day. Which plan should I pick?',
      a: 'The Business plan fits: it includes 4 vCPU, NVMe storage and daily backups, which covers that traffic with room to grow.',
      sources: ['Plans page', 'WooCommerce guide', 'Backup policy'],
      confidence: 0.91,
    },
    intents: [['Plan choice', 38], ['Migration', 22], ['Billing', 17], ['Email setup', 13], ['Other', 10]],
    evals: 'ppppppppfpppppppppppppfppppppppppppppppppfpppppppp',
  },
  activity: [
    ['14:08', 'Answered: "Which plan fits a WooCommerce store?"'],
    ['13:52', 'Low-confidence answer flagged for review'],
    ['13:30', 'Source index refreshed: 214 pages'],
    ['13:05', 'Eval run passed: 47 of 50 questions'],
  ],
}
