/* OPT-104645 START */
var builderId = 12;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

typeof Insider.__external.ChangeTabName === 'function' && new Insider.__external.ChangeTabName({
    builderId: builderId,
    blinkEffect: true,
    effectFrequency: 0.5,
    isControlGroup: Insider.campaign.isControlGroup(variationId),
    title: 'Items waiting in your cart!'
}).init();
/* OPT-104645 END */