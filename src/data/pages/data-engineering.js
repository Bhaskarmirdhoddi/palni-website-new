import { iconPaths } from '../iconPaths'

import { chromeByPage } from './navigation'

// Local content preserved verbatim. Reorder sections here; templates contain no page copy.
export default {
  layout: "PageLayout",
  content: { ...chromeByPage["data-engineering"], ...{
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
} },
  sections: [
  {
    "type": "text",
    "key": "space-0",
    "content": "\n"
  },
  {
    "type": "HeroSubSectionVariant5",
    "key": "data-engineering-HeroSubSectionVariant5-1",
    "content": {
      "sectionProps": {
        "data-tone": "brand",
        "className": "hero sub",
        "aria-labelledby": "h1",
        "data-scene-host": ""
      },
      "canvasProps": {
        "className": "field",
        "data-field": "funnel",
        "data-colors": "brand",
        "data-density": "0.9",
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
        "label4": "Data Engineering"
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
      "label": "Transform",
      "h1Space2": " ",
      "spanProps3": {
        "className": "w"
      },
      "spanProps4": {
        "style": {
          "--i": "1"
        }
      },
      "label2": "Your",
      "h1Space3": " ",
      "spanProps5": {
        "className": "w"
      },
      "spanProps6": {
        "style": {
          "--i": "2"
        }
      },
      "label3": "Enterprise",
      "h1Space4": " ",
      "spanProps7": {
        "className": "w"
      },
      "spanProps8": {
        "style": {
          "--i": "3"
        }
      },
      "label4": "into",
      "h1Space5": " ",
      "spanProps9": {
        "className": "w"
      },
      "spanProps10": {
        "style": {
          "--i": "4"
        }
      },
      "label5": "a",
      "h1Space6": " ",
      "spanProps11": {
        "className": "w"
      },
      "spanProps12": {
        "style": {
          "--i": "5"
        }
      },
      "label6": "Data-Driven",
      "h1Space7": " ",
      "spanProps13": {
        "className": "w"
      },
      "spanProps14": {
        "style": {
          "--i": "6"
        }
      },
      "label7": "Organisation",
      "h1Space8": " ",
      "spanProps15": {
        "className": "w"
      },
      "spanProps16": {
        "style": {
          "--i": "7"
        }
      },
      // "label8": "Organisation",
      // "pProps": {
      //   "className": "lead"
      // },
      "description": "Build the platforms, pipelines and governed models that make reporting trusted and AI usable.",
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
      "heading": "AI-Ready Data",
      "divProps3": {
        "className": "body"
      },
      "pProps": {},
      "description": "Governed, trusted data platforms that make analytics and AI reliable, not another isolated project. We help organisations centralise fragmented data, modernise reporting and build scalable systems that support analytics, automation and operations."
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
      "description": "The priority areas that drive measurable business impact.",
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
        "d": "M12 3l9 5-9 5-9-5z M3 12.5l9 5 9-5 M3 17l9 5 9-5"
      },
      "h3Props": {
        "className": "h3d"
      },
      "cardTitle": "Modern Data Platforms",
      "pProps2": {},
      "description2": "Lakehouse architectures to unify data, analytics, and AI so teams work from one trusted foundation instead of disconnected stores.",
      "divProps6": {
        "className": "aside"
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
        "d": "M4 20h16 M7 16v-5 M12 16V7 M17 16v-8"
      },
      "h3Props2": {
        "className": "h3d"
      },
      "cardTitle2": "Data Warehousing and Analytics",
      "pProps3": {},
      "description3": "Centralized data, transformation, and analytics for reporting and business insights that leadership can act on.",
      "divProps8": {
        "className": "aside"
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
        "d": "M5 9h14v10H5z M12 5v4 M12 3.6a1.4 1.4 0 1 0 0 .01 M9 13.5v1 M15 13.5v1 M9.5 17h5 M2.5 12.5v3 M21.5 12.5v3"
      },
      "h3Props3": {
        "className": "h3d"
      },
      "cardTitle3": "Data for AI Agents",
      "pProps4": {},
      "description4": "Governed data with lineage and access control that AI agents can query safely.",
      "divProps10": {
        "className": "aside"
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
        "d": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4"
      },
      "h3Props4": {
        "className": "h3d"
      },
      "cardTitle4": "Governance and Quality",
      "pProps5": {},
      "description5": "Access control, lineage, and quality built into the platform so data stays trusted as it scales across teams and use cases.",
      "divProps12": {
        "className": "aside"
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
      "heading": "Data Engineering Capabilities",
      "pProps": {
        "className": "lead"
      },
      "description": "From ingestion to insight, we engineer data platforms, pipelines, warehousing, analytics, transformation, and governance as one connected foundation. Cloud warehouses, lakehouse platforms, and governed data models work together so reporting, analytics, and AI operate on consistent, trusted data.",
      "divProps4": {
        "className": "tiles"
      },
      "featureCardItems": [
        {
          "key": "xp-data-platforms",
          "content": {
            "divProps": {
              "className": "tile",
              "id": "xp-data-platforms"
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
              "d": iconPaths.layers
            },
            "cardTitle": "Data Platforms",
            "h3Props": {
              "className": "h4d"
            },
            "description": "Cloud data platforms that bring sources, models, and access onto one foundation — lakehouse or warehouse, chosen for how the business actually operates. We unify those stores so teams stop working from competing copies of the same data.",
            "details": {
              "headline": "Lakehouse architectures that unify the estate",
              "items": [
                "Lakehouse",
                "Cloud warehouses",
                "Platform design"
              ]
            }
          }
        },
        {
          "key": "xp-warehousing",
          "content": {
            "divProps": {
              "className": "tile",
              "id": "xp-warehousing"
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
              "d": "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"
            },
            "cardTitle": "Warehousing",
            "h3Props": {
              "className": "h4d"
            },
            "description": "Snowflake and cloud warehouses for sharing, performance, and analytics that grow with the business. We design the warehouse so reporting stays fast, governed, and ready as volumes and users increase.",
            "details": {
              "headline": "Warehousing built for scale",
              "items": [
                "Snowflake",
                "Sharing",
                "Scalable analytics"
              ]
            }
          }
        },
        {
          "key": "xp-integration-and-pipelines",
          "content": {
            "divProps": {
              "className": "tile",
              "id": "xp-integration-and-pipelines"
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
              "d": iconPaths.workflow
            },
            "cardTitle": "Integration and Pipelines",
            "h3Props": {
              "className": "h4d"
            },
            "description": "Streaming, ingestion, and automated pipelines that connect systems without brittle handoffs. We move data when the business needs it — with monitoring, retries, and ownership so jobs do not fail silently.",
            "details": {
              "headline": "Data that moves when the business needs it",
              "items": [
                "Kafka",
                "Ingestion",
                "Event processing"
              ]
            }
          }
        },
        {
          "key": "xp-analytics",
          "content": {
            "divProps": {
              "className": "tile",
              "id": "xp-analytics"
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
            "cardTitle": "Analytics",
            "h3Props": {
              "className": "h4d"
            },
            "description": "Tableau, Power BI, and reporting layers on consistent models — so every team sees the same numbers. We fix metric conflicts at the model layer instead of patching dashboards after the fact.",
            "details": {
              "headline": "Insights teams can trust",
              "items": [
                "Visualisation",
                "Reporting",
                "Business insights"
              ]
            }
          }
        },
        {
          "key": "xp-transformation",
          "content": {
            "divProps": {
              "className": "tile",
              "id": "xp-transformation"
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
              "d": iconPaths.workflow
            },
            "cardTitle": "Transformation",
            "h3Props": {
              "className": "h4d"
            },
            "description": "DBT and analytics engineering that turn raw data into governed, reusable models. We build transformations teams can maintain, test, and trust as new sources and use cases are added.",
            "details": {
              "headline": "Models that stay maintainable",
              "items": [
                "dbt",
                "Modelling",
                "Analytics engineering"
              ]
            }
          }
        },
        {
          "key": "xp-governance",
          "content": {
            "divProps": {
              "className": "tile",
              "id": "xp-governance"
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
              "d": iconPaths.governance
            },
            "cardTitle": "Governance",
            "h3Props": {
              "className": "h4d"
            },
            "description": "Access, lineage, quality, and compliance designed into the platform — not added after the fact. We make it clear who owns the data, who can use it, and whether it is ready for analytics or AI.",
            "details": {
              "headline": "Quality and control as the data grows",
              "items": [
                "Access control",
                "Lineage",
                "Compliance"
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
        "heading": "Let's Talk Data",
        "pProps": {},
        "description": "We will review quality, pipelines, reporting and AI readiness, and find the first gap worth fixing.",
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
      "description": "Target a specific problem, strengthen what is already in place or define the next move. Each focused engagement turns a priority into a clear plan.",
      "divProps4": {
        "className": "tiles four offers"
      },
      "featureCardVariant3Items": [
        {
          "key": "FeatureCardVariant3-c35f4de5",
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
            "cardTitle": "Data Foundation Diagnostic",
            "pProps": {},
            "description": "See where data fragments, quality breaks, and reporting cannot be trusted — then rank the fixes that unlock analytics and AI.",
            "divProps": {
              "className": "gets"
            },
            "bProps": {},
            "label2": "You get",
            "spanProps2": {},
            "label3": "Source map, quality risks, and a sequenced modernization plan."
          }
        },
        {
          "key": "FeatureCardVariant3-d1ec51d6",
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
            "cardTitle": "Pipeline Acceleration Plan",
            "pProps": {},
            "description": "Find the latency, brittle jobs, and handoffs that keep teams waiting on data.",
            "divProps": {
              "className": "gets"
            },
            "bProps": {},
            "label2": "You get",
            "spanProps2": {},
            "label3": "Pipeline inventory, bottleneck list, and a 90-day acceleration scope."
          }
        },
        {
          "key": "FeatureCardVariant3-1fa698da",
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
            "cardTitle": "Analytics Trust Review",
            "pProps": {},
            "description": "Reconcile competing numbers so leadership, finance, and operations work from one model.",
            "divProps": {
              "className": "gets"
            },
            "bProps": {},
            "label2": "You get",
            "spanProps2": {},
            "label3": "Metric conflict list, governed model recommendations, and dashboard priorities."
          }
        },
        {
          "key": "FeatureCardVariant3-15c20e65",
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
            "cardTitle": "AI Readiness Assessment",
            "pProps": {},
            "description": "Confirm whether your data, lineage, and access controls can safely ground AI — before you fund an agent.",
            "divProps": {
              "className": "gets"
            },
            "bProps": {},
            "label2": "You get",
            "spanProps2": {},
            "label3": "Readiness score, data gaps, and the first AI-safe use case."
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
      "heading": "How We Drive Data Transformation",
      "pProps": {
        "className": "lead"
      },
      "description": "From assessment through production. Data platforms built for quality, governance and AI readiness.",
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
        "description": "We review your current data environment and identify where quality, pipelines, or AI readiness can improve.",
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
        "description2": "From assessment and architecture to implementation — one team designs and builds platforms that unify data, analytics, and AI.",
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
        "description3": "Architectures designed for growth and complexity, with governed data that stays reliable as the business expands."
      }
    }
  },
  {
    "type": "text",
    "key": "space-14",
    "content": "\n"
  },
  {
    "type": "ResultsSection",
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
      "outcomeSlideItems": [
        {
          "key": "OutcomeSlide-6789faf6",
          "space": "",
          "content": {
            "articleProps": {
              "className": "slide c-brand",
              "role": "group",
              "aria-roledescription": "slide",
              "aria-label": "1 of 3"
            },
            "articleSpace": "\n",
            "imgProps": {
              "className": "sl-bg",
              "src": "/assets/img/cs-de-realtime.webp",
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
            "spanProps2": {
              "className": "sl-met"
            },
            "label2": "40%",
            "h3Props": {
              "className": "sl-t"
            },
            "cardTitle": "Increase in Real-Time Data Availability",
            "pProps": {},
            "description": "Migrated 10TB+ of fragmented enterprise data into Databricks with automated pipelines, central governance and trusted reporting across ERP, CRM and legacy systems. 70% improvement in data trust. $100K annual ELT savings.",
            "divSpace5": "\n",
            "spanProps3": {
              "className": "sl-tag"
            },
            "label3": "Data Engineering · Lakehouse migration",
            "aProps": {
              "className": "link",
              "href": "/use-cases"
            },
            "linkLabel": "Read the use case"
          }
        },
        {
          "key": "OutcomeSlide-94abefa4",
          "space": "",
          "content": {
            "articleProps": {
              "className": "slide c-brand",
              "role": "group",
              "aria-roledescription": "slide",
              "aria-label": "2 of 3",
              "hidden": true
            },
            "articleSpace": "\n",
            "imgProps": {
              "className": "sl-bg",
              "src": "/assets/img/cs-de-reporting.webp",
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
            "spanProps2": {
              "className": "sl-met"
            },
            "label2": "70%",
            "h3Props": {
              "className": "sl-t"
            },
            "cardTitle": "Faster Reporting",
            "pProps": {},
            "description": "Unified data into a scalable Snowflake platform with real-time pipelines and central reporting.",
            "divSpace5": "\n",
            "spanProps3": {
              "className": "sl-tag"
            },
            "label3": "Data Engineering · Snowflake platform",
            "aProps": {
              "className": "link",
              "href": "/use-cases"
            },
            "linkLabel": "Read the use case"
          }
        },
        {
          "key": "OutcomeSlide-e3613c95",
          "space": "",
          "content": {
            "articleProps": {
              "className": "slide c-brand",
              "role": "group",
              "aria-roledescription": "slide",
              "aria-label": "3 of 3",
              "hidden": true
            },
            "articleSpace": "\n",
            "imgProps": {
              "className": "sl-bg",
              "src": "/assets/img/cs-de-realtime.webp",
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
            "spanProps2": {
              "className": "sl-met"
            },
            "label2": "Hours to seconds",
            "h3Props": {
              "className": "sl-t"
            },
            "cardTitle": "Planning Cycle Time",
            "pProps": {},
            "description": "Built a multi-agent AI system on Databricks for natural language queries, real-time data access and automated reasoning.",
            "divSpace5": "\n",
            "spanProps3": {
              "className": "sl-tag"
            },
            "label3": "Data Engineering · Lakehouse migration",
            "aProps": {
              "className": "link",
              "href": "/use-cases"
            },
            "linkLabel": "Read the use case"
          }
        }
      ],
      "divProps6": {
        "className": "wrap sl-ctrl"
      },
      "buttonProps": {
        "type": "button",
        "className": "sl-arrow prev",
        "aria-label": "Previous outcome"
      },
      "svgProps": {
        "viewBox": "0 0 16 16",
        "aria-hidden": "true"
      },
      "pathProps": {
        "d": "M10 3L5 8l5 5",
        "fill": "none",
        "stroke": "currentColor",
        "strokeWidth": "1.6"
      },
      "buttonProps2": {
        "type": "button",
        "className": "sl-arrow next",
        "aria-label": "Next outcome"
      },
      "svgProps2": {
        "viewBox": "0 0 16 16",
        "aria-hidden": "true"
      },
      "pathProps2": {
        "d": "M6 3l5 5-5 5",
        "fill": "none",
        "stroke": "currentColor",
        "strokeWidth": "1.6"
      },
      "divProps7": {
        "className": "sl-dots"
      },
      "buttonProps3": {
        "type": "button",
        "className": "sl-dot",
        "aria-label": "Show outcome 1",
        "aria-current": "true"
      },
      "buttonProps4": {
        "type": "button",
        "className": "sl-dot",
        "aria-label": "Show outcome 2"
      },
      "buttonProps5": {
        "type": "button",
        "className": "sl-dot",
        "aria-label": "Show outcome 3"
      },
      "spanProps": {
        "className": "sl-count",
        "aria-hidden": "true"
      },
      "bProps": {},
      "label": "1",
      "label2": " / 3"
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
      "description": "A partner focused on practical data engineering, from strategy through production, with outcomes that scale with your business.",
      "divProps4": {
        "className": "quad"
      },
      "featureCardItems": [
        {
          "key": "FeatureCard-1009b385",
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
              "d": "M4 21V5l8-3v19 M12 8h8v13 M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2 M2 21h20"
            },
            "h3Props": {},
            "cardTitle": "Enterprise Experience",
            "pProps": {},
            "description": "Proven delivery across complex environments with governance, security, and reliability built into every layer."
          }
        },
        {
          "key": "FeatureCard-67506f07",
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
              "d": iconPaths.cloud
            },
            "h3Props": {},
            "cardTitle": "Cloud-Native Expertise",
            "pProps": {},
            "description": "Deep experience with modern cloud data platforms, orchestration tools, and cost-optimized infrastructure design."
          }
        },
        {
          "key": "FeatureCard-50ac6857",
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
            "description": "From assessment and architecture to implementation and optimization — one team accountable for the full data lifecycle."
          }
        },
        {
          "key": "FeatureCard-46350940",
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
            "description": "Clear success metrics tied to reporting speed, data quality, operational efficiency, and total cost of ownership."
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
      "heading": "Let's Talk About Your Data Priorities",
      "pProps": {
        "className": "lead"
      },
      "description": "We will review your current environment and identify opportunities to improve data quality, governance and AI readiness.",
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
