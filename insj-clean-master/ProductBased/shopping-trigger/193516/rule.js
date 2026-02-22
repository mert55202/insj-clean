/* OPT-193516 START */
(() => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 27 : 118;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-user-added-to-cart-${ variationId }`;
    const spentTime = 60;

    if ((variationId && Insider.campaign.get(variationId).hus ?
        Insider.storage.get('ucd-segment-data')[builderId] : variationId) ) {
        const currentTime = Insider.dateHelper.now();
        const timeDifference =
            (currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)) || spentTime;

        setTimeout(() => {
            if (Insider.systemRules.call('getCartCount') > 0) {
                Insider.campaign.info.show(variationId);
            }
        }, (spentTime - timeDifference) * 1000);
    }

    Insider.eventManager.once(`cart:amount:update.user:added:to:cart:${ variationId }`, () => {
        if (Insider.storageAccessor.totalCartAmount() > 0) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: Insider.dateHelper.now(),
                expires: Insider.dateHelper.addMinutes(1)
            });

            setTimeout(() => {
                Insider.campaign.info.show(variationId);
            }, spentTime * 1000);
        } else {
            Insider.storage.localStorage.remove(storageName);
        }
    });
})();
/* OPT-193516 END */