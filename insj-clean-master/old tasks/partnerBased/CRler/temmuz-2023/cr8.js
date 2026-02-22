/* OPT-127905 START */
const isMobile = Insider.browser.isMobile();
const builderId = isMobile ? 230 : 231;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId) {
    Insider.eventManager.once(`cart:amount:update.custom:show:${ variationId }`, Insider.fns.debounce(() => {
        const productType = Insider.dom('.modal-cart-product-format').text().trim();

        if ((productType === 'Notebook' || productType === 'Diary' || productType === 'Journal')) {
            Insider.campaign.info.show(variationId);
        }
    }, 250));
}

false;
/* OPT-127905 END */