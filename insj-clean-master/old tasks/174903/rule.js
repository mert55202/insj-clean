/* OPT-172638 START */
const builderId = 63;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

setTimeout(() => {
    if (Insider.storage.localStorage.get('insiderVersusData')) {
        Insider.campaign.info.show(variationId);
    }
}, 1000);
/* OPT-172638 END */