import type { ServicePage } from './types'

export const hostingService: ServicePage = {
  key: 'hosting',
  slug: 'hosting-infrastructure',
  name: 'Hosting & infrastructure',
  h1: 'Hosting platform & WHMCS development',
  title: 'Hosting Platform & WHMCS Development | Ikram Zafar',
  description:
    'Hosting websites, WHMCS modules, order systems and cPanel, CloudLinux and Windows server automation for hosting companies, built by a developer who runs one.',
  answer:
    'I build the software that hosting companies run on: marketing sites, order and checkout flows connected to WHMCS, custom WHMCS modules, and automation for cPanel/WHM, CloudLinux and Windows servers. I work on a hosting platform day to day, so the work is shaped by real provisioning, billing and support problems.',
  facts: [
    ['Best for', 'Hosting providers, resellers and VPS brands that outgrew off-the-shelf tools'],
    ['You get', 'Hosting site, WHMCS-connected ordering, custom modules and server automation'],
    ['Core stack', 'Next.js, WHMCS, PHP, cPanel/WHM, CloudLinux, Linux'],
    ['Working style', 'Remote from Lahore, Pakistan, with clients in the US, UK and UAE'],
  ],
  deliverables: [
    { icon: 'layout', title: 'Hosting website', text: 'Plan pages, comparison tables and trial pages built to convert.' },
    { icon: 'cart', title: 'Order flow', text: 'Custom checkout and client area connected to WHMCS.' },
    { icon: 'plug', title: 'WHMCS modules', text: 'Provisioning and addon modules for your exact products.' },
    { icon: 'server', title: 'Server automation', text: 'cPanel/WHM, CloudLinux and Windows tasks without manual steps.' },
    { icon: 'shield', title: 'Hardening', text: 'Firewall rules, safe defaults and audit trails for admin actions.' },
    { icon: 'gauge', title: 'Monitoring', text: 'Usage, limits and alerts so problems surface before tickets do.' },
  ],
  steps: [
    { title: 'Map', text: 'Products, billing rules and the provisioning path today.' },
    { title: 'Design', text: 'Order flow, client area and admin screens.' },
    { title: 'Build', text: 'Modules and automation tested on staging servers.' },
    { title: 'Roll out', text: 'Gradual go-live with rollback and monitoring.' },
  ],
  stack: ['Next.js', 'WHMCS', 'cPanel', 'Node.js', 'Linux', 'PHP'],
  related: ['mdmhost', 'runracks'],
  faqs: [
    {
      q: 'Can you build a custom WHMCS module?',
      a: 'Yes. I build provisioning modules that create, suspend, upgrade and terminate services on your servers, and addon modules that add admin tools or client features. Each module is tested on a staging WHMCS install before it touches production.',
    },
    {
      q: 'Can my hosting website have its own checkout instead of the WHMCS cart?',
      a: 'Yes. A custom Next.js order flow can sit on your marketing site and create orders, clients and invoices in WHMCS through its API, so customers get a modern checkout while billing stays in WHMCS.',
    },
    {
      q: 'Which control panels and servers do you work with?',
      a: 'cPanel/WHM, CloudLinux and Linux servers most often, plus Windows servers for RDP and VPS products. I automate account creation, limits, reinstalls and reporting through the panels’ APIs.',
    },
    {
      q: 'Do you have hands-on hosting experience?',
      a: 'Yes. I work as a full stack developer at a hosting company, MdmHost, building its platform, order flows and server tooling, so I design around the real billing, provisioning and support work hosting teams do.',
    },
    {
      q: 'Is it safe to automate server tasks?',
      a: 'It is when it is built carefully: least-privilege API tokens, idempotent actions that cannot run twice, audit logs for every change and a staging environment for testing. Those are the defaults in everything I ship.',
    },
  ],
  serviceType: 'Web hosting software development',
}
