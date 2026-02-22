/* OPT-179971 START */
(() => {
    'use strict';

    const builderId = 2493;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const searchItemSelector = '.search-fixed .listing a';
    const { clickSearchItem, clickSearchItemAfterSale } = {
        clickSearchItem: 26,
        clickSearchItemAfterSale: 27
    };

    if (variationId && (Insider.campaign.get(variationId).hus ?
        Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {

        if (Insider.systemRules.call('isOnAfterPaymentPage') &&
            Insider.campaign.getCampaignStorage(variationId)?.joined) {
            Insider.utils.opt.sendCustomGoal(builderId, clickSearchItemAfterSale, true);
        }

        Insider.eventManager.once(`click.send:custom:and:join:goal:${ variationId }`, searchItemSelector, () => {
            Insider.utils.opt.sendCustomGoal(builderId, clickSearchItem, true);

            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, variationId);
        });

        return true;
    }
})();
/* OPT-179971 END */