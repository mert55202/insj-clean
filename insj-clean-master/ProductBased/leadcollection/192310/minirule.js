/* OPT-192310 START */
(() => {
    'use strict';

    const builderId = 4624;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const sessionName = `ins-custom-session-${ variationId }`;
    const sessionValue =  Insider.storage.session.get(sessionName);

    Insider.storage.session.set({
        name: sessionName,
        value: true
    });

    return !sessionValue;
})();
/* OPT-192310 END */