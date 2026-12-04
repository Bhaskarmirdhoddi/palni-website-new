import { iconPaths } from '../iconPaths'
import { chromeByPage } from './navigation'

const modelCards = [
  {
    key: 'dedicated-teams',
    title: 'Dedicated Teams',
    description: 'Predictable capacity with senior engineers embedded in your delivery cycle.',
    icon: iconPaths.people,
  },
  {
    key: 'managed-outcomes',
    title: 'Managed Outcomes',
    description: 'Fixed-scope, fixed-fee delivery with milestone-based accountability.',
    icon: iconPaths.checklist,
  },
  {
    key: 'staff-augmentation',
    title: 'Staff Augmentation',
    description: 'On-demand expertise across ServiceNow, Salesforce, AI, and engineering automation.',
    icon: iconPaths.briefcase,
  },
]

const word = { className: 'w' }
const reveal = index => ({ style: { '--i': index } })

export default {
  layout: 'PageLayout',
  content: {
    ...chromeByPage['engagement-models'],
    divProps: { className: 'page-root' },
    aProps: { className: 'skip', href: '#main' },
    linkLabel: 'Skip to content',
    divProps2: { className: 'bg', 'aria-hidden': true },
    spanProps: { className: 'glow' },
    mainProps: { id: 'main' },
  },
  sections: [
    {
      type: 'HeroSubSection',
      key: 'hero',
      content: {
        sectionProps: { className: 'hero sub', 'data-tone': 'brand', 'aria-labelledby': 'engagement-heading', 'data-scene-host': '' },
        canvasProps: {
          className: 'field',
          'data-field': 'funnel',
          'data-colors': 'brand',
          'data-density': '0.7',
          'data-interactive': 'true',
          'aria-hidden': true,
        },
        divProps: { className: 'wrap' },
        breadcrumbs: {
          navProps: { className: 'crumbs', 'aria-label': 'Breadcrumb' },
          aProps: { href: '/' },
          linkLabel: 'Home',
          spanProps: { 'aria-hidden': true },
          label: '/',
          spanProps2: { 'aria-current': 'page' },
          label2: 'Engagement Models',
        },
        h1Props: { id: 'engagement-heading' },
        spanProps: word, spanProps2: reveal(0), label: 'Find the', h1Space2: ' ',
        spanProps3: word, spanProps4: reveal(1), label2: 'engagement', h1Space3: ' ',
        spanProps5: word, spanProps6: reveal(2), label3: 'model', h1Space4: ' ',
        spanProps7: word, spanProps8: reveal(3), label4: 'that fits', h1Space5: ' ',
        spanProps9: word, spanProps10: reveal(4), label5: 'how you', h1Space6: ' ',
        spanProps11: word, spanProps12: reveal(5), label6: 'build.',
        pProps: { className: 'lead' },
        description: "From dedicated capacity to outcome-based delivery, Palni offers flexible engagement models that match your team's pace, budget, and risk profile. Download our guide to see which model is right for your next initiative.",
        divProps2: { className: 'btns' },
        aProps: { className: 'btn btn-primary', href: '#form' },
        linkLabel: 'Get the Guide',
      },
    },
    {
      type: 'WhySection',
      key: 'models',
      content: {
        sectionProps: { className: 'sec', 'data-tone': 'night', 'aria-labelledby': 'models-heading' },
        divProps: { className: 'wrap' },
        divProps2: { className: 'sec-head' },
        divProps3: { className: 't' },
        h2Props: { id: 'models-heading' },
        heading: 'Flexible Engagement Models',
        pProps: { className: 'lead' },
        description: 'Choose an engagement approach that aligns with your business priorities, delivery requirements, and growth objectives.',
        divProps4: { className: 'tiles' },
        featureCardItems: modelCards.map(({ key, title, description, icon }) => ({
          key,
          content: {
            divProps: { className: 'tile' },
            spanProps: { className: 'icb' },
            svgProps: { className: 'ic', viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' },
            pathProps: { d: icon },
            cardTitle: title,
            description,
          },
        })),
      },
    },
    {
      type: 'EngagementGuideSection',
      key: 'guide',
      content: {
        heading: 'Get the Engagement Models Guide',
        description: 'Fill out the form to request a PDF copy of the guide.',
        supportingText: 'Compare the three models and see how each fits your team’s capacity, delivery milestones, and need for specialist expertise.',
        legacyFormUrl: 'https://palni.com/engagement-models/#et_pb_contact_form_9744a3e7-494e-4b5c-b994-66fb43d3277f',
      },
    },
  ],
}
