/* OPT-182000 START */
((self) => {
    'use strict';

    const builderId = 424;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isReturningUser = Insider.storage.localStorage.get('ins-userDateV').length > 1;
    const sessionTrackedStorage = `ins-session-tracked-${ variationId }`;
    const sessionCountStorage = `ins-session-count-${ variationId }`;

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.trackSession();

            if (Insider.fns.parse(Insider.storage.localStorage.get(sessionCountStorage)?.value) >= 2) {
                Insider.campaign.info.show(variationId);
            }
        }
    };

    self.trackSession = () => {
        if (isReturningUser) {
            let sessionCount = Insider.fns.parse(Insider.storage.localStorage.get(sessionCountStorage)) ?? 0;

            if (!Insider.storage.session.get(sessionTrackedStorage)) {
                sessionCount++;

                self.setStorage(sessionCountStorage, 'localStorage', sessionCount);

                self.setStorage(sessionTrackedStorage, 'session', true);
            }

            Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
                if (sessionCount >= 2) {
                    Insider.campaign.info.show(variationId);
                }
            });
        } else {
            self.setStorage(sessionCountStorage, 'localStorage', 1);
        }
    };

    self.setStorage = (storageName, storageType, value = true) => {
        Insider.storage[storageType].set({
            name: storageName,
            value,
        });
    };

    self.init();
})({});
/* OPT-182000 END */