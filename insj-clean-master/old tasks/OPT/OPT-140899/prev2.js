/* OPT-129331 START */
if (Insider.fns.isFunction(Insider.__external.DisplayBreadCrumbButton129331)) {
    /* OPT-140899 START */
    const productCategories = Insider.systemRules.call('getProductCategories');
    const categoryList = [
        {
            category: 'Skin Caviar',
            url: 'https://laprairie.com/it-it/skin-caviar-collection',
            text: 'SKIN CAVIAR COLLECTION'
        },
        {
            category: 'Platinum Rare',
            url: 'https://laprairie.com/it-it/platinum-rare-collection',
            text: 'PLATINUM RARE COLLECTION'
        },
        {
            category: 'White Caviar',
            url: 'https://laprairie.com/it-it/white-caviar-collection',
            text: 'WHITE CAVIAR COLLECTION'
        },
        {
            category: 'Pure Gold',
            url: 'https://laprairie.com/it-it/pure-gold-collection',
            text: 'PURE GOLD COLLECTION'
        },
    ];

    const existingCategory = (categoryList.find((category) => productCategories.find((currentCategories) =>
        category.category === currentCategories))) || {};
    /* OPT-140899 END */

    Insider.__external.DisplayBreadCrumbButton129331({
        /* OPT-140899 START */
        builderId: Insider.browser.isMobile() ? 429 : 428,
        text: existingCategory.text || '',
        url: existingCategory.url || ''
        /* OPT-140899 END */
    });
} else {
    Insider.logger.log('DisplayBreadCrumbButton129331 is not a function.');
}
/* OPT-129331 END */

/* OPT-129331 START */
if (Insider.fns.isFunction(Insider.__external.DisplayBreadCrumbButton129331)) {
    /* OPT-140899 START */
    const productCategories = Insider.systemRules.call('getProductCategories');
    const categoryList = [
        {
            category: 'Skin Caviar',
            url: 'https://laprairie.com/de-de/skin-caviar-collection',
            text: 'SKIN CAVIAR COLLECTION'
        },
        {
            category: 'Platinum Rare',
            url: 'https://laprairie.com/de-de/platinum-rare-collection',
            text: 'PLATINUM RARE COLLECTION'
        },
        {
            category: 'White Caviar',
            url: 'https://laprairie.com/de-de/white-caviar-collection',
            text: 'WHITE CAVIAR COLLECTION'
        },
        {
            category: 'Pure Gold',
            url: 'https://laprairie.com/de-de/pure-gold-collection',
            text: 'PURE GOLD COLLECTION'
        },
    ];

    const existingCategory = (categoryList.find((category) => productCategories.find((currentCategories) =>
        category.category === currentCategories))) || {};
    /* OPT-140899 END */

    Insider.__external.DisplayBreadCrumbButton129331({
        /* OPT-140899 START */
        builderId: Insider.browser.isMobile() ? 423 : 422,
        text: existingCategory.text || '',
        url: existingCategory.url || ''
        /* OPT-140899 END */
    });
} else {
    Insider.logger.log('DisplayBreadCrumbButton129331 is not a function.');
}
/* OPT-129331 END */