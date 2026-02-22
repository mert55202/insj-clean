/* OPT-89074 START */
var builderId = Insider.systemRules.getLang() === 'fr_FR' ? 237 : 236;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var cartAmount = Insider.systemRules.call('getTotalCartAmount');

Insider.eventManager.once('cart:amount:update', function () {
    cartAmount = Insider.systemRules.call('getTotalCartAmount');

    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
    cartAmount > 50 && Insider.campaign.info.show(variationId);
});

cartAmount > 50;
/* OPT-89074 END */