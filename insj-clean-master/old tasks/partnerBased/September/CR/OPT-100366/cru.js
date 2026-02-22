/* OPT-100366 START */
var builderId = Insider.browser.isDesktop() ? 152 : 154;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.fns.onElementLoaded('#bc-sf-filter-message', function () {
    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
    Insider.campaign.info.show(variationId);
}).listen();

false;
/* OPT-100366 END */