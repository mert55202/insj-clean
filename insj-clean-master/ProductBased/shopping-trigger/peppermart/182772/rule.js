/* OPT-182772 START */
((self) => {
    'use strict';

    const builderId = 424;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-visit-count-${ variationId }`;
    const isReturningUser = Insider.segmentModules.newReturningUser('returning');

    const localValue = Insider.storage.localStorage.get(storageName) ?? '';
    const localVisits = parseInt(localValue?.visitCount ?? 0) + 1;
    const sessionVisits = parseInt(Insider.storage.session.get(storageName)?.visitCount ?? 0) + 1;

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.trackSession();
            self.setEvent();

            if (sessionVisits < localVisits && localValue.addedToCart) {
                Insider.campaign.info.show(variationId);
            }
        }
    };

    self.trackSession = () => {
        if (isReturningUser) {
            self.setStorage('session', {
                visitCount: sessionVisits,
            });

            self.setStorage('localStorage', {
                visitCount: localVisits,
                addedToCart: localValue.addedToCart ?? false
            });
        }
    };

    self.setStorage = (storageType, value) => {
        Insider.storage[storageType].set({
            name: storageName,
            value
        });
    };

    self.setEvent = () => {
        Insider.eventManager.once('cart:amount:update.cart:update:182772', () => {
            self.setStorage('session', {
                visitCount: sessionVisits
            });

            self.setStorage('localStorage', {
                visitCount: localVisits,
                addedToCart: Insider.systemRules.call('getCartCount') !== 0
            });
        });
    };

    self.init();
})({});
/* OPT-182772 END */