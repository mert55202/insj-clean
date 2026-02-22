/* OPT-174582 START */
const builderId = 1022;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-last-visited-category-${ variationId }`;

if (Insider.systemRules.call('isOnCategoryPage')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: Insider.systemRules.call('getCategories'),
        expires: 7
    });
}

variationId && (Insider.storage.localStorage.get(storageName) ?? []).length > 0;
/* OPT-174582 END */