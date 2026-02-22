/* OPT-130531 START */
const isMobile = Insider.browser.isMobile();
/* OPT-183317 START */
const wheelOfFortuneBuilderId = isMobile ? 5085 : 5086;
const builderId = isMobile ? 5079 : 5080;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
/* OPT-183317 END */
const wheelOfFortuneVariationId =
        Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(wheelOfFortuneBuilderId));
const wheelOfFortuneStorageName = `sp-info-c-${ wheelOfFortuneVariationId }`;
const isCouponExists = Insider.storage.localStorage.get(wheelOfFortuneStorageName);

/* OPT-183317 START */
if (isCouponExists) {
    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
    setTimeout(() => {
        Insider.campaign.info.show(variationId);
    }, 333);
}
/* OPT-183317 START */
/* OPT-130531 END */