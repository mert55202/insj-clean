/* OPT-173938 START */
const builderId = 5058;
const variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));

const filteredVariation = Insider.campaign.getVariationsByBuilderId(builderId).filter((item) => item.vi !== variationId);

!filteredVariation.some((item) => Insider.storage.localStorage.get(`sp-camp-${ item.vi }`) !== null);
/* OPT-173938 END */