import { iconPaths } from '../iconPaths'
import { chromeByPage } from './navigation'

export default {
  layout: 'PageLayout',
  content: {
    ...chromeByPage.home,
    divProps: { className: 'page-root' },
    aProps: { className: 'skip', href: '#main' },
    linkLabel: 'Skip to content',
    divProps2: { className: 'bg', 'aria-hidden': true },
    spanProps: { className: 'glow' },
    mainProps: { id: 'main' },
  },
  sections: [
    {
      type: 'IsoCertifiedSection',
      key: 'iso-certified',
      content: {
        breadcrumb: 'ISO Certified',
        heading: 'Palni achieves ISO 27001, ISO 42001 and SOC 2',
        summary: 'Independent verification of how Palni protects customer data, manages information security and governs AI responsibly.',
        credentials: [
          {
            id: 'iso-27001',
            title: 'ISO/IEC 27001',
            status: 'Certified',
            description: 'Information security management for Palni Inc. and Palni India Pvt. Ltd.',
            logo: '/assets/img/logos/palni-iso-27001.png',
          },
          {
            id: 'iso-42001',
            title: 'ISO/IEC 42001',
            status: 'Certified',
            description: 'Management practices for responsible AI.',
            icon: iconPaths.microchip,
          },
          {
            id: 'soc-2',
            title: 'SOC 2 Type II',
            status: 'Audit completed',
            description: 'Independent assessment of controls for security, availability and confidentiality.',
            logo: '/assets/img/logos/palni-soc-2.png',
          },
        ],
        detailsHeading: 'What this means for our customers',
        details: [
          'Palni has earned ISO/IEC 27001 and ISO/IEC 42001 certification and completed an independent SOC 2 Type II audit. ISO/IEC 27001 confirms that Palni Inc. and Palni India Pvt. Ltd. follow an internationally recognized approach to protecting information.',
          'The SOC 2 audit assessed Palni’s controls for security, availability and confidentiality against industry criteria. Customers can rely on documented processes, regular reviews and controls that independent auditors have evaluated.',
        ],
        quote: 'Trust has always been at the heart of how we build Palni. These certifications are independent proof of our commitment to security and responsible AI.',
        closing: 'Palni will continue to strengthen its security practices as its platform and customers grow.',
      },
    },
  ],
}
