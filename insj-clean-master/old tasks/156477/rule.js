/* OPT-146558 START */
const config = {
    /* OPT-156477 START */
    builderId: Insider.browser.isDesktop() ? 47 : 48,
    campaigns: [
        {
            dimension13: {
                type: 'CONCEPT',
                exclude: false,
            },
            dimension12: {
                categories: ['AYDINLATMA'],
                exclude: false,
            },
            mainCategory: {
                categories: ['saksı', 'saksi', 'dekoratif ağaç'],
                exclude: true
            },
            dimension17: 'indirimsiz',
            categoryPage: [{
                text: 'Mudo Card\'a Özel Tek Çekimde',
                discountRate: 14.5
            }],
            productPage: [{
                text: 'Mudo Card\'a Özel',
                discountRate: 10
            },
            {
                text: 'Mudo Card\'a Özel Tek Çekimde',
                discountRate: 14.5
            }],
        },
        {
            dimension13: {
                type: 'CONCEPT',
                exclude: false,
            },
            dimension12: {
                categories: ['AYDINLATMA'],
                exclude: true,
            },
            mainCategory: {
                categories: ['saksı', 'saksi', 'dekoratif ağaç'],
                exclude: true
            },
            dimension17: 'indirimsiz',
            categoryPage: [{
                text: 'Mudo Card\'a Özel',
                discountRate: 10
            }],
            productPage: [{
                text: 'Mudo Card\'a Özel',
                discountRate: 10
            }],
        },
        {
            dimension13: {
                type: 'CONCEPT',
                exclude: false,
            },
            dimension12: {
                categories: ['AYDINLATMA'],
                exclude: false,
            },
            mainCategory: {
                categories: ['saksı', 'saksi', 'dekoratif ağaç'],
                exclude: true
            },
            dimension17: 'indirimli',
            categoryPage: [{
                text: 'Tek Çekimde',
                discountRate: 5
            }],
            productPage: [{
                text: 'Tek Çekimde',
                discountRate: 5
            }],
        }
    ]
    /* OPT-156477 END */
};

if (Insider.fns.isFunction(Insider.__external.createDiscountBadge156477)) {
    Insider.__external.createDiscountBadge156477(config);
} else {
    Insider.logger.log('createDiscountBadge156477 is not a function');
}
/* OPT-146558 END */