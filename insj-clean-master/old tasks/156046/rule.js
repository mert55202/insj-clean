/* OPT-156046 START */
const campaignBuilderIds = [1684, 1564, 1785];
const surveyBuilderId = Insider.browser.isMobile() ? 1885 : 1884;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(surveyBuilderId);
const storageName = `ins-survey-submitted-${ variationId }`;
const campStorage = Insider.storage.localStorage.get(storageName);

const anyStorageExists = campaignBuilderIds.some((builderId) => {
    const storageKey = `sp-camp-${ Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId) }`;

    return Insider.storage.localStorage.get(storageKey)?.joined === true;
});

if (!anyStorageExists && !campStorage) {
    Insider.campaign.info.show(variationId);
}
/* OPT-156046 END */