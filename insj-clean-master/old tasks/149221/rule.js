/* OPT-149221 START */
const builderId = 2647;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) ?? '{}')['step1-displayed'];
/* OPT-149221 END */
