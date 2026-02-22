/* ZEN-108629 START */
var builderId = 11387; /* OPT-125771 */
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId) {
    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

    /* OPT-125771 START */
    setTimeout(function () {
        Insider.campaign.info.show(variationId);
    }, 200);
    /* OPT-125771 END */
}

false;
/* ZEN-108629 END */

/* ZEN-108629 START */
var builderId = 11386; /* OPT-125771 */
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId) {
    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

    /* OPT-125771 START */
    setTimeout(function () {
        Insider.campaign.info.show(variationId);
    }, 200);
    /* OPT-125771 END */
}

false;
/* ZEN-108629 END */