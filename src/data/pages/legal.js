import { chromeByPage } from './navigation'
import { privacyCopy } from './privacy-policy'
import { termsCopy } from './terms-conditions'

function policyPage(key, title, content) {
  return {
    layout: 'PageLayout',
    content: {
      ...chromeByPage[key],
      divProps: { className: 'page-root' },
      aProps: { className: 'skip', href: '#main' },
      linkLabel: 'Skip to content',
      divProps2: { className: 'bg', 'aria-hidden': true },
      spanProps: { className: 'glow' },
      mainProps: { id: 'main' },
    },
    sections: [
      { key: 'hero', type: 'PolicyHero', content: { title } },
      {
        key: 'policy-content',
        type: 'PolicyContent',
        content,
      },
    ],
  }
}

export const privacyPolicy = policyPage(
  'privacy-policy',
  'Privacy Policy',
  privacyCopy,
)

export const termsConditions = policyPage(
  'terms-conditions',
  'Terms & Conditions',
  { introduction: [termsCopy.introduction], topics: termsCopy.topics },
)
