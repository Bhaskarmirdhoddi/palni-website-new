import { iconPaths } from '../iconPaths'

import { chromeByPage } from './navigation'

// Local content preserved verbatim. Reorder sections here; templates contain no page copy.
export default {
  layout: "PageLayout",
  content: { ...chromeByPage["careers"], ...{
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
    "type": "HeroSubSectionVariant3",
    "key": "careers-HeroSubSectionVariant3-1",
    "content": {
      "sectionProps": {
        "data-tone": "brand",
        "className": "hero sub",
        "aria-labelledby": "h1"
      },
      "canvasProps": {
        "className": "field",
        "data-field": "confluence",
        "data-colors": "sf,sn,db",
        "data-density": ".8",
        "data-interactive": "true",
        "aria-hidden": "true"
      },
      "sectionSpace2": "\n",
      "divProps": {
        "className": "wrap"
      },
      "breadcrumbsVariant2": {
        "navProps": {
          "className": "crumbs",
          "aria-label": "Breadcrumb"
        },
        // "aProps": {
        //   "href": "/"
        // },
        "linkLabel": "Home",
        // "spanProps": {
        //   "aria-hidden": "true"
        // },
        "label": "/",
        "spanProps2": {
          "aria-current": "page"
        },
        "label2": "Careers"
      },
      // "aProps": {
      //   "className": "open-count",
      //   "href": "#openroles"
      // },
      // "bProps": {},
      // "label": "7",
      // "linkLabel": " open roles",
      // "h1Props": {
      //   "id": "h1",
      //   "className": "home"
      // },
      "spanProps": {
        "className": "w"
      },
      "spanProps2": {
        "style": {
          "--i": "0"
        }
      },
      "label2": "We",
      "h1Space2": " ",
      "spanProps3": {
        "className": "w"
      },
      "spanProps4": {
        "style": {
          "--i": "1"
        }
      },
      "label3": "aim",
      "h1Space3": " ",
      "spanProps5": {
        "className": "w"
      },
      "spanProps6": {
        "style": {
          "--i": "2"
        }
      },
      "label4": "high.",
      "brProps": {},
      "spanProps7": {
        "className": "tw"
      },
      "label5": "So will you.",
      "spanProps8": {
        "className": "caret",
        "aria-hidden": "true"
      },
      "pProps": {
        "className": "lead"
      },
      "description": "Grow Beyond Your Role. Learn Continuously. Lead with Confidence",
      "divProps2": {
        "className": "btns"
      },
      "aProps2": {
        "className": "btn btn-primary",
        "href": "#openroles"
      },
      "linkLabel2": "Build with passion",
      "aProps3": {
        "className": "btn btn-ghost",
        "href": "#life"
      },
      "linkLabel3": "Innovate with Intent"
    }
  },
  {
    "type": "text",
    "key": "space-2",
    "content": "\n\n"
  },
  // {
  //   "type": "ValuesSection",
  //   "key": "values",
  //   "content": {
  //     "sectionProps": {
  //       "data-tone": "sf",
  //       "className": "sec tight",
  //       "id": "values",
  //       "aria-label": "What We Stand For"
  //     },
  //     "divProps": {
  //       "className": "marquee"
  //     },
  //     "divProps2": {
  //       "className": "track",
  //       "aria-hidden": "true"
  //     },
  //     "spanProps": {},
  //     "label": "Aim high",
  //     "spanProps2": {},
  //     "label2": "Own it",
  //     "spanProps3": {},
  //     "label3": "Build with care",
  //     "spanProps4": {},
  //     "label4": "Stay curious",
  //     "spanProps5": {},
  //     "label5": "Ship real things",
  //     "spanProps6": {},
  //     "label6": "Grow together",
  //     "spanProps7": {},
  //     "label7": "Aim high",
  //     "spanProps8": {},
  //     "label8": "Own it",
  //     "spanProps9": {},
  //     "label9": "Build with care",
  //     "spanProps10": {},
  //     "label10": "Stay curious",
  //     "spanProps11": {},
  //     "label11": "Ship real things",
  //     "spanProps12": {},
  //     "label12": "Grow together",
  //     "pProps": {
  //       "className": "sr",
  //       "style": {
  //         "position": "absolute",
  //         "left": "-9999px"
  //       }
  //     },
  //     "description": "Aim high, Own it, Build with care, Stay curious, Ship real things, Grow together"
  //   }
  // },
  {
    "type": "text",
    "key": "space-4",
    "content": "\n"
  },
  {
    "type": "WhySection",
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
      "heading": "What Drives Us",
      "pProps": {
        "className": "lead"
      },
      "description": "Real challenges. Greater ownership. Stronger collaboration. We create the space for curious minds to learn, innovate and make an impact — together.",
      "divProps4": {
        "className": "quad"
      },
      "featureCardItems": [
        {
          "key": "FeatureCard-d7ee492f",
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
              "d": iconPaths.mountain
            },
            "h3Props": {},
            "cardTitle": "Ambition",
            "pProps": {},
            "description": "We set ambitious goals and give people the support to reach them, not just the pressure."
          }
        },
        {
          "key": "FeatureCard-1c01f561",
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
              "d": iconPaths.checklist
            },
            "h3Props": {},
            "cardTitle": "Ownership",
            "pProps": {},
            "description": "Small teams own problems end to end. Fewer handoffs, clearer decisions, faster answers."
          }
        },
        {
          "key": "FeatureCard-dbe96d39",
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
              "d": iconPaths.book
            },
            "h3Props": {},
            "cardTitle": "Curiosity",
            "pProps": {},
            "description": "We share what we know, ask when we don't, and treat feedback as a gift."
          }
        },
        {
          "key": "FeatureCard-81a76c9c",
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
              "d": iconPaths.rocket
            },
            "h3Props": {},
            "cardTitle": "Impact",
            "pProps": {},
            "description": "What we build goes to real users. We measure ourselves by what works, not what we planned."
          }
        }
      ]
    }
  },
  {
    "type": "text",
    "key": "space-6",
    "content": "\n"
  },
  {
    "type": "NumbersSection",
    "key": "numbers",
    "content": {
      "sectionProps": {
        "data-tone": "sn",
        "className": "sec",
        "id": "numbers",
        "aria-labelledby": "h-numbers"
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
        "id": "h-numbers"
      },
      "heading": "Palni in Numbers",
      "divProps4": {
        "className": "metrics",
        "style": {
          "--n": "4"
        }
      },
      "divProps5": {
        "className": "metric"
      },
      "divProps6": {
        "className": "num"
      },
      "spanProps": {
        "className": "v ph-v"
      },
      "label": "[00]",
      "pProps": {},
      "description": "Years building for our clients",
      "divProps7": {
        "className": "metric"
      },
      "divProps8": {
        "className": "num",
        "data-to": "500"
      },
      "spanProps2": {
        "className": "v"
      },
      "label2": "500",
      "supProps": {},
      "text": "+",
      "pProps2": {},
      "description2": "People on the Palni team",
      "divProps9": {
        "className": "metric"
      },
      "divProps10": {
        "className": "num"
      },
      "spanProps3": {
        "className": "v ph-v"
      },
      "label3": "[00]",
      "pProps3": {},
      "description3": "Clients across industries",
      "divProps11": {
        "className": "metric"
      },
      "divProps12": {
        "className": "num"
      },
      "spanProps4": {
        "className": "v ph-v"
      },
      "label4": "[00]",
      "pProps4": {},
      "description4": "Products and platforms shipped"
    }
  },
  {
    "type": "text",
    "key": "space-8",
    "content": "\n"
  },
  // {
  //   "type": "TeamSection",
  //   "key": "team",
  //   "content": {
  //     "sectionProps": {
  //       "data-tone": "brand",
  //       "className": "sec",
  //       "id": "team",
  //       "aria-labelledby": "h-team"
  //     },
  //     "divProps": {
  //       "className": "wrap"
  //     },
  //     "divProps2": {
  //       "className": "photo has-img"
  //     },
  //     "imgProps": {
  //       "className": "ph-img",
  //       "src": "/assets/img/palni-culture.webp",
  //       "alt": "Palni teams at the annual festive day, Sankranti and team events",
  //       "width": "1440",
  //       "height": "600",
  //       "loading": "lazy",
  //       "decoding": "async"
  //     },
  //     "divProps3": {
  //       "className": "ph-scrim"
  //     },
  //     "divSpace5": "\n",
  //     "divProps4": {
  //       "className": "ph-body"
  //     },
  //     "h2Props": {
  //       "id": "h-team"
  //     },
  //     "heading": "Aim High. Together.",
  //     "divProps5": {
  //       "className": "btns"
  //     },
  //     "aProps": {
  //       "className": "btn btn-primary",
  //       "href": "/about#leadership"
  //     },
  //     "linkLabel": "Meet the Team"
  //   }
  // },
  {
    "type": "text",
    "key": "space-10",
    "content": "\n"
  },
  // {
  //   "type": "TracksSection",
  //   "key": "tracks",
  //   "content": {
  //     "sectionProps": {
  //       "data-tone": "db",
  //       "className": "sec",
  //       "id": "tracks",
  //       "aria-labelledby": "h-tracks"
  //     },
  //     "divProps": {
  //       "className": "wrap"
  //     },
  //     "divProps2": {
  //       "className": "sec-head"
  //     },
  //     "divProps3": {
  //       "className": "t"
  //     },
  //     "h2Props": {
  //       "id": "h-tracks"
  //     },
  //     "heading": "Create Your Career",
  //     "pProps": {
  //       "className": "lead"
  //     },
  //     "description": "Five tracks. Pick the work you want to grow in.",
  //     "divProps4": {
  //       "className": "tracks"
  //     },
  //     "aProps": {
  //       "className": "track-card",
  //       "href": "#openroles",
  //       "data-track": "Engineering"
  //     },
  //     "spanProps": {
  //       "className": "pill"
  //     },
  //     "label": "3 open",
  //     "spanProps2": {
  //       "className": "icb"
  //     },
  //     "svgProps": {
  //       "className": "ic",
  //       "viewBox": "0 0 24 24",
  //       "aria-hidden": "true",
  //       "focusable": "false"
  //     },
  //     "pathProps": {
  //       "d": "M8 6l-6 6 6 6 M16 6l6 6-6 6 M13.5 4l-3 16"
  //     },
  //     "spanProps3": {
  //       "className": "grow"
  //     },
  //     "label2": "Grow your",
  //     "h3Props": {
  //       "className": "h4d"
  //     },
  //     "cardTitle": "Engineering career",
  //     "pProps2": {},
  //     "description2": "Build and scale the platforms and products our clients rely on every day.",
  //     "spanProps4": {
  //       "className": "link more"
  //     },
  //     "label3": "Find your role",
  //     "aProps2": {
  //       "className": "track-card",
  //       "href": "#openroles",
  //       "data-track": "AI & Automation"
  //     },
  //     "spanProps5": {
  //       "className": "pill"
  //     },
  //     "label4": "1 open",
  //     "spanProps6": {
  //       "className": "icb"
  //     },
  //     "svgProps2": {
  //       "className": "ic",
  //       "viewBox": "0 0 24 24",
  //       "aria-hidden": "true",
  //       "focusable": "false"
  //     },
  //     "pathProps2": {
  //       "d": "M5 9h14v10H5z M12 5v4 M12 3.6a1.4 1.4 0 1 0 0 .01 M9 13.5v1 M15 13.5v1 M9.5 17h5 M2.5 12.5v3 M21.5 12.5v3"
  //     },
  //     "spanProps7": {
  //       "className": "grow"
  //     },
  //     "label5": "Grow your",
  //     "h3Props2": {
  //       "className": "h4d"
  //     },
  //     "cardTitle2": "AI & Automation career",
  //     "pProps3": {},
  //     "description3": "Design bots and intelligent workflows, like our SmartBots suite, that take real work off people's plates.",
  //     "spanProps8": {
  //       "className": "link more"
  //     },
  //     "label6": "Find your role",
  //     "aProps3": {
  //       "className": "track-card",
  //       "href": "#openroles",
  //       "data-track": "Design"
  //     },
  //     "spanProps9": {
  //       "className": "pill"
  //     },
  //     "label7": "1 open",
  //     "spanProps10": {
  //       "className": "icb"
  //     },
  //     "svgProps3": {
  //       "className": "ic",
  //       "viewBox": "0 0 24 24",
  //       "aria-hidden": "true",
  //       "focusable": "false"
  //     },
  //     "pathProps3": {
  //       "d": "M12 19l7-7 3 3-7 7z M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z M2 2l7.6 7.6 M11 13a2 2 0 1 0 0-.01"
  //     },
  //     "spanProps11": {
  //       "className": "grow"
  //     },
  //     "label8": "Grow your",
  //     "h3Props3": {
  //       "className": "h4d"
  //     },
  //     "cardTitle3": "Design career",
  //     "pProps4": {},
  //     "description4": "Shape how people experience what we build, from first sketch to shipped screen.",
  //     "spanProps12": {
  //       "className": "link more"
  //     },
  //     "label9": "Find your role",
  //     "aProps4": {
  //       "className": "track-card",
  //       "href": "#openroles",
  //       "data-track": "People"
  //     },
  //     "spanProps13": {
  //       "className": "pill"
  //     },
  //     "label10": "1 open",
  //     "spanProps14": {
  //       "className": "icb"
  //     },
  //     "svgProps4": {
  //       "className": "ic",
  //       "viewBox": "0 0 24 24",
  //       "aria-hidden": "true",
  //       "focusable": "false"
  //     },
  //     "pathProps4": {
  //       "d": "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.6a3.5 3.5 0 0 1 0 6.8 M18 14.2a6 6 0 0 1 3.5 5.8"
  //     },
  //     "spanProps15": {
  //       "className": "grow"
  //     },
  //     "label11": "Grow your",
  //     "h3Props4": {
  //       "className": "h4d"
  //     },
  //     "cardTitle4": "People career",
  //     "pProps5": {},
  //     "description5": "Find, grow and look after the people who make Palni what it is.",
  //     "spanProps16": {
  //       "className": "link more"
  //     },
  //     "label12": "Find your role",
      
  //   }
  // },
  {
    "type": "text",
    "key": "space-12",
    "content": "\n"
  },
  {
    "type": "OpenrolesSection",
    "key": "openroles",
    "content": {
      "sectionProps": {
        "data-tone": "night",
        "className": "sec",
        "id": "openroles",
        "aria-labelledby": "h-openroles"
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
        "id": "h-openroles"
      },
      "heading": "Find Your Seat. ",
      "pProps": {
        "className": "lead"
      },
      "description": "Search our openings or filter by country. Select a role to see the details."
    }
  },
  {
    "type": "text",
    "key": "space-13",
    "content": "\n"
  },
  {
    "type": "LifeSection",
    "key": "life",
    "content": {
      "sectionProps": {
        "data-tone": "brand",
        "className": "sec",
        "id": "life",
        "aria-labelledby": "h-life"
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
        "id": "h-life"
      },
      "heading": "Room to Grow, Support to Get There",
      "divProps4": {
        "className": "bento"
      },
      "divProps5": {
        "className": "big"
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
        "d": "M12 21v-9 M12 12C12 7 8 5 4 5c0 5 3 7 8 7z M12 14c0-4 3-6 8-6 0 4-3 6-8 6z"
      },
      "spanProps2": {
        "className": "k"
      },
      "label": "Growth",
      "h3Props": {
        "className": "h3d"
      },
      "cardTitle": "Your next step, mapped with you.",
      "pProps": {},
      "description": "A mentor from day one, regular growth conversations and a clear path to your next role.",
      "featureCardItems": [
        {
          "key": "FeatureCard-2c1ef5a9",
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
              "d": iconPaths.book
            },
            "h3Props": {
              "className": "h4d"
            },
            "cardTitle": "Learning budget",
            "pProps": {},
            "description": "Courses and certifications, up to [AMOUNT] a year."
          }
        },
        {
          "key": "FeatureCard-b83c2a82",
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
              "d": "M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z M3.5 7.3L12 12l8.5-4.7 M12 12v9.5"
            },
            "h3Props": {
              "className": "h4d"
            },
            "cardTitle": "Real products",
            "pProps": {},
            "description": "Work on platforms like SmartBots that real users rely on."
          }
        },
        {
          "key": "FeatureCard-8611b415",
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
              "d": iconPaths.heartPulse
            },
            "h3Props": {
              "className": "h4d"
            },
            "cardTitle": "Health cover",
            "pProps": {},
            "description": "[Insurance details for you and your family]"
          }
        },
        {
          "key": "FeatureCard-62a0d77f",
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
              "d": "M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-5h4v5"
            },
            "h3Props": {
              "className": "h4d"
            },
            "cardTitle": "Flexible work",
            "pProps": {},
            "description": "[Hybrid policy: office days and hours]"
          }
        }
      ],
      "divProps6": {
        "className": "wide"
      },
      "spanProps3": {
        "className": "icb"
      },
      "svgProps2": {
        "className": "ic",
        "viewBox": "0 0 24 24",
        "aria-hidden": "true",
        "focusable": "false"
      },
      "pathProps2": {
        "d": "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M8.5 14L7 22l5-3 5 3-1.5-8"
      },
      "spanProps4": {
        "className": "k"
      },
      "label2": "Recognition",
      "h3Props2": {
        "className": "h4d"
      },
      "cardTitle2": "Great work gets seen.",
      "pProps2": {},
      "description2": "[Awards, spot bonuses or recognition programme. Confirm with HR.]",
      "divProps7": {
        "className": "wide"
      },
      "spanProps5": {
        "className": "icb"
      },
      "svgProps3": {
        "className": "ic",
        "viewBox": "0 0 24 24",
        "aria-hidden": "true",
        "focusable": "false"
      },
      "pathProps3": {
        "d": "M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4"
      },
      "spanProps6": {
        "className": "k"
      },
      "label3": "Time off",
      "h3Props3": {
        "className": "h4d"
      },
      "cardTitle3": "Rest is part of the work.",
      "pProps3": {},
      "description3": "[N] days of paid leave plus public holidays."
    }
  },
  {
    "type": "text",
    "key": "space-16",
    "content": "\n"
  },
  {
    "type": "HireSection",
    "key": "hire",
    "content": {
      "sectionProps": {
        "data-tone": "sf",
        "className": "sec",
        "id": "hire",
        "aria-labelledby": "h-hire"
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
        "id": "h-hire"
      },
      "heading": "Five Steps. No Surprises.",
      "pProps": {
        "className": "lead"
      },
      "description": "Here is exactly what happens after you apply.",
      "olProps": {
        "className": "steps five"
      },
      "liProps": {
        "className": "step"
      },
      "spanProps": {
        "className": "n",
        "aria-hidden": "true"
      },
      "label": "1",
      "spanProps2": {
        "className": "time"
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
      "label2": "~5 min",
      "h3Props": {},
      "cardTitle": "Apply",
      "pProps2": {},
      "description2": "Pick a role and send your CV. No cover letter essays required.",
      "liProps2": {
        "className": "step"
      },
      "spanProps3": {
        "className": "n",
        "aria-hidden": "true"
      },
      "label3": "2",
      "spanProps4": {
        "className": "time"
      },
      "svgProps2": {
        "className": "ic",
        "viewBox": "0 0 24 24",
        "aria-hidden": "true",
        "focusable": "false"
      },
      "pathProps2": {
        "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
      },
      "label4": "~30 min",
      "h3Props2": {},
      "cardTitle2": "Talk with TA",
      "pProps3": {},
      "description3": "A friendly call with our talent team about you, the role and what you want next.",
      "liProps3": {
        "className": "step"
      },
      "spanProps5": {
        "className": "n",
        "aria-hidden": "true"
      },
      "label5": "3",
      "spanProps6": {
        "className": "time"
      },
      "svgProps3": {
        "className": "ic",
        "viewBox": "0 0 24 24",
        "aria-hidden": "true",
        "focusable": "false"
      },
      "pathProps3": {
        "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
      },
      "label6": "~60 min",
      "h3Props3": {},
      "cardTitle3": "Technical round",
      "pProps4": {},
      "description4": "A practical conversation or exercise based on real work, not trivia.",
      "liProps4": {
        "className": "step"
      },
      "spanProps7": {
        "className": "n",
        "aria-hidden": "true"
      },
      "label7": "4",
      "spanProps8": {
        "className": "time"
      },
      "svgProps4": {
        "className": "ic",
        "viewBox": "0 0 24 24",
        "aria-hidden": "true",
        "focusable": "false"
      },
      "pathProps4": {
        "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
      },
      "label8": "~45 min",
      "h3Props4": {},
      "cardTitle4": "Meet your manager",
      "pProps5": {},
      "description5": "Talk goals, team and ways of working with the person you would report to.",
      "liProps5": {
        "className": "step"
      },
      "spanProps9": {
        "className": "n",
        "aria-hidden": "true"
      },
      "label9": "5",
      "spanProps10": {
        "className": "time"
      },
      "svgProps5": {
        "className": "ic",
        "viewBox": "0 0 24 24",
        "aria-hidden": "true",
        "focusable": "false"
      },
      "pathProps5": {
        "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3.5 2"
      },
      "label10": "[Timeline]",
      "h3Props5": {},
      "cardTitle5": "Offer and welcome",
      "pProps6": {},
      "description6": "A clear decision, an offer, and an onboarding plan for your first weeks."
    }
  },
  {
    "type": "text",
    "key": "space-18",
    "content": "\n"
  },
  {
    "type": "DiscoveryCTAVariant2",
    "key": "final",
    "content": {
      "sectionProps": {
        "data-tone": "brand",
        "className": "cta",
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
      "heading": "Don't See Your Role? Aim High.",
      "pProps": {
        "className": "lead"
      },
      "description": "Send us your CV and a few lines on what you'd love to build at Palni. Our talent team reads every note.",
      "divSpace7": "\n",
      "aProps": {
        "className": "btn btn-primary",
        "href": "mailto:jobs@palni.com"
      },
      "linkLabel": "Email Your CV",
      "divSpace10": "\n",
      "divProps5": {
        "style": {
          "display": "grid",
          "gap": "var(--s3)"
        }
      },
      "divProps6": {
        "className": "fraud"
      },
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
        "d": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4"
      },
      "divProps7": {},
      "bProps": {},
      "label": "Recruitment fraud notice",
      "spanProps2": {},
      "label2": "Palni never asks candidates for money at any stage of hiring. Offers come only from a palni.com email address. If someone asks you to pay, report it to jobs@palni.com.",
      "divProps8": {
        "className": "fraud"
      },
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
        "d": "M3 5h18v14H3z M3.5 6l8.5 7 8.5-7"
      },
      "divProps9": {},
      "bProps2": {},
      "label3": "Prefer email?",
      "spanProps4": {},
      "label4": "Write to jobs@palni.com with the role you are interested in.",
      "divSpace27": "\n",
      "contactDetails": {
        "divProps": {
          "className": "cta-contact"
        },
        "aProps": {
          "href": "mailto:jobs@palni.com"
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
        "linkLabel": "jobs@palni.com",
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
