import { iconPaths } from '../iconPaths'

export const crossPlatformSolutions = {
  heading: 'Cross-Platform Solutions',
  description: 'Connect data, automation and customer experiences across your enterprise platforms.',
  cards: [
    {
      href: '/data-engineering',
      title: 'Data Engineering',
      description: 'Trusted platforms and AI-ready data.',
      linkLabel: 'Explore Data Engineering',
      colorClass: 'c-salesforce',
      icon: iconPaths.systems,
      field: 'strata',
      fieldColors: 'sf,brand',
    },
    {
      href: '/ai-automation',
      title: 'AI & Automation',
      description: 'Agents inside real enterprise processes.',
      linkLabel: 'Explore AI & Automation',
      colorClass: 'c-brand',
      icon: iconPaths.robot,
      field: 'network',
      fieldColors: 'brand,sf',
    },
    {
      href: '/cx-solutions',
      title: 'CX Solutions',
      description: 'Journeys across channels and teams.',
      linkLabel: 'Explore CX Solutions',
      colorClass: 'c-servicenow',
      icon: iconPaths.headset,
      field: 'lanes',
      fieldColors: 'sn,brand',
    },
  ],
}
