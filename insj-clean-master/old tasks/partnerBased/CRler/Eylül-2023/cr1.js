/* OPT-135119 START */
(() => {
    'use strict';

    const storageKey  = 'ins-campaign-showed-12-hours-135119';
    const builderId = 5;

    setTimeout(() => {
        const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        const isControlGroup = Insider.campaign.isControlGroup(variationId);

        if (!Insider.storage.localStorage.get(storageKey)) {
            if (isControlGroup) {
                setTimeout(() => {
                    if ((Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {})['step1-displayed']) {
                        setStorage();
                    }
                }, 2000);
            } else {
                Insider.fns.onElementLoaded(`.ins-preview-wrapper.ins-preview-wrapper-${ variationId }`, () => {
                    setStorage();
                }).listen();
            }

        }
    }, 100);

    const setStorage = () => {
        Insider.storage.localStorage.set({
            name: storageKey,
            value: true,
            expires: Insider.dateHelper.addHour(12)
        });
    };

    return !Insider.storage.localStorage.get(storageKey);

})({});
/* OPT-135119 END */