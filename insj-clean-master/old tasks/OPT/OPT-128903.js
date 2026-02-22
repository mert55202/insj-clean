var isDesktop = Insider.browser.isDesktop();
var builderId = isDesktop ? 122 : 123;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);


Insider.dom('.menu-category:visible').prepend(Insider.dom('.menu-category:visible a:contains(MAN SALE):not(:contains(WOMAN))').parent())

if ((Insider.systemRules.call('isOnCategoryPage')
    && Insider.systemRules.call('getCategories').indexOf('Man') > -1)
    || (Insider.systemRules.call('isOnProductPage')
    && (Insider.systemRules.getCurrentProduct().cats || []).indexOf('Man') > -1)) {
        Insider.storage.localStorage.set({
            name: 'man-category-visiting',
            value: (Insider.storage.localStorage.get('man-category-visiting') || 0) + 1,
            expires: 365
        });
}


if ((Insider.systemRules.call('isOnCategoryPage')
    && Insider.systemRules.call('getCategories').indexOf('Woman') > -1)
    || (Insider.systemRules.call('isOnProductPage')
    && (Insider.systemRules.getCurrentProduct().cats || []).indexOf('Woman') > -1)) {
        Insider.storage.localStorage.set({
            name: 'woman-category-visiting',
            value: (Insider.storage.localStorage.get('woman-category-visiting') || 0) + 1,
            expires: 365
        });
}

if ((Insider.storage.localStorage.get('man-category-visiting') || 0) > 1) {
    Insider.dom('.menu-category:visible').prepend(Insider.dom('.menu-category:visible a:contains(MAN SALE):not(:contains(WOMAN))').parent());
} else if ((Insider.storage.localStorage.get('woman-category-visiting') || 0) > 1) {
    Insider.dom('.menu-category:visible').prepend(Insider.dom('.menu-category:visible a:contains(WOMAN SALE))').parent());
}

if (isDesktop) {
    Insider.dom('.menu-category:visible:first').prepend(Insider.dom('.menu-category:visible a:contains(MAN SALE):not(:contains(WOMAN)):first').parent());
}
