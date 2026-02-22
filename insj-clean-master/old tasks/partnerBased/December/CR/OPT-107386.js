/* OPT-107386 START */
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(1155);

Insider.eventManager.once('cart:amount:update.ins:change:checkout:text:' + variationId, function () {
    if (Insider.systemRules.call('getTotalCartAmount') >= 250) {
        if (!Insider.campaign.isControlGroup(variationId)) {
            Insider.dom('.button__text.ng-binding:contains(CHECKOUT)').addClass('sp-custom-' + variationId + '-1')
                .text('CHECKOUT WITH FREE SHIPPING');

        }

        Insider.campaign.custom.show(variationId);
    }
});

false;
/* OPT-107386 END */

/* OPT-107386 START */
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(1158);

Insider.eventManager.once('cart:amount:update.ins:change:checkout:text:' + variationId, function () {
    if (Insider.systemRules.call('getTotalCartAmount') >= 250) {
        if (!Insider.campaign.isControlGroup(variationId)) {
            Insider.dom('.button__text.ng-binding:contains(CHECKOUT)').addClass('sp-custom-' + variationId + '-1')
                .text('CHECKOUT WITH FREE SHIPPING');

        }

        Insider.campaign.custom.show(variationId);
    }
});
 
false;
/* OPT-107386 END */