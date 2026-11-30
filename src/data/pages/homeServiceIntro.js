import { servicePrinciples } from './servicePrinciples'
import { iconPaths } from '../iconPaths'

const cards = [
  {
    key: 'connected-data',
    title: 'Fragmented Data',
    icon: iconPaths.fragmentedData,
    description: 'Critical data sits across applications, platforms and teams, making it difficult to access, reconcile and trust. We connect and organize enterprise data so it can reliably support operations, analytics and AI.',
  },
  {
    key: 'cross-platform-workflows',
    title: 'Disconnected Workflows',
    icon: iconPaths.disconnectedWorkflow,
    description: 'Business processes often span Salesforce, ServiceNow, internal applications and external systems. We connect those workflows end-to-end so information, decisions and actions move across the enterprise without unnecessary manual handoffs.',
  },
  {
    key: 'technology-complexity',
    title: 'Scaling Complexity',
    icon: iconPaths.scale,
    description: 'As platforms, integrations and data volumes grow, complexity grows with them. We design architectures and engineering foundations that remain reliable, maintainable and ready to evolve as the business scales.',
  },
  {
    key: 'ai-confidence',
    title: 'AI Readiness',
    icon: iconPaths.microchip,
    description: 'AI is only as reliable as the data, context and workflows behind it. We prepare enterprise environments for AI by connecting trusted data, business context, applications and governed actions.',
  },
]

const cardTemplate = servicePrinciples[0].content

export const homeServiceIntro = {
  id: 'service-intro',
  heading: 'Enterprise transformation rarely lives in one platform.',
  description: 'Palni brings applications, data and AI together so information flows, workflows move end-to-end, and AI works on trusted enterprise context.',
  items: cards.map(card => ({
    key: card.key,
    content: {
      ...cardTemplate,
      pathProps: { d: card.icon },
      cardTitle: card.title,
      description: card.description,
    },
  })),
}
