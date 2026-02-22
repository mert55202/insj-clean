/* OPT-49209 START */
var builderId = 1576;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

!Insider.campaign.isControlGroup(variationId) &&
    !((Insider.storage.localStorage.get('sp-camp-2918') || {})['step1-displayed'] || false);
/* OPT-49209 END */