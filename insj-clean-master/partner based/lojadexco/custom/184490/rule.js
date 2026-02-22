/* OPT-184490 START */
(() => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 8 : 7;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let hasStorage = false;

    if ((variationId &&
        Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
        const filteredVariationIds = Insider.campaign.getVariationsByBuilderId(builderId)
            .filter((item) => item.type === 'n' && item.vi !== variationId)
            .map((item) => item.vi);

        filteredVariationIds.forEach((id) => {
            const storageKey = `sp-camp-${ id }`;

            if (!hasStorage) {
                hasStorage = Insider.storage.localStorage.get(storageKey);
            }
        });

        return !hasStorage;
    }
})();
/* OPT-184490 END */