/* OPT-171852 START */
const builderId = 266;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId) {
    Insider.eventManager.once(`scroll.page:${ variationId }`, window, Insider.fns.debounce(() => {
        if (window.scrollY >= 250) {
            Insider.campaign.info.show(variationId);
        }
    }, 111));
}
/* OPT-171852 END */
