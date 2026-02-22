{
    "conditions": [
        {
            "element": [{
                "delay": 500,
                "selector": ".container:contains(Kies taillemaat)",
                "checkType": "exists"
            }]
        },
        {
            "element": [{
                "delay": 500,
                "selector": ".container:contains(Kies een maat)",
                "checkType": "exists"
            }]
        },
        {
            "element": [{
                "delay": 500,
                "selector": ".container:contains(Kies lengtemaat)",
                "checkType": "exists"
            }]
        },
        {
            "element": [{
                "delay": 500,
                "selector": ".container:contains(artikelen)",
                "checkType": "exists",
                "opt": 106183
            }]
        },
        {
            "element": [{
                "delay": 500,
                "selector": "#gatsby-announcer:contains(Navigated to POPULAIRE CATEGORIE)",
                "checkType": "exists",
                "opt": 106183
            }]
        },
        {
            "delay": 2000,
            "listenUrlChange": true,
            "opt": 107618
        }
    ]
}