import { iconPaths } from '../iconPaths'

import { chromeByPage } from './navigation'

// Local content preserved verbatim. Reorder sections here; templates contain no page copy.
export default {
  layout: "PageLayout",
  content: {
    ...chromeByPage["cx-solutions"], ...{
      "divProps": {
        "className": "page-root"
      },
      "aProps": {
        "className": "skip",
        "href": "#main"
      },
      "linkLabel": "Skip to content",
      "divSpace2": "\n",
      "divProps2": {
        "className": "bg",
        "aria-hidden": "true"
      },
      "iProps": {},
      "iProps2": {},
      "iProps3": {},
      "spanProps": {
        "className": "glow"
      },
      "divSpace8": "\n",
      "divSpace9": "\n",
      "divSpace10": "\n",
      "mainProps": {
        "className": "service-page",
        "id": "main"
      },
      "divSpace11": "\n"
    }
  },
  sections: [
    {
      "type": "text",
      "key": "space-0",
      "content": "\n"
    },
    {
      "type": "HeroSubSectionVariant5",
      "key": "cx-solutions-HeroSubSectionVariant5-1",
      "content": {
        "sectionProps": {
          "data-tone": "brand",
          "className": "hero sub",
          "aria-labelledby": "h1",
          "data-scene-host": ""
        },
        "canvasProps": {
          "className": "field",
          "data-field": "confluence",
          "data-colors": "sf,sn,db",
          "data-density": "0.8",
          "data-interactive": "true",
          "aria-hidden": "true"
        },
        "sectionSpace2": "\n",
        "divProps": {
          "className": "wrap"
        },
        "breadcrumbs": {
          "navProps": {
            "className": "crumbs",
            "aria-label": "Breadcrumb"
          },
          "aProps": {
            "href": "/"
          },
          "linkLabel": "Home",
          "spanProps": {
            "aria-hidden": "true"
          },
          "label": "/",
          "spanProps2": {},
          "label2": "Capabilities",
          "spanProps3": {
            "aria-hidden": "true"
          },
          "label3": "/",
          "spanProps4": {
            "aria-current": "page"
          },
          "label4": "CX Solutions"
        },
        "h1Props": {
          "id": "h1"
        },
        "spanProps": {
          "className": "w"
        },
        "spanProps2": {
          "style": {
            "--i": "0"
          }
        },
        "label": "CX",
        "h1Space2": " ",
        "spanProps3": {
          "className": "w"
        },
        "spanProps4": {
          "style": {
            "--i": "1"
          }
        },
        "label2": "Solutions",
        "h1Space3": " ",
        "spanProps5": {
          "className": "w"
        },
        "spanProps6": {
          "style": {
            "--i": "2"
          }
        },
        "label3": "That",
        "h1Space4": " ",
        "spanProps7": {
          "className": "w"
        },
        "spanProps8": {
          "style": {
            "--i": "3"
          }
        },
        "label4": "Improve",
        "h1Space5": " ",
        "spanProps9": {
          "className": "w"
        },
        "spanProps10": {
          "style": {
            "--i": "4"
          }
        },
        "label5": "Service,",
        "h1Space6": " ",
        "spanProps11": {
          "className": "w"
        },
        "spanProps12": {
          "style": {
            "--i": "5"
          }
        },
        "label6": "Support",
        "h1Space7": " ",
        "spanProps13": {
          "className": "w"
        },
        "spanProps14": {
          "style": {
            "--i": "6"
          }
        },
        "label7": "and",
        "h1Space8": " ",
        "spanProps15": {
          "className": "w"
        },
        "spanProps16": {
          "style": {
            "--i": "7"
          }
        },
        "label8": "Loyalty",
        "pProps": {
          "className": "lead"
        },
        "description": "We help businesses modernize customer journeys, support operations, and back-office processes with technology-enabled CX services.",
        "divProps2": {
          "className": "btns"
        },
        "aProps": {
          "className": "btn btn-primary",
          "href": "/contact-us"
        },
        "linkLabel": "Start with a Discovery",
        "aProps2": {
          "className": "btn btn-ghost",
          "href": "/use-cases"
        },
        "linkLabel2": "View Use Cases"
      }
    },
    {
      "type": "text",
      "key": "space-2",
      "content": "\n\n"
    },
    {
      "type": "StorySection",
      "key": "intro",
      "content": {
        "sectionProps": {
          "data-tone": "sf",
          "className": "sec",
          "id": "intro",
          "aria-labelledby": "h-intro"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "split"
        },
        "h2Props": {
          "id": "h-intro"
        },
        "heading": "Intelligent Support",
        "divProps3": {
          "className": "body"
        },
        "pProps": {},
        "description": "AI-enabled routing, case handling, and knowledge — so customers get faster answers and teams spend less time on manual work."
      }
    },
    {
      "type": "text",
      "key": "space-4",
      "content": "\n"
    },
    {
      "type": "FocusSection",
      "key": "focus",
      "content": {
        "sectionProps": {
          "data-tone": "night",
          "className": "sec",
          "id": "focus",
          "aria-labelledby": "h-focus"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "sec-head"
        },
        "divProps3": {
          "className": "t"
        },
        "h2Props": {
          "id": "h-focus"
        },
        "heading": "Where We Focus",
        "pProps": {
          "className": "lead"
        },
        "description": "The priority areas that improve customer experience and service outcomes.",
        "divProps4": {
          "className": "ledger"
        },
        "divProps5": {
          "className": "row"
        },
        "spanProps": {
          "className": "icb"
        },
        "svgProps": {
          "className": "ic",
          "viewBox": "0 0 24 24",
          "aria-hidden": "true",
          "focusable": "false"
        },
        "pathProps": {
          "d": iconPaths.route
        },
        "h3Props": {
          "className": "h3d"
        },
        "cardTitle": "Customer Journey Transformation",
        "pProps2": {},
        "description2": "Design and optimize end-to-end customer journeys across digital and human touchpoints.",
        "divProps6": {
          "className": ""
        },
        "divProps7": {
          "className": "row"
        },
        "spanProps2": {
          "className": "icb"
        },
        "svgProps2": {
          "className": "ic",
          "viewBox": "0 0 24 24",
          "aria-hidden": "true",
          "focusable": "false"
        },
        "pathProps2": {
          "d": iconPaths.headset
        },
        "h3Props2": {
          "className": "h3d"
        },
        "cardTitle2": "AI and Intelligent Support",
        "pProps3": {},
        "description3": "Embed AI into customer interactions and support workflows to enable faster responses, smarter routing, and better resolution.",
        "divProps8": {
          "className": ""
        },
        "divProps9": {
          "className": "row"
        },
        "spanProps3": {
          "className": "icb"
        },
        "svgProps3": {
          "className": "ic",
          "viewBox": "0 0 24 24",
          "aria-hidden": "true",
          "focusable": "false"
        },
        "pathProps3": {
          "d": "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
        },
        "h3Props3": {
          "className": "h3d"
        },
        "cardTitle3": "Service Operations and Visibility",
        "pProps4": {},
        "description4": "Improve service performance with better case management and real-time insights across SLAs and resolution timelines.",
        "divProps10": {
          "className": ""
        },
        "divProps11": {
          "className": "row"
        },
        "spanProps4": {
          "className": "icb"
        },
        "svgProps4": {
          "className": "ic",
          "viewBox": "0 0 24 24",
          "aria-hidden": "true",
          "focusable": "false"
        },
        "pathProps4": {
          "d": iconPaths.channels
        },
        "h3Props4": {
          "className": "h3d"
        },
        "cardTitle4": "Omnichannel Support",
        "pProps5": {},
        "description5": "Voice, chat, email, and digital channels managed in a unified support model so customers get a consistent experience.",
        "divProps12": {
          "className": ""
        }
      }
    },
    {
      "type": "text",
      "key": "space-6",
      "content": "\n"
    },
    {
      "type": "PrinciplesSection",
      "key": "capabilities",
      "content": {
        "sectionProps": {
          "data-tone": "sn",
          "className": "sec",
          "id": "capabilities",
          "aria-labelledby": "h-capabilities"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "sec-head"
        },
        "divProps3": {
          "className": "t"
        },
        "h2Props": {
          "id": "h-capabilities"
        },
        "heading": "CX Capabilities",
        "pProps": {
          "className": "lead"
        },
        "description": "From customer journeys and intelligent support to omnichannel service, operations, insights, and knowledge, we design CX as one connected experience rather than a collection of channels. Shared customer context, clear ownership, and a consistent path to resolution keep every interaction informed and seamless.",
        "divProps4": {
          "className": "tiles"
        },
        "featureCardItems": [
          {
            "key": "xp-customer-journeys",
            "content": {
              "divProps": {
                "className": "tile",
                "id": "xp-customer-journeys"
              },
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.route
              },
              "cardTitle": "Customer Journeys",
              "h3Props": {
                "className": "h4d"
              },
              "description": "Design and optimize end-to-end customer journeys across digital and human touchpoints. We find the handoffs that break the experience and reconnect them so the journey stays consistent.",
              "details": {
                "headline": "Journeys that stay connected",
                "items": [
                  "Journey design",
                  "Touchpoints",
                  "Handoffs"
                ]
              }
            }
          },
          {
            "key": "xp-intelligent-support",
            "content": {
              "divProps": {
                "className": "tile",
                "id": "xp-intelligent-support"
              },
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.headset
              },
              "cardTitle": "Intelligent Support",
              "h3Props": {
                "className": "h4d"
              },
              "description": "Embed AI into customer interactions and support workflows for smarter routing and better resolution. We put assist where agents and customers already work so cases close faster without extra tools.",
              "details": {
                "headline": "Support that resolves faster",
                "items": [
                  "Routing",
                  "AI assist",
                  "Resolution"
                ]
              }
            }
          },
          {
            "key": "xp-service-operations",
            "content": {
              "divProps": {
                "className": "tile",
                "id": "xp-service-operations"
              },
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
              },
              "cardTitle": "Service Operations",
              "h3Props": {
                "className": "h4d"
              },
              "description": "Improve service performance with better case management and real-time insights. We make SLAs, queues, and ownership visible so leaders can see where work stalls and why.",
              "details": {
                "headline": "Service performance you can see",
                "items": [
                  "Case management",
                  "SLAs",
                  "Visibility"
                ]
              }
            }
          },
          {
            "key": "xp-omnichannel",
            "content": {
              "divProps": {
                "className": "tile",
                "id": "xp-omnichannel"
              },
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.channels
              },
              "cardTitle": "Omnichannel",
              "h3Props": {
                "className": "h4d"
              },
              "description": "Voice, chat, email, and digital channels managed in a unified support model. Customers keep the same context and ownership as they move between channels, instead of starting over.",
              "details": {
                "headline": "One support model across channels",
                "items": [
                  "Voice",
                  "Chat",
                  "Email"
                ]
              }
            }
          },
          {
            "key": "xp-insights-and-analytics",
            "content": {
              "divProps": {
                "className": "tile",
                "id": "xp-insights-and-analytics"
              },
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.analytics
              },
              "cardTitle": "Insights and Analytics",
              "h3Props": {
                "className": "h4d"
              },
              "description": "Capture and analyze interaction data to understand behavior, sentiment, and service performance. We turn those signals into actions teams can use — not a dashboard that sits unused.",
              "details": {
                "headline": "Experience measured, not guessed",
                "items": [
                  "Sentiment",
                  "Behaviour",
                  "Service performance"
                ]
              }
            }
          },
          {
            "key": "xp-knowledge",
            "content": {
              "divProps": {
                "className": "tile",
                "id": "xp-knowledge"
              },
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.book
              },
              "cardTitle": "Knowledge",
              "h3Props": {
                "className": "h4d"
              },
              "description": "Centralize knowledge bases to enable faster resolution and consistent customer responses. Agents and customers get the same answer from owned content, so service quality does not depend on who picks up the case.",
              "details": {
                "headline": "Answers that stay consistent",
                "items": [
                  "Knowledge bases",
                  "Consistency",
                  "Faster resolution"
                ]
              }
            }
          }
        ]
      }
    },
    {
      "type": "text",
      "key": "space-8",
      "content": "\n"
    },
    {
      "type": "TalkSection",
      "key": "talk",
      "content": {
        "sectionProps": {
          "data-tone": "brand",
          "className": "sec tight band-sec",
          "id": "talk",
          "aria-labelledby": "h-talk"
        },
        "divProps": {
          "className": "wrap"
        },
        "contactBand": {
          "divProps": {
            "className": "band"
          },
          "spanProps": {
            "className": "band-glow",
            "aria-hidden": "true"
          },
          "divProps2": {
            "className": "band-t"
          },
          "h2Props": {
            "id": "h-talk"
          },
          "heading": "Find Where the Experience Breaks",
          "pProps": {},
          "description": "We’ll find the journey or support break that is costing conversion, loyalty, or handle time.",
          "aProps": {
            "className": "btn btn-primary",
            "href": "/contact-us"
          },
          "linkLabel": "Start with a Discovery ",
          "svgProps": {
            "viewBox": "0 0 14 14",
            "aria-hidden": "true"
          },
          "pathProps": {
            "d": iconPaths.buttonArrow,
            "fill": "none",
            "stroke": "currentColor",
            "strokeWidth": "1.4",
            "strokeLinecap": "round",
            "strokeLinejoin": "round"
          }
        }
      }
    },
    {
      "type": "text",
      "key": "space-10",
      "content": "\n"
    },
    {
      "type": "OffersSection",
      "key": "offers",
      "content": {
        "sectionProps": {
          "data-tone": "db",
          "className": "sec",
          "id": "offers",
          "aria-labelledby": "h-offers"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "sec-head"
        },
        "divProps3": {
          "className": "t"
        },
        "h2Props": {
          "id": "h-offers"
        },
        "heading": "Start With What Matters Now",
        "pProps": {
          "className": "lead"
        },
        "description": "Target a specific business problem, strengthen what is already in place, or define the next move with confidence. Our focused engagements turn priorities into a clear path to action.",
        "divProps4": {
          "className": "tiles four offers"
        },
        "featureCardVariant3Items": [
          {
            "key": "FeatureCardVariant3-24d301f1",
            "space": "",
            "content": {
              "articleProps": { "className": "tile offer" },
              "spanProps": {
                "className": "pill"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
              },
              "label": "2 weeks",
              "h3Props": {
                "className": "h4d"
              },
              "cardTitle": "Journey Friction Diagnostic",
              "pProps": {},
              "description": "Find the handoffs, channel breaks, and delays that cost conversion, loyalty, or extra handle time.",
              "divProps": {
                "className": "gets"
              },
              "bProps": {},
              "label2": "You get",
              "spanProps2": {},
              "label3": "Journey friction map, ranked fixes, and a 90-day CX path."
            }
          },
          {
            "key": "FeatureCardVariant3-5c5a2493",
            "space": "",
            "content": {
              "articleProps": { "className": "tile offer" },
              "spanProps": {
                "className": "pill"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
              },
              "label": "3 weeks",
              "h3Props": {
                "className": "h4d"
              },
              "cardTitle": "Intelligent Support Review",
              "pProps": {},
              "description": "See where routing, knowledge, and AI assist would resolve cases faster — without adding agent load.",
              "divProps": {
                "className": "gets"
              },
              "bProps": {},
              "label2": "You get",
              "spanProps2": {},
              "label3": "Support flow map, assist opportunities, and a fundable automation scope."
            }
          },
          {
            "key": "FeatureCardVariant3-65f8993b",
            "space": "",
            "content": {
              "articleProps": { "className": "tile offer" },
              "spanProps": {
                "className": "pill"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
              },
              "label": "4 weeks",
              "h3Props": {
                "className": "h4d"
              },
              "cardTitle": "Omnichannel Operating Model",
              "pProps": {},
              "description": "Unify voice, chat, email, and digital into one ownership model so customers stop repeating themselves.",
              "divProps": {
                "className": "gets"
              },
              "bProps": {},
              "label2": "You get",
              "spanProps2": {},
              "label3": "Channel operating model, case ownership rules, and an implementation plan."
            }
          },
          {
            "key": "FeatureCardVariant3-f9d51295",
            "space": "",
            "content": {
              "articleProps": { "className": "tile offer" },
              "spanProps": {
                "className": "pill"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
              },
              "label": "2 weeks",
              "h3Props": {
                "className": "h4d"
              },
              "cardTitle": "Knowledge Consistency Audit",
              "pProps": {},
              "description": "Eliminate conflicting answers so agents and customers get the same resolution every time.",
              "divProps": {
                "className": "gets"
              },
              "bProps": {},
              "label2": "You get",
              "spanProps2": {},
              "label3": "Knowledge gap list, ownership model, and a first consistent answer set."
            }
          }
        ]
      }
    },
    {
      "type": "text",
      "key": "space-12",
      "content": "\n"
    },
    {
      "type": "HowSectionVariant2",
      "key": "how",
      "content": {
        "sectionProps": {
          "data-tone": "night",
          "className": "sec",
          "id": "how",
          "aria-labelledby": "h-how"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "sec-head"
        },
        "divProps3": {
          "className": "t"
        },
        "h2Props": {
          "id": "h-how"
        },
        "heading": "How We Drive CX Transformation",
        "pProps": {
          "className": "lead"
        },
        "description": "From assessment through production. CX built for journeys, service operations and scale.",
        "processStepsVariant2": {
          "olProps": {
            "className": "steps three",
            "style": {
              "listStyle": "none",
              "margin": "0",
              "padding": "0"
            }
          },
          "liProps": {
            "className": "step"
          },
          "spanProps": {
            "className": "n",
            "aria-hidden": "true"
          },
          "label": "1",
          "h3Props": {},
          "cardTitle": "Align",
          "pProps": {},
          "description": "We assess your current journeys, support model, and operations to identify where CX and automation can improve.",
          "liProps2": {
            "className": "step"
          },
          "spanProps2": {
            "className": "n",
            "aria-hidden": "true"
          },
          "label2": "2",
          "h3Props2": {},
          "cardTitle2": "Execute",
          "pProps2": {},
          "description2": "From journey design to platform delivery — one team connects channels, data, and AI into working customer operations.",
          "liProps3": {
            "className": "step"
          },
          "spanProps3": {
            "className": "n",
            "aria-hidden": "true"
          },
          "label3": "3",
          "h3Props3": {},
          "cardTitle3": "Scale",
          "pProps3": {},
          "description3": "Processes designed for growth and complexity, with CX systems built for consistent service and measurable loyalty outcomes."
        }
      }
    },
    {
      "type": "text",
      "key": "space-14",
      "content": "\n"
    },
    {
      "type": "ResultsSectionVariant2",
      "key": "results",
      "content": {
        "sectionProps": {
          "data-tone": "brand",
          "className": "sec slider-sec",
          "id": "results",
          "aria-labelledby": "h-results"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "sec-head"
        },
        "divProps3": {
          "className": "t"
        },
        "h2Props": {
          "id": "h-results"
        },
        "heading": "Selected Client Outcomes",
        "divProps4": {
          "className": "slider",
          "aria-roledescription": "carousel",
          "aria-label": "Selected client outcomes"
        },
        "divProps5": {
          "className": "slides"
        },
        "outcomeSlideVariant2": {
          "articleProps": {
            "className": "slide c-brand",
            "role": "group",
            "aria-roledescription": "slide",
            "aria-label": "1 of 1"
          },
          "articleSpace": "\n",
          "imgProps": {
            "className": "sl-bg",
            "src": "/assets/img/cs-cx-guided-selling.webp",
            "alt": "",
            "width": "1456",
            "height": "818",
            "loading": "lazy",
            "decoding": "async"
          },
          "divProps": {
            "className": "wrap sl-body"
          },
          "spanProps": {
            "className": "sl-k"
          },
          "label": "Selected client outcome",
          "h3Props": {
            "className": "sl-t"
          },
          "cardTitle": "Guided Selling and Workflow Automation",
          "pProps": {},
          "description": "Implemented guided selling with AI driven recommendations and workflow automation.",
          "divSpace4": "\n",
          "spanProps2": {
            "className": "sl-tag"
          },
          "label2": "CX Solutions · Guided selling",
          "aProps": {
            "className": "link",
            "href": "/use-cases"
          },
          "linkLabel": "Read the use case"
        }
      }
    },
    {
      "type": "text",
      "key": "space-16",
      "content": "\n"
    },
    {
      "type": "WhySection",
      "key": "why",
      "content": {
        "sectionProps": {
          "data-tone": "sf",
          "className": "sec",
          "id": "why",
          "aria-labelledby": "h-why"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "sec-head"
        },
        "divProps3": {
          "className": "t"
        },
        "h2Props": {
          "id": "h-why"
        },
        "heading": "Why Organisations Choose Palni",
        "pProps": {
          "className": "lead"
        },
        "description": "A CX partner focused on practical experience outcomes — from journey strategy through platform delivery — with solutions built for scale.",
        "divProps4": {
          "className": "quad"
        },
        "featureCardItems": [
          {
            "key": "FeatureCard-d209b266",
            "space": "",
            "content": {
              "divProps": {},
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.route
              },
              "h3Props": {},
              "cardTitle": "Journey Expertise",
              "pProps": {},
              "description": "Cross-channel experience design grounded in real customer behavior, operational constraints, and business goals."
            }
          },
          {
            "key": "FeatureCard-dea06658",
            "space": "",
            "content": {
              "divProps": {},
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": iconPaths.integration
              },
              "h3Props": {},
              "cardTitle": "Platform Fluency",
              "pProps": {},
              "description": "Deep experience integrating CRM, service, marketing, and analytics platforms into one connected CX stack."
            }
          },
          {
            "key": "FeatureCard-c342b622",
            "space": "",
            "content": {
              "divProps": {},
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M4 4h6v5H4z M14 15h6v5h-6z M7 9v4a2 2 0 0 0 2 2h5"
              },
              "h3Props": {},
              "cardTitle": "End-to-End Delivery",
              "pProps": {},
              "description": "From assessment and architecture to implementation and optimization — one team accountable for the full CX lifecycle."
            }
          },
          {
            "key": "FeatureCard-46725eb2",
            "space": "",
            "content": {
              "divProps": {},
              "spanProps": {
                "className": "icb"
              },
              "svgProps": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps": {
                "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z M12 12.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"
              },
              "h3Props": {},
              "cardTitle": "Measurable Outcomes",
              "pProps": {},
              "description": "Clear success metrics tied to conversion, retention, satisfaction, service efficiency, and lifetime value."
            }
          }
        ]
      }
    },
    {
      "type": "text",
      "key": "space-18",
      "content": "\n"
    },
    {
      "type": "DiscoveryCTA",
      "key": "final",
      "content": {
        "sectionProps": {
          "data-tone": "brand",
          "className": "cta pt-0",
          "id": "final",
          "aria-labelledby": "h-final"
        },
        "divProps": {
          "className": "wrap"
        },
        "divProps2": {
          "className": "cta-panel"
        },
        "canvasProps": {
          "data-field": "confluence",
          "data-colors": "sf,sn,db",
          "data-density": ".6",
          "data-fade": ".06",
          "aria-hidden": "true"
        },
        "divSpace3": "\n",
        "divProps3": {
          "className": "cta-grid"
        },
        "divProps4": {
          "className": "cta-main"
        },
        "h2Props": {
          "id": "h-final"
        },
        "heading": "Let's Talk About Your CX Priorities",
        "pProps": {
          "className": "lead"
        },
        "description": "We assess your current journeys, support model, and operations to identify where CX, automation, and process improvements deliver impact.",
        "divProps5": {
          "className": "btns"
        },
        "aProps": {
          "className": "btn btn-primary",
          "href": "/contact-us"
        },
        "linkLabel": "Start with a Discovery",
        "aProps2": {
          "className": "btn btn-ghost",
          "href": "/use-cases"
        },
        "linkLabel2": "View Use Cases",
        "divSpace12": "\n",
        "discoverySteps": {
          "olProps": {
            "className": "cta-steps",
            "aria-label": "What happens next"
          },
          "liProps": {},
          "spanProps": {
            "className": "icb sm"
          },
          "svgProps": {
            "className": "ic",
            "viewBox": "0 0 24 24",
            "aria-hidden": "true",
            "focusable": "false"
          },
          "pathProps": {
            "d": iconPaths.conversations
          },
          "divProps": {},
          "bProps": {},
          "label": "Share your priority",
          "spanProps2": {},
          "label2": "Tell us the challenge, platform or data priority you are working on.",
          "liProps2": {},
          "spanProps3": {
            "className": "icb sm"
          },
          "svgProps2": {
            "className": "ic",
            "viewBox": "0 0 24 24",
            "aria-hidden": "true",
            "focusable": "false"
          },
          "pathProps2": {
            "d": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.6a3.5 3.5 0 0 1 0 6.8 M18 14.2a6 6 0 0 1 3.5 5.8"
          },
          "divProps2": {},
          "bProps2": {},
          "label3": "Meet a platform expert",
          "spanProps4": {},
          "label4": "A senior Palni expert reviews your current setup with you.",
          "liProps3": {},
          "spanProps5": {
            "className": "icb sm"
          },
          "svgProps3": {
            "className": "ic",
            "viewBox": "0 0 24 24",
            "aria-hidden": "true",
            "focusable": "false"
          },
          "pathProps3": {
            "d": iconPaths.checklist
          },
          "divProps3": {},
          "bProps3": {},
          "label5": "Agree a practical first step",
          "spanProps6": {},
          "label6": "Leave with a clear starting point you can act on."
        },
        "contactDetails": {
          "divProps": {
            "className": "cta-contact"
          },
          "aProps": {
            "href": "mailto:sales@palni.com"
          },
          "svgProps": {
            "className": "ic",
            "viewBox": "0 0 24 24",
            "aria-hidden": "true",
            "focusable": "false"
          },
          "pathProps": {
            "d": "M3 5h18v14H3z M3.5 6l8.5 7 8.5-7"
          },
          "linkLabel": "sales@palni.com",
          "spanProps": {},
          "svgProps2": {
            "className": "ic",
            "viewBox": "0 0 24 24",
            "aria-hidden": "true",
            "focusable": "false"
          },
          "pathProps2": {
            "d": "M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"
          },
          "label": "214 501 0690",
        }
      }
    },
    {
      "type": "text",
      "key": "space-20",
      "content": "\n"
    }
  ]
}
