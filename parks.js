/* Single source of truth for park figures.
   Every number shown on an overview slide, the selector cards, the comparison table and the
   map tooltips is read from here: change it once and all of them follow.

   facts            named figures: { value, unit?, label }
   overviewMetrics  the four tiles on the overview slide (fact keys)
   comparisonMetrics the three middle columns of the comparison table
   mapTooltip       rows of the hover card on the portfolio map
   cardMetric       the figure on the selector card
   A reference is a fact key, or [key, 'Other label'] to show the same figure under another label.
   English text is the key for the Vietnamese translation in i18n.js: when you change a sentence
   here, update or add its entry there. Masterplan slides are hand-built in index.html. */
const SOIP_PARKS = [
  {
    "id": "phuoc-binh",
    "name": "Phuoc Binh",
    "province": "Dong Nai",
    "location": "Dong Nai · Vietnam",
    "source": "Source · Brochure KCN Phuoc Binh",
    "statement": [
      "Strategic gateway",
      "for growth."
    ],
    "slideClass": "slide-phuoc-overview",
    "facts": {
      "totalArea": {
        "value": "190",
        "unit": "ha",
        "label": "Total area"
      },
      "leasableArea": {
        "value": "140",
        "unit": "ha",
        "label": "Leasable area"
      },
      "landUseTerm": {
        "value": "2076",
        "label": "Land use term"
      },
      "expectedHandover": {
        "value": "Q2 2027",
        "label": "Expected handover"
      }
    },
    "overviewMetrics": [
      "totalArea",
      "leasableArea",
      "landUseTerm",
      "expectedHandover"
    ],
    "comparisonMetrics": [
      "totalArea",
      "leasableArea",
      "landUseTerm"
    ],
    "mapTooltip": [
      "totalArea",
      "leasableArea",
      "expectedHandover"
    ],
    "cardMetric": "totalArea",
    "pricing": {
      "landFee": {
        "value": "160",
        "unit": "USD/m²",
        "note": "One-time"
      },
      "landRent": {
        "text": "Per State-regulated rate"
      },
      "managementFee": {
        "text": "1.0 USD/m²/year"
      }
    },
    "rationale": [
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M20.4 12.4 12.4 20.4a1.7 1.7 0 0 1-2.4 0l-6.4-6.4a1.7 1.7 0 0 1-.5-1.2V4.9c0-.9.7-1.6 1.6-1.6h7.9c.5 0 .9.2 1.2.5l6.6 6.6a1.7 1.7 0 0 1 0 2Z\"></path><circle cx=\"8.1\" cy=\"8.1\" r=\"1.4\"></circle></svg>",
        "title": "Competitive rental price",
        "text": "Lease rates positioned competitively within the Dong Nai corridor."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"m3 13 7-3 3-7 2 1-1 7 6-1 1 2-7 3-3 7-2-1 1-6-6 1Z\"></path></svg>",
        "title": "Direct airport connection",
        "text": "Strategic road access toward Long Thanh."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3v14M8 7h8M5 12h14M4 17c2 3 5 4 8 4s6-1 8-4M7 17l-2-5M17 17l2-5\"></path></svg>",
        "title": "Deep-water port access",
        "text": "Connected to Phuoc An and Cai Mep–Thi Vai."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3.4 3 8l9 4.6L21 8l-9-4.6Z\"></path><path d=\"M3 12.6 12 17.2l9-4.6M3 16.8 12 21.4l9-4.6\"></path></svg>",
        "title": "Favorable ground conditions",
        "text": "Potential to optimize foundations and lead time."
      }
    ],
    "images": [
      {
        "className": "phuoc-entrance-image",
        "src": "assets/phuoc-binh-entrance.webp",
        "alt": "Architectural visualization of the Phuoc Binh Industrial Park main entrance",
        "caption": "Main entrance",
        "credit": "Architectural visualization"
      },
      {
        "className": "phuoc-aerial-image",
        "src": "assets/phuoc-binh-aerial.webp",
        "alt": "Aerial view of the Phuoc Binh Industrial Park site and internal road",
        "caption": "Current site",
        "credit": "Aerial view"
      }
    ],
    "card": {
      "thumb": "assets/selector-phuoc-binh.webp",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 21V10l6 3V9l6 4V5h6v16H3Z\"/><path d=\"M7 17h.01M11 17h.01M15 17h2\"/></svg>"
    },
    "map": {
      "bbox": [879.17, 650.98, 905.75, 665.51],
      "focusPoint": [892.46, 658.25],
      "viewBox": [655, 418, 474, 480],
      "maximumWidth": 880,
      "connections": [
        {
          "match": "Long Thanh International Airport",
          "label": "Long Thanh International Airport",
          "distance": "20 km"
        },
        {
          "match": "Tan Son Nhat International Airport",
          "label": "Tan Son Nhat International Airport",
          "distance": "58 km"
        },
        {
          "match": "Phuoc An Port",
          "label": "Phuoc An Port",
          "distance": "15 km"
        },
        {
          "match": "Tan Cang - Cai Mep Port",
          "label": "Cai Mep–Thi Vai Port",
          "distance": "26 km"
        },
        {
          "match": "Cat Lai Port",
          "label": "Cat Lai Port",
          "distance": "44 km"
        }
      ]
    }
  },
  {
    "id": "giang-dien",
    "name": "Giang Dien",
    "province": "Dong Nai",
    "location": "Dong Nai · Vietnam",
    "source": "Source · Giang Dien brochure",
    "statement": [
      "Established scale.",
      "Future-ready access."
    ],
    "slideClass": "slide-giang-overview",
    "facts": {
      "totalArea": {
        "value": "529.2",
        "unit": "ha",
        "label": "Total area"
      },
      "leasableArea": {
        "value": "332.8",
        "unit": "ha",
        "label": "Leasable area"
      },
      "tenants": {
        "value": "63",
        "label": "Tenants"
      },
      "landUseTerm": {
        "value": "2058",
        "label": "Land use term"
      }
    },
    "overviewMetrics": [
      "totalArea",
      "leasableArea",
      "tenants",
      "landUseTerm"
    ],
    "comparisonMetrics": [
      "totalArea",
      "leasableArea",
      "landUseTerm"
    ],
    "mapTooltip": [
      "totalArea",
      "leasableArea",
      "tenants"
    ],
    "cardMetric": "totalArea",
    "pricing": {
      "landFee": {
        "value": "190",
        "unit": "USD/m²",
        "note": "One-time"
      },
      "landRent": {
        "text": "~1.4 USD/m²/year"
      },
      "managementFee": {
        "text": "~1.0 USD/m²/year"
      }
    },
    "rationale": [
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z\"></path><path d=\"m9 12 2 2 4-4\"></path></svg>",
        "title": "Complete infrastructure",
        "text": "A functioning destination with 63 operating tenants."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"m3 13 7-3 3-7 2 1-1 7 6-1 1 2-7 3-3 7-2-1 1-6-6 1Z\"></path></svg>",
        "title": "Airport-oriented access",
        "text": "Approximately 22 km from Long Thanh International Airport."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M9 4h6a1 1 0 0 1 1 1v1h1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h1V5a1 1 0 0 1 1-1Z\"></path><path d=\"M9 4h6v2H9z\"></path><path d=\"m9.5 13 2 2 3.5-3.5\"></path></svg>",
        "title": "Legal clearance, ready to hand over",
        "text": "More than 332 ha of leasable industrial land."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"></rect><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"></rect></svg>",
        "title": "Flexible plot portfolio",
        "text": "Known offers range from 2.28 ha to 26.17 ha."
      }
    ],
    "images": [
      {
        "className": "giang-road-image",
        "src": "assets/giang-dien-aerial-road.webp",
        "alt": "Aerial view of the internal boulevard at Giang Dien Industrial Park",
        "caption": "Internal boulevard",
        "credit": "Operational landscape"
      },
      {
        "className": "giang-factory-image",
        "src": "assets/giang-dien-aerial-factory.webp",
        "alt": "Aerial view of an operating manufacturing campus at Giang Dien Industrial Park",
        "caption": "Manufacturing campus",
        "credit": "Established ecosystem"
      }
    ],
    "card": {
      "thumb": "assets/selector-giang-dien.webp",
      "icon": "<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>"
    },
    "map": {
      "bbox": [704.84, 424.18, 744.13, 452.44],
      "focusPoint": [724.48, 438.31],
      "viewBox": [399.48, 109.2, 650, 658.22],
      "maximumWidth": 880,
      "connections": [
        {
          "match": "Long Thanh International Airport",
          "label": "Long Thanh International Airport",
          "distance": "~22 km"
        },
        {
          "match": "Tan Son Nhat International Airport",
          "label": "Tan Son Nhat International Airport",
          "distance": "49 km"
        },
        {
          "match": "Cat Lai Port",
          "label": "Cat Lai Port",
          "distance": "43 km"
        }
      ]
    }
  },
  {
    "id": "hiep-phuoc",
    "name": "Hiep Phuoc",
    "province": "Ho Chi Minh City",
    "location": "Ho Chi Minh City · Vietnam",
    "source": "Source · HIPC General Information 2026",
    "statement": [
      "Port-linked scale.",
      "Eco-industrial ambition."
    ],
    "slideClass": "slide-hiep-overview",
    "facts": {
      "totalArea": {
        "value": "1,686",
        "unit": "ha",
        "label": "Total area"
      },
      "businessLand": {
        "value": "388.2",
        "unit": "ha",
        "label": "Business land"
      },
      "onSitePorts": {
        "value": "03",
        "label": "On-site ports"
      },
      "landUseTerm": {
        "value": "2058",
        "label": "Land use term"
      },
      "phase2Area": {
        "value": "596.9 ha",
        "label": "Phase 2 area"
      }
    },
    "overviewMetrics": [
      "totalArea",
      "businessLand",
      "onSitePorts",
      "landUseTerm"
    ],
    "comparisonMetrics": [
      "totalArea",
      "businessLand",
      "landUseTerm"
    ],
    "mapTooltip": [
      [
        "totalArea",
        "Planned scale"
      ],
      "phase2Area",
      "businessLand"
    ],
    "cardMetric": [
      "totalArea",
      "Planned scale"
    ],
    "pricing": {
      "landFee": {
        "value": "250–255",
        "unit": "USD/m²",
        "note": "One-time"
      },
      "landRent": {
        "text": "Per State-regulated rate"
      },
      "managementFee": {
        "text": "VND 18,928/m²/year",
        "note": "Infrastructure maintenance"
      }
    },
    "rationale": [
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 21V10l6 3V9l6 4V5h6v16H3Z\"></path><path d=\"M7 17h.01M11 17h.01M15 17h2\"></path></svg>",
        "title": "Largest industrial park in HCMC",
        "text": "Phase 2 alone provides 596.9 ha of approved industrial scale."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3v14M8 7h8M5 12h14M4 17c2 3 5 4 8 4s6-1 8-4M7 17l-2-5M17 17l2-5\"></path></svg>",
        "title": "Three port berths inside the park",
        "text": "Direct access to Tan Cang Hiep Phuoc, SPCT and Saigon–Hiep Phuoc."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M8 3 4 21\"></path><path d=\"M16 3l4 18\"></path><path d=\"M12 8v3M12 15v3\"></path></svg>",
        "title": "Expressway-ready connection",
        "text": "Only 2 km from the Ben Luc–Long Thanh Expressway."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M4 20c8-1 14-7 15-16-9 1-15 7-16 16Z\"></path><path d=\"M4 20c3-4 7-8 11-11\"></path></svg>",
        "title": "Eco-industrial pioneer",
        "text": "The first HCMC industrial park in the national UNIDO-supported initiative."
      }
    ],
    "images": [
      {
        "className": "hiep-power-image",
        "src": "assets/hiep-phuoc-power-infrastructure.webp",
        "alt": "Aerial view of power infrastructure and operational land at Hiep Phuoc Industrial Park",
        "caption": "Power infrastructure",
        "credit": "On-site utilities"
      },
      {
        "className": "hiep-boulevard-image",
        "src": "assets/hiep-phuoc-internal-boulevard.webp",
        "alt": "Aerial view of the internal boulevard at Hiep Phuoc Industrial Park",
        "caption": "Internal boulevard",
        "credit": "Operational landscape"
      }
    ],
    "card": {
      "thumb": "assets/selector-hiep-phuoc.webp",
      "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"5\" r=\"2\"/><path d=\"M12 7v13M5 13H2l3 4a9 9 0 0 0 14 0l3-4h-3M8 10h8\"/></svg>"
    },
    "map": {
      "bbox": [371.16, 693.41, 423.82, 748.41],
      "focusPoint": [397.49, 720.91],
      "viewBox": [115, 475, 650, 420],
      "maximumWidth": 880,
      "connections": [
        {
          "match": "Tan Son Nhat International Airport",
          "label": "Tan Son Nhat International Airport",
          "distance": "25 km"
        },
        {
          "match": "Long Thanh International Airport",
          "label": "Long Thanh International Airport",
          "distance": "40 km"
        },
        {
          "match": "Cat Lai Port",
          "label": "Cat Lai Port",
          "distance": "24 km"
        },
        {
          "match": "Phuoc An Port",
          "label": "Phuoc An Port",
          "distance": "60 km"
        }
      ]
    }
  },
  {
    "id": "phuoc-an",
    "name": "Phuoc An",
    "province": "Dong Nai",
    "location": "Dong Nai · Vietnam",
    "source": "Source · Phuoc An brochure",
    "statement": [
      "Port-led scale.",
      "Connected for growth."
    ],
    "slideClass": "slide-phuoc-an-overview",
    "facts": {
      "totalArea": {
        "value": "550",
        "unit": "ha",
        "label": "Total area"
      },
      "phase1": {
        "value": "330",
        "unit": "ha",
        "label": "Phase 1"
      },
      "phase2": {
        "value": "220",
        "unit": "ha",
        "label": "Phase 2"
      },
      "nearestPort": {
        "value": "04",
        "unit": "km",
        "label": "Nearest port"
      },
      "phase1Phase2": {
        "value": "330 + 220",
        "unit": "ha",
        "label": "Phase 1 + Phase 2"
      },
      "projectPhasing": {
        "value": "02",
        "label": "Project phasing"
      }
    },
    "overviewMetrics": [
      "totalArea",
      "phase1",
      "phase2",
      "nearestPort"
    ],
    "comparisonMetrics": [
      "totalArea",
      "phase1Phase2",
      "projectPhasing"
    ],
    "mapTooltip": [
      "totalArea",
      "phase1Phase2"
    ],
    "cardMetric": "totalArea",
    "pricing": {
      "landFee": {
        "value": "200–220",
        "unit": "USD/m²",
        "note": "One-time"
      },
      "landRent": {
        "text": "VND 7,850/m²/year",
        "note": "2026 rate"
      },
      "managementFee": {
        "text": "1.0 USD/m²/year"
      }
    },
    "rationale": [
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 3v14M8 7h8M5 12h14M4 17c2 3 5 4 8 4s6-1 8-4M7 17l-2-5M17 17l2-5\"></path></svg>",
        "title": "Direct port access",
        "text": "Only 4 km from Phuoc An Port."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"5\" r=\"2\"></circle><path d=\"M12 7v13M5 13H2l3 4a9 9 0 0 0 14 0l3-4h-3M8 10h8\"></path></svg>",
        "title": "Deep-water gateway",
        "text": "15 km to the Cai Mep–Thi Vai port cluster."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"m3 13 7-3 3-7 2 1-1 7 6-1 1 2-7 3-3 7-2-1 1-6-6 1Z\"></path></svg>",
        "title": "Airport corridor",
        "text": "20 km from Long Thanh International Airport."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M8 3 4 21\"></path><path d=\"M16 3l4 18\"></path><path d=\"M12 8v3M12 15v3\"></path></svg>",
        "title": "Fast expressway connection",
        "text": "Convenient access to the Ben Luc–Long Thanh Expressway corridor."
      }
    ],
    "images": [
      {
        "className": "phuoc-an-vision-image",
        "src": "assets/phuoc-an-vision.webp",
        "alt": "Aerial visualization of the future Phuoc An Industrial Park",
        "caption": "Future vision",
        "credit": "Industrial masterplan visualization"
      },
      {
        "className": "phuoc-an-site-image",
        "src": "assets/phuoc-an-aerial.webp",
        "alt": "Current aerial view of Phuoc An Industrial Park infrastructure",
        "caption": "Current site",
        "credit": "April 2026 aerial"
      }
    ],
    "card": {
      "thumb": "assets/selector-phuoc-an.webp",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 15h18l-2 4H7l-4-4Z\"/><path d=\"M6 15V9h12v6M9 9V6h6v3\"/></svg>"
    },
    "map": {
      "bbox": [688.58, 675.65, 753.65, 699.4],
      "focusPoint": [721.12, 687.53],
      "viewBox": [500, 410, 520, 500],
      "maximumWidth": 900,
      "connections": [
        {
          "match": "Long Thanh International Airport",
          "label": "Long Thanh International Airport",
          "distance": "20 km"
        },
        {
          "match": "Phuoc An Port",
          "label": "Phuoc An Port",
          "distance": "4 km"
        },
        {
          "match": "Tan Cang - Cai Mep Port",
          "label": "Cai Mep–Thi Vai Port",
          "distance": "15 km"
        }
      ]
    }
  },
  {
    "id": "dat-do",
    "name": "Dat Do I",
    "province": "Ba Ria–Vung Tau",
    "location": "Ba Ria–Vung Tau · Vietnam",
    "source": "Source · Dat Do I brochure",
    "statement": [
      "Manufacturing scale.",
      "Gateway to Cai Mep."
    ],
    "slideClass": "slide-dat-do-overview",
    "facts": {
      "totalArea": {
        "value": "496.22",
        "unit": "ha",
        "label": "Total area"
      },
      "industrialLand": {
        "value": "377.22",
        "unit": "ha",
        "label": "Industrial land"
      },
      "landUseTerm": {
        "value": "08/2059",
        "label": "Land use term"
      },
      "toCaiMepPort": {
        "value": "30",
        "unit": "km",
        "label": "To Cai Mep Port"
      }
    },
    "overviewMetrics": [
      "totalArea",
      "industrialLand",
      "landUseTerm",
      "toCaiMepPort"
    ],
    "comparisonMetrics": [
      "totalArea",
      "industrialLand",
      "landUseTerm"
    ],
    "mapTooltip": [
      "totalArea",
      "industrialLand",
      "landUseTerm"
    ],
    "cardMetric": "totalArea",
    "pricing": {
      "landFee": {
        "value": "96",
        "unit": "USD/m²",
        "note": "One-time"
      },
      "landRent": {
        "text": "VND 3,312/m²/year"
      },
      "managementFee": {
        "text": "0.8 USD/m²/year"
      }
    },
    "rationale": [
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"5.5\" r=\"2.3\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"2.3\"/><circle cx=\"18.5\" cy=\"17.5\" r=\"2.3\"/><path d=\"M10.8 7.5 6.7 15.5M13.2 7.5l4.1 8M7.8 17.5h8.4\"/></svg>",
        "title": "Southern growth triangle",
        "text": "Connected to Ho Chi Minh City, Bien Hoa and Binh Duong."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"6\" r=\"2.2\"/><path d=\"M12 8.2V19M8.5 11.5h7M6 15.5c1.4 2.5 3.4 3.8 6 3.8s4.6-1.3 6-3.8\"/></svg>",
        "title": "Deep-water export access",
        "text": "Only 30 km from Cai Mep International Port."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"m12 4 8 4.2-8 4.2-8-4.2L12 4Z\"/><path d=\"m4 12.2 8 4.2 8-4.2\"/><path d=\"m4 16.2 8 4.2 8-4.2\"/></svg>",
        "title": "Strong ground conditions",
        "text": "Average soil load-bearing above 2.5 kg/cm²."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8.5\" r=\"3\"/><path d=\"M3.8 19v-1.1A4.2 4.2 0 0 1 8 13.7h2a4.2 4.2 0 0 1 4.2 4.2V19\"/><circle cx=\"16.8\" cy=\"9.5\" r=\"2.3\"/><path d=\"M16.5 14a3.8 3.8 0 0 1 3.7 3.8V19\"/></svg>",
        "title": "Workforce + community",
        "text": "Local labor base beside a planned 100 ha residential area."
      }
    ],
    "images": [
      {
        "className": "dat-do-estate-image",
        "src": "assets/dat-do-aerial-estate.webp",
        "alt": "Aerial view across the Dat Do I industrial manufacturing estate",
        "caption": "Industrial estate",
        "credit": "Operational manufacturing cluster"
      },
      {
        "className": "dat-do-boulevard-image",
        "src": "assets/dat-do-aerial-boulevard.webp",
        "alt": "Dat Do I administration building and internal boulevard",
        "caption": "Main boulevard",
        "credit": "Administration corridor"
      }
    ],
    "card": {
      "thumb": "assets/selector-dat-do.webp",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M4 19c4.5-.7 8-3.7 10-9 2.7 1.1 4.7 3.1 6 6-3.7 3.8-8.7 4.8-16 3Z\"/><path d=\"M6 18c3.5-3.4 7.2-5.2 11-5.5\"/></svg>"
    },
    "map": {
      "bbox": [1152.51, 829.6, 1189.24, 849.17],
      "focusPoint": [1170.88, 839.39],
      "viewBox": [930, 620, 500, 400],
      "maximumWidth": 900,
      "connections": [
        {
          "match": "Long Thanh International Airport",
          "label": "Long Thanh International Airport",
          "distance": "55 km"
        },
        {
          "match": "Tan Son Nhat International Airport",
          "label": "Tan Son Nhat International Airport",
          "distance": "85 km"
        },
        {
          "match": "Tan Cang - Cai Mep Port",
          "label": "Cai Mep International Port",
          "distance": "30 km"
        }
      ]
    }
  },
  {
    "id": "ong-keo",
    "name": "Ong Keo",
    "province": "Dong Nai",
    "location": "Nhon Trach · Dong Nai · Vietnam",
    "source": "Source · Tin Nghia Industrial Parks",
    "statement": [
      "Riverfront industry.",
      "Built for heavy logistics."
    ],
    "slideClass": "slide-ong-keo-overview",
    "facts": {
      "totalArea": {
        "value": "855.6",
        "unit": "ha",
        "label": "Total area"
      },
      "leasableArea": {
        "value": "535.3",
        "unit": "ha",
        "label": "Leasable area"
      },
      "landUseTerm": {
        "value": "2058",
        "label": "Land use term"
      },
      "plannedPortCapacity": {
        "value": "30,000",
        "unit": "DWT",
        "label": "Planned port capacity"
      }
    },
    "overviewMetrics": [
      "totalArea",
      "leasableArea",
      "landUseTerm",
      "plannedPortCapacity"
    ],
    "comparisonMetrics": [
      "totalArea",
      "leasableArea",
      "landUseTerm"
    ],
    "mapTooltip": [
      "totalArea",
      "leasableArea"
    ],
    "cardMetric": "totalArea",
    "pricing": {
      "landFee": {
        "value": "180–200",
        "unit": "USD/m²",
        "note": "One-time"
      },
      "landRent": {
        "text": "Per State-regulated rate"
      },
      "managementFee": {
        "text": "1.0 USD/m²/year"
      }
    },
    "rationale": [
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 9.5c2.2-1.8 4.4-1.8 6.6 0s4.4 1.8 6.6 0 3.2-1.5 4.8-.4\"/><path d=\"M3 15c2.2-1.8 4.4-1.8 6.6 0s4.4 1.8 6.6 0 3.2-1.5 4.8-.4\"/></svg>",
        "title": "Two-river frontage",
        "text": "Long Tau and Dong Tranh create a strategic multimodal edge."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M4 15.5 6.2 9h11.6l2.2 6.5\"/><path d=\"M9 9V5.5h6V9\"/><path d=\"M3 18c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0\"/></svg>",
        "title": "On-site port potential",
        "text": "Planned specialized and general berths can receive vessels up to 30,000 DWT."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M3.5 19.5V10l5.5 3.2V10l5.5 3.2V6.5h6v13h-17Z\"/><path d=\"M17 10.5h1.5M17 14h1.5\"/></svg>",
        "title": "Heavy-industry fit",
        "text": "Large industrial scale supports port-dependent manufacturing and logistics."
      },
      {
        "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M13 3.5 6.5 13h5l-1 7.5 7-9.8h-5L13 3.5Z\"/></svg>",
        "title": "Industrial utility backbone",
        "text": "National-grid power and centralized wastewater infrastructure support operations."
      }
    ],
    "images": [
      {
        "className": "ong-keo-river-image",
        "src": "assets/ong-keo-dji_0170.webp",
        "alt": "Aerial view of the Long Tau River corridor and industrial infrastructure at Ong Keo",
        "caption": "Riverside infrastructure",
        "credit": "Long Tau River corridor"
      },
      {
        "className": "ong-keo-industry-image",
        "src": "assets/ong-keo-dji_0185.webp",
        "alt": "Aerial view of established industrial operations inside Ong Keo Industrial Park",
        "caption": "Industrial operations",
        "credit": "Established heavy-industry cluster"
      }
    ],
    "card": {
      "thumb": "assets/selector-ong-keo.webp",
      "icon": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 7h12v9H3zM15 10h3l3 3v3h-6z\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/></svg>"
    },
    "map": {
      "bbox": [479.54, 688.55, 553.25, 720.03],
      "focusPoint": [516.4, 704.29],
      "viewBox": [270, 500, 520, 410],
      "maximumWidth": 900,
      "connections": [
        {
          "match": "Long Thanh International Airport",
          "label": "Long Thanh International Airport",
          "distance": "15 km"
        },
        {
          "match": "Cat Lai Port",
          "label": "Cat Lai Port",
          "distance": "11 km"
        }
      ]
    }
  }
];

/* Fully occupied parks: shown on the map and in the "Established network" list only. */
const SOIP_ESTABLISHED_PARKS = [
  {
    "id": "nhon-trach-iii",
    "name": "Nhon Trach III",
    "bbox": [646.27, 606.83, 687.37, 643.28]
  },
  {
    "id": "nhon-trach-vi",
    "name": "Nhon Trach VI",
    "bbox": [656.94, 640.17, 687.57, 664.41]
  },
  {
    "id": "tan-phu",
    "name": "Tan Phu",
    "bbox": [1042.96, 236.33, 1055.95, 244.02]
  },
  {
    "id": "bau-xeo",
    "name": "Bau Xeo",
    "bbox": [776.2, 366.24, 808.33, 394.11]
  },
  {
    "id": "tam-phuoc",
    "name": "Tam Phuoc",
    "bbox": [647.95, 461.27, 679.94, 477.51]
  },
  {
    "id": "an-phuoc",
    "name": "An Phuoc",
    "bbox": [676.43, 479.22, 706.87, 496.69]
  }
];
