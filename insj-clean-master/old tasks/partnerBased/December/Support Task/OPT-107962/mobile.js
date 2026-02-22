/* OPT-105913 START */
var builderId = 3279;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

Insider.campaign.info.show(variationId); /* OPT-107962 */

true;
/* OPT-105913 END */