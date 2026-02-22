/* OPT-190219 START */
(() => {
    'use strict';

    const builderId = 423;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    if (variationId && Insider.campaign.get(variationId).hus ?
        Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
        if (!Insider.campaign.isControlGroup(variationId) && Insider.systemRules.call('isOnAfterPaymentPage') &&
            Insider.campaign.getCampaignStorage(variationId)) {
            setTimeout(() => {
                const userPurchased = Insider.storage.localStorage.get('userpaids') ?? {};
                let count = 0;

                userPurchased.forEach((product) => {
                    Insider.request.post({
                        url: 'https://carrier.useinsider.com/v2/cache/check-with-lists',
                        data: Insider.fns.stringify({
                            partner: Insider.partner.name,
                            lists: [{ id: 2, value: `${ product.id }`, builderId: `${ builderId }` }],
                        }),
                        headers: {
                            'Content-Type': 'application/json',
                            'partner': Insider.partner.name
                        },
                        success(response) {
                            if (response[builderId].value) {
                                count++;
                            }

                            if (count >= 2) {
                                Insider.utils.opt.sendCustomGoal(builderId, 67, false);

                                return;
                            }
                        },
                        error() {
                            Insider.logger.log(`Error while checking dataset [variationId:${ variationId }]`);
                        },
                        parse: true
                    });
                });
            }, 1000);
        }

        return true;
    }
})();
/* OPT-190219 END */