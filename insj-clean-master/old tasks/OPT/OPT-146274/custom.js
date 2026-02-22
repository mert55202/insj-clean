/* OPT-146274 START */
const scrollAmount = 20;
const builderId = 650;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {})['step1-displayed']) {
    Insider.eventManager.once(`scroll.window:${ variationId }`, window,
        Insider.fns.debounce(() => {
            if ((window.scrollY / Insider.dom('body').height()) * 100 >= scrollAmount) {
                Insider.campaign.info.show(variationId);

                Insider.eventManager.off(`scroll.window:${ variationId }`, window);
            }
        }, 50));
}
/* OPT-146274 END */