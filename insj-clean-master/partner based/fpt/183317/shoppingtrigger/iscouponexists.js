/* OPT-130513 START */
var isMobile = Insider.browser.isMobile();
const wheelOfFortuneBuilderId = isMobile ? 5083 : 5084; /* OPT-169577 */
var wheelOfFortuneVariationId =
        Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(wheelOfFortuneBuilderId));
var wheelOfFortuneStorageName = 'sp-info-c-' + wheelOfFortuneVariationId;
var isCouponExists = Insider.storage.localStorage.get(wheelOfFortuneStorageName);

!isCouponExists;
/* OPT-130513 END */