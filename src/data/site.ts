export type Project = {
  number: string
  title: string
  eyebrow: string
  summary: string
  image: string
  accent: 'cyan' | 'violet' | 'amber'
  tags: string[]
  features: string[]
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'A calmer way to run a school.',
    eyebrow: 'School operations platform',
    summary:
      'One focused workspace for attendance, academics, fees, and faculty coordination—designed to make a busy school day feel manageable.',
    image: '/assets/images/proj_school.png',
    accent: 'cyan',
    tags: ['Operations', 'Administration', 'Analytics'],
    features: ['Role-based workspaces', 'Academic and fee workflows', 'At-a-glance reporting'],
  },
  {
    number: '02',
    title: 'Every sale, stock movement, and signal in view.',
    eyebrow: 'Point-of-sale ecosystem',
    summary:
      'A fast retail interface paired with useful inventory and sales intelligence, so teams can serve customers without losing operational visibility.',
    image: '/assets/images/proj_pos.png',
    accent: 'amber',
    tags: ['Retail', 'Inventory', 'Business intelligence'],
    features: ['Fast checkout flows', 'Live inventory visibility', 'Decision-ready dashboards'],
  },
  {
    number: '03',
    title: 'Enterprise complexity, shaped into a clear system.',
    eyebrow: 'ERP and resource planning',
    summary:
      'Modular operational software that connects people, resources, and reporting without forcing teams through a maze of screens.',
    image: '/assets/images/proj_erp.png',
    accent: 'violet',
    tags: ['ERP', 'Workflow design', 'Scalable architecture'],
    features: ['Modular architecture', 'Connected departments', 'Permission-aware data'],
  },
]

export const capabilities = [
  {
    number: '01',
    title: 'Product strategy & UX',
    description:
      'We turn operational friction into a focused product plan, then prototype the experience before expensive development begins.',
    note: 'Research · user flows · interface systems',
    accent: 'cyan',
  },
  {
    number: '02',
    title: 'Custom software',
    description:
      'Purpose-built web platforms, internal tools, and customer products with architecture that can evolve as the business changes.',
    note: 'Web applications · APIs · integrations',
    accent: 'violet',
  },
  {
    number: '03',
    title: 'ERP & operations',
    description:
      'Connected systems for the work spreadsheets and disconnected tools can no longer handle cleanly.',
    note: 'ERP · CRM · HRMS · automation',
    accent: 'amber',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Find the real problem',
    description: 'Workshops and workflow mapping give us a shared definition of success.',
  },
  {
    number: '02',
    title: 'Make it tangible',
    description: 'We prototype the critical journey and test the product logic early.',
  },
  {
    number: '03',
    title: 'Build in clear releases',
    description: 'Small, reviewable releases keep progress visible and decisions reversible.',
  },
  {
    number: '04',
    title: 'Launch, learn, improve',
    description: 'We support rollout, observe real use, and keep improving what matters.',
  },
]

export const team = [
  {
    name: 'Samiha Rahman',
    role: 'Frontend Developer',
    image: '/assets/images/team_samiha.jpg',
  },
  {
    name: 'Golam Rabbani',
    role: 'Senior Software Engineer',
    image: '/assets/images/team_rabbani.webp',
  },
  {
    name: 'Mahfuz Ahmad',
    role: 'Senior Software Engineer',
    image: '/assets/images/team_mahfuz.jpg',
  },
  {
    name: 'Oishi Farzana',
    role: 'UI/UX & Frontend Engineer',
    image: '/assets/images/team_oishi.jpg',
  },
  {
    name: 'Al Mamun',
    role: 'Software Engineer',
    image: '/assets/images/team_al_mamun.jpg',
  },
]
