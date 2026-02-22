/* OPT-112007 START */
const isMobile = Insider.browser.isMobile();
const builderId = isMobile ? 1178 : 1180; /* OPT-128387 */
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.eventManager.once(`mousedown.add:to:cart:${ variationId }`, '.add-to-cart-button', () => {
    if (!Insider.__external.mutationObserver110106) {
        Insider.fns.onElementLoaded('[data-section="s-cart"]', ($popupWrapper) => {
            Insider.__external.mutationObserver110106 =
                new MutationObserver((mutationRecords) => {
                    console.log(mutationRecords)
                    if (mutationRecords.length === 1 && mutationRecords[0].removedNodes.length > 0) {
                        Insider.campaign.info.show(variationId);
                    }
                });
            Insider.__external.mutationObserver110106.observe($popupWrapper.nodes[0], { childList: true });
        }).listen();
    }
});

false;
/* OPT-112007 END */