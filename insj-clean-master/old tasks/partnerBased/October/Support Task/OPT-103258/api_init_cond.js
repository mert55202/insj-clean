{
    "conditions": [{
      "listenUrlChange": false
    }, {
      "delay": 1000,
      "element": [{
        "selector": "div[data-cy=cart-product]",
        "checkType": "exists"
      }]
    }, {
      "delay": 1000,
      "element": [{
        "selector": ".BuyboxWrapper-sc-19nsysn-0 li",
        "checkType": "click"
      }]
    }, {
      "delay": 1000,
      "element": [{
        "selector": ".margin-y .margin-top-double .feedback-title:last",
        "checkType": "exists"
      }]
    }, {
      "delay": 1000,
      "element": [{
        "selector": "#CARRINHO-VAZIO",
        "checkType": "exists"
      }],
      "srtr": 12431
    }, {
        "url": [
            {
                "checkType": "contains", 
                "keyword":"&page="
            }
        ],
        "element": ".e1r1bq5m3",
        "opt": 103258
    }]
  }