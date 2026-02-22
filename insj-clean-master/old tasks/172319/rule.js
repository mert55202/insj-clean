/* OPT-172319 START */
const isDesktop = Insider.browser.isDesktop();
const builderId = isDesktop ? 223 : 222;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const selectors = {
    appendLocation: '.vtex-flex-layout-0-x-flexRow--minicart-footer',
    miniCartButton: '.vtex-minicart-2-x-minicartWrapperContainer',
};

if (variationId) {
    const { miniCartButton, appendLocation } = selectors;

    Insider.fns.onElementLoaded(appendLocation, () => {
        setTimeout(() => {
            Insider.campaign.info.show(variationId);
        }, 1000);
    }).listen();

    Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.mini:cart:button:${ variationId }`,
        miniCartButton, () => {
            Insider.campaign.info.removeCampaign(variationId);

            setTimeout(() => {
                Insider.campaign.info.show(variationId);
            }, 1000);
        });
}
/* OPT-172319 END */
