/* OPT-137799 START */
var isDesktop = Insider.browser.isDesktop();
var builderId = isDesktop ? 126 : 125;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId) {
    if (isDesktop) {
        Insider.eventManager.once('mouseover.header:' + variationId, '.register-header', function () {
            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
            Insider.campaign.info.show(variationId);
        });
    } else {
        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.info.show(variationId);
    }
}

false;
/* OPT-137799 END */