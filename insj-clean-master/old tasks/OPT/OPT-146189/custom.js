/* OPT-145391 START */
const getLang = Insider.systemRules.call('getLang');
const isMobile = Insider.browser.isMobile();
const builderId = {
    /* OPT-146189 START */
    en_US: isMobile ? 1474 : 1473,
    ar_AR: isMobile ? 1476 : 1475
    /* OPT-146189 END */
}[getLang];
const config =
    {
        en_US: {
            /* OPT-146189 START */
            'viewAll': {
                text: 'View All',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male'
            },
            'Ray-Ban': {
                text: 'Ray-Ban',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AwebCategory%3Afo-unisex-098'
            },
            'Cartier': {
                text: 'Cartier',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AwebCategory%3Afo-male-010'
            },
            'Rimless': {
                text: 'Rimless',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfType%3ARIMLESS'
            },
            'Geometric Shapes': {
                text: 'Geometric Shapes',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfShape%3ARECTANGLE%3AzfShape%3ASQUARE'
            },
            'Round': {
                text: 'Round',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfShape%3AROUND'
            },
            'Black Picks': {
                text: 'Black Picks',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfcCode%3ABLACK'
            },
            'Clear Eyeglasses': {
                text: 'Clear Eyeglasses',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfcCode%3APINK%3AzfcCode%3ABEIGE%3AzfcCode%3ACLEAR'
            },
            'Light Weight': {
                text: 'Light Weight',
                redirectLink: 'https://magrabi.com/sa-en/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfMaterial%3ATITANIUM'
            }
        },
        ar_AR: {
            'viewAll': {
                text: 'عرض الكل',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male'
            },
            'Ray-Ban': {
                text: 'راي-بان',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AwebCategory%3Afo-unisex-098'
            },
            'Cartier': {
                text: 'كارتييه',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AwebCategory%3Afo-male-010'
            },
            'Rimless': {
                text: 'بدون اطار',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfType%3ARIMLESS'
            },
            'Geometric Shapes': {
                text: 'أشكال انسيابية',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfShape%3ARECTANGLE%3AzfShape%3ASQUARE'
            },
            'Round': {
                text: 'نظارات دائرية',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfShape%3AROUND'
            },
            'Black Picks': {
                text: 'نظارات سوداء',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfcCode%3ABLACK'
            },
            'Clear Eyeglasses': {
                text: 'نظارات شفافة',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfcCode%3APINK%3AzfcCode%3ABEIGE%3AzfcCode%3ACLEAR'
            },
            'Light Weight': {
                text: 'نظارات خفيفة الوزن',
                redirectLink: 'https://magrabi.com/sa-ar/eyeglasses/men-eyeglasses-c-fo-male?q=%3Arelevance%3AzfMaterial%3ATITANIUM'
            }
            /* OPT-146189 END */
        }
    }[getLang];

if (Insider.fns.isFunction(Insider.__external.ShowBannerCampaign145390)) {
    Insider.__external.ShowBannerCampaign145390({
        builderId,
        buttonConfig: config
    });
} else {
    Insider.logger.log(`ShowBannerCampaign145390 is not a function. bID:${ builderId }`);
}
/* OPT-145391 END */