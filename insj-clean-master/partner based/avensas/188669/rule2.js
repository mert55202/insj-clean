/* OPT-188669 START */
(() => {
    'use strict';

    const builderId = 921;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const goals = {
        copied: 11,
        used: 10
    };
    const { copied, used } = goals;

    if (Insider.systemRules.call('isOnAfterPaymentPage') &&
        Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ copied }`)) {
        Insider.utils.opt.sendCustomGoal(builderId, used, true);
    }

    return true;
})();
/* OPT-188669 END */