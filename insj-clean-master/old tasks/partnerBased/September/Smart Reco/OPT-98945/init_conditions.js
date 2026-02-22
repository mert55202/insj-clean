{
    "desktop": {
      "conditions": [{
        "delay": 3500,
        "listenUrlChange": true,
        "url": [{
          "keyword": "/p/",
          "checkType": "not contains"
        }],
        "srtr": 14993
      }, {
        "delay": 3500,
        "element": [{
          "selector": "img[alt*=WF_Default-Product]:not([src*=\"data:image\"]):visible",
          "checkType": "exists"
        }],
        "url": [{
          "keyword": "/cart",
          "checkType": "contains"
        }],
        "srtr": 14993
      }, {
        "delay": 3500,
        "element": [{
          "selector": "img[alt*=WF_Default-Product]:not([src*=\"data:image\"]):visible",
          "checkType": "exists"
        }],
        "url": [{
          "keyword": "/p/",
          "checkType": "contains"
        }],
        "srtr": 14993
      }, {
        "delay": 1000,
        "element": [{
          "selector": "h1[role=heading] + div:contains(Home) a:visible:not(:first)",
          "checkType": "exists"
        }],
        "srtr": 14993
      }]
    },
      "mobile": {
        "conditions": [{
          "delay": 3500,
          "listenUrlChange": true,
          "url": [{
            "keyword": "/p/",
            "checkType": "not contains"
          }],
          "element": [{
            "selector": "[data-testid=plp_flat_list]:visible",
            "checkType": "not exists"
          }],
          "srtr": 14993
        }, {
          "delay": 3500,
          "element": [{
            "selector": "img[alt*=WF_Default-Product]:not([src*=\"data:image\"]):visible",
            "checkType": "exists"
          }],
          "url": [{
            "keyword": "/cart",
            "checkType": "contains"
          }],
          "srtr": 14993
        }, {
          "delay": 3500,
          "element": [{
            "selector": "img[alt*=WF_Default-Product]:not([src*=\"data:image\"]):visible",
            "checkType": "exists"
          }],
          "url": [{
            "keyword": "/p/",
            "checkType": "contains"
          }],
          "srtr": 14993
        }, {
          "delay": 1000,
          "element": [{
            "selector": "[data-testid=plp_flat_list]:visible",
            "checkType": "exists"
          }],
          "url": [{
            "keyword": "search",
            "checkType": "not contains"
          }],
          "srtr": 14993
        }]
      }
  }