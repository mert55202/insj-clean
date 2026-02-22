/* OPT-182735 START */
(() => {
    'use strict';

    const builderId = 9010;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    if (variationId && (Insider.campaign.get(variationId).hus ?
        Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
        Insider.eventManager.once(`click.order:cancel:${ variationId }`, '[data-testid=order-cancel-button]', () => {
            if (Insider.campaign.getCampaignStorage(variationId)) {
                Insider.storage.localStorage.remove(`sp-camp-${ variationId }`);
            }

            checkStoreId();
        });
    }

    const checkStoreId = () => {
        const npsPayload = {
            sheet: 'segmentSheetDaily',
            page: 'Onboarding - Eğitim',
            column: 'store_id',
            target: window.meal?.getRestaurant()?.id ?? '',
            camp_id: builderId,
            insider_id: Insider.getUserId(),
            expires: 1
        };

        const params = new URLSearchParams(npsPayload);

        Insider.request.get({
            url: `https://falcon.useinsider.com/partnertrendyol/v1/nps-checker?${ params.toString() }`,
            success(response) {
                if (response.data === true) {
                    Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                    setTimeout(() => {
                        Insider.campaign.info.show(variationId);
                    }, 333);
                }
            },
            error(error) {
                Insider.logger.log(error);
            },
            parse: true
        });
    };
})();
/* OPT-182735 END */
