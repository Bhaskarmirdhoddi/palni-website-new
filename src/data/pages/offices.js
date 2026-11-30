import { contactTeams } from './contactTeams'
import { chromeByPage } from './navigation'

export default {
  layout: 'PageLayout',
  content: {
    ...chromeByPage.offices,
    divProps: { className: 'page-root' },
    aProps: { className: 'skip', href: '#main' },
    linkLabel: 'Skip to content',
    divProps2: { className: 'bg', 'aria-hidden': true },
    spanProps: { className: 'glow' },
    mainProps: { id: 'main' },
  },
  sections: [
    {
      "type": "LocationsSection",
      "key": "locations",
      "content": {
        "sectionProps": {
          "data-tone": "night",
          "className": "sec",
          "id": "locations",
          "aria-labelledby": "h-locations"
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
        "headingTag": "h1",
        "headingProps": {
          "id": "h-locations",
          "className": "h2"
        },
        "heading": "Our Offices",
        "pProps": {
          "className": "lead"
        },
        "description": "Eight offices across the United States and India.",
        "divProps4": {
          "className": "offices"
        },
        "divProps5": {
          "className": "office-group"
        },
        "h3Props": {},
        "svgProps": {
          "className": "ic",
          "viewBox": "0 0 24 24",
          "aria-hidden": "true",
          "focusable": "false"
        },
        "pathProps": {
          "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18"
        },
        "cardTitle": "United States ",
        "spanProps": {
          "className": "muted",
          "style": {
            "font": "500 var(--fs-small) var(--text)"
          }
        },
        "label": "2 offices",
        "spanProps2": {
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
        "timeProps": {
          "data-tz": "America/Chicago"
        },
        "text": "--:--",
        "label2": " CT",
        "divProps6": {
          "className": "office-list"
        },
        "officeCardItems": [
          {
            "key": "OfficeCard-2ef65ebd",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Schaumburg, Illinois",
              "smallProps": {},
              "text": "USA, Illinois",
              "addressProps": {},
              "text2": "109 S. Roselle Road, Suite 201, Schaumburg, IL 60193",
              "aProps": {
                "className": "dir",
                "href": "https://www.google.com/maps/search/?api=1&query=109+S.+Roselle+Road,+Suite+201,+Schaumburg,+IL+60193",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          },
          {
            "key": "OfficeCard-350f62d6",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "McKinney, Texas",
              "smallProps": {},
              "text": "USA, Dallas",
              "addressProps": {},
              "text2": "8751 Collin McKinney Parkway, Suite 801, McKinney, TX 75070",
              "aProps": {
                "className": "dir",
                "href": "https://www.google.com/maps/search/?api=1&query=8751+Collin+McKinney+Parkway,+Suite+801,+McKinney,+TX+75070",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          }
        ],
        "divProps7": {
          "className": "office-group"
        },
        "h3Props2": {},
        "svgProps3": {
          "className": "ic",
          "viewBox": "0 0 24 24",
          "aria-hidden": "true",
          "focusable": "false"
        },
        "pathProps3": {
          "d": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18"
        },
        "cardTitle2": "India ",
        "spanProps3": {
          "className": "muted",
          "style": {
            "font": "500 var(--fs-small) var(--text)"
          }
        },
        "label3": "6 offices",
        "spanProps4": {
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
        "timeProps2": {
          "data-tz": "Asia/Kolkata"
        },
        "text2": "--:--",
        "label4": " IST",
        "divProps8": {
          "className": "office-list"
        },
        "officeCardItems2": [
          {
            "key": "OfficeCard-e2a2639c",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Hyderabad",
              "smallProps": {},
              "text": "iLabs Centre, Madhapur",
              "addressProps": {},
              "text2": "6th Floor, 6D Block C&D, iLabs Centre, Madhapur, Hyderabad, Telangana 500081",
              "aProps": {
                "className": "dir",
                "href": "https://maps.app.goo.gl/TejkXUH1U3C3GCgr8",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          },
          {
            "key": "OfficeCard-846c8991",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Hyderabad",
              "smallProps": {},
              "text": "Meenakshi Tech Park, Gachibowli",
              "addressProps": {},
              "text2": "5th Floor, Block B & C, Meenakshi Tech Park, Phase 2, Gachibowli, Serilingampally, Hyderabad, Telangana 500032",
              "aProps": {
                "className": "dir",
                "href": "https://maps.app.goo.gl/kzRBaJFXXJqTkqFf6",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          },
          {
            "key": "OfficeCard-1ee29071",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Hyderabad",
              "smallProps": {},
              "text": "Techno Pearl, Hitech City",
              "addressProps": {},
              "text2": "6/2 & 6/3, 2nd Floor, Techno Pearl, HUDA Techno Enclave, Hitech City, Hyderabad, Telangana 500081",
              "aProps": {
                "className": "dir",
                "href": "https://www.google.com/maps/search/?api=1&query=6/2+and+6/3,+2nd+Floor,+Techno+Pearl,+HUDA+Techno+Enclave,+Hitech+City,+Hyderabad,+Telangana+500081",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          },
          {
            "key": "OfficeCard-88a3a607",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Hyderabad",
              "smallProps": {},
              "text": "Cyber Gateway, Hitech City",
              "addressProps": {},
              "text2": "6th Floor, A Block, Wing 2, Cyber Gateway, Hitech City, Madhapur, Hyderabad, Telangana 500081",
              "aProps": {
                "className": "dir",
                "href": "https://www.google.com/maps/search/?api=1&query=6th+Floor,+A+Block,+Wing+2,+Cyber+Gateway,+Hitech+City,+Madhapur,+Hyderabad,+Telangana+500081",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          },
          {
            "key": "OfficeCard-f0d893d5",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Vijayawada",
              "smallProps": {},
              "text": "Medha I Tower, Gannavaram",
              "addressProps": {},
              "text2": "1st Floor, Module No 7, Medha I Tower, Ace Urban Hitech City Limited, Kesarapalli Village, Gannavaram 521102",
              "aProps": {
                "className": "dir",
                "href": "https://www.google.com/maps/search/?api=1&query=1st+Floor,+Module+No+7,+Medha+I+Tower,+Ace+Urban+Hitech+City+Limited,+Kesarapalli+Village,+Gannavaram+521102",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          },
          {
            "key": "OfficeCard-f55e5a25",
            "space": "",
            "content": {
              "articleProps": {
                "className": "office"
              },
              "divProps": {
                "className": "city"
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
                "d": "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"
              },
              "divProps2": {},
              "bProps": {},
              "label": "Bengaluru",
              "smallProps": {},
              "text": "Flex Co-works, JP Nagar",
              "addressProps": {},
              "text2": "Flex Co-works, 2nd Floor, No. 71, Vishnu Estates, 15th Cross, JP Nagar 3rd Phase, Bengaluru, Karnataka 560078",
              "aProps": {
                "className": "dir",
                "href": "https://www.google.com/maps/search/?api=1&query=Flex+Co-works,+2nd+Floor,+No.+71,+Vishnu+Estates,+15th+Cross,+JP+Nagar+3rd+Phase,+Bengaluru,+Karnataka+560078",
                "target": "_blank",
                "rel": "noopener"
              },
              "svgProps2": {
                "className": "ic",
                "viewBox": "0 0 24 24",
                "aria-hidden": "true",
                "focusable": "false"
              },
              "pathProps2": {
                "d": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"
              },
              "linkLabel": "Get directions"
            }
          }
        ]
      }
    },
    {
      type: 'ContactTeamSection',
      key: 'contact-teams',
      content: {
        heading: 'Talk to the Right Team',
        description: 'For direct assistance, call Palni or email the team that can help.',
        phone: { href: 'tel:+12145010690', label: '214 501 0690' },
        teams: contactTeams,
      },
    },
  ],
}
