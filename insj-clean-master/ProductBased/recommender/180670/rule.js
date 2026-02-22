/* OPT-180670 START */
(() => {
    'use strict';

    const builderId =  1532;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        recommenderHeader: '.btn-disabled',
    };

    if (variationId && Insider.campaign.get(variationId).hus ?
        Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
        const storageValue = Insider.campaign.getCampaignStorage(variationId);

        if (storageValue.closed) {
            storageValue.closed = false;

            Insider.storage.localStorage.set({
                name: `sp-camp-${ variationId }`,
                value: storageValue
            });
        }

        Insider.fns.onElementLoaded(selectors.recommenderHeader, () => {
            Insider.campaign.info.show(variationId);
        }).listen();
    }
})();
/* OPT-180670 END */