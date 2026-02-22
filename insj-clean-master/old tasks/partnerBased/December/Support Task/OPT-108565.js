/* OPT-108565 START */
const builderId = 93;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.eventManager.once(`cart:amount:update.ins:check:cart:amount:${ variationId }`, () => {
    const $freeShippingMessage = Insider.dom('.ins-preview-wrapper-216');

    if (Insider.systemRules.call('getTotalCartAmount') >= 175) {
        if ($freeShippingMessage.exists()) {
            $freeShippingMessage.show();
        } else {
            !!Insider.storage.localStorage.get('ins-campaign-92-was-visible-opt-108565')
                && Insider.campaign.info.show(variationId);
        }
    } else {
        $freeShippingMessage.hide();
    }
});

false;
/* OPT-108565 END */