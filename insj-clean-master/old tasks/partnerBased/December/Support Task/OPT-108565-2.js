/* OPT-108565 START */
const builderId = 92;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.eventManager.once(`cart:amount:update.ins:check:cart:amount:${ variationId }`, () => {
    const $cartAmountLessMessage = Insider.dom('.ins-preview-wrapper-214');

    if (Insider.systemRules.call('getTotalCartAmount') < 175) {
        if ($cartAmountLessMessage.exists()) {
            $cartAmountLessMessage.show();
        } else {
            Insider.campaign.info.show(variationId);

            Insider.storage.localStorage.set({
                name: 'ins-campaign-92-was-visible-opt-108565',
                value: true
            });
        }
    } else {
        $cartAmountLessMessage.hide();

        if (!!Insider.storage.localStorage.get('ins-campaign-92-was-visible-opt-108565')
            && !Insider.storage.session.get('ins-cart-amount-more-than-175-opt-108565')) {
            if (typeof Insider.__external.sendCustomGoal === 'function') {
                Insider.__external.sendCustomGoal(builderId, 7, true);
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }

            Insider.storage.session.set({
                name: 'ins-cart-amount-more-than-175-opt-108565',
                value: true
            });
        }
    }
});

false;
/* OPT-108565 END */