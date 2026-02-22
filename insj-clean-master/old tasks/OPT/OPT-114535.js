/* OPT-112718 START */
const isMobile = Insider.browser.isMobile();
const builderId = isMobile ? 723 : 722;
const variationId = Insider.campaign.userSegment.segments[builderId];
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const mainWrapper = isMobile ? `.ins-preview-wrapper-${ variationId } .ins-mobile-web-smart-recommender-main-wrapper` :
    `.ins-preview-wrapper-${ variationId } .ins-web-smart-recommender-main-wrapper`;
/* OPT-114535 START */
const productIdList = ['80081188', '80081757', '80095109', '80012019', '80070887', '80033510', '80033512', '80079750',
    '80088221', '80088223', '80088222', '80050528', '80082649', '80058247', '80091274', '80082195', '80076664',
    '80073706', '80088226', '80088227', '80058249'];
/* OPT-114535 END */
const currentProductId = Insider.systemRules.call('getCurrentProduct').id;

Insider.fns.onElementLoaded(mainWrapper, () => {
    setTimeout(() => {
        if (Insider.dom(`${ mainWrapper } li:first .ins-add-to-cart-wrapper`)
            .attr('ins-product-id') !== currentProductId) {
            Insider.dom(`${ mainWrapper } li:first`).css('order', '2');
        }

        /* OPT-114535 START */
        if (Insider.dom(`${ mainWrapper } li`).length > 1) {
            Insider.dom(mainWrapper).removeClass('ins-display-none');
        } else {
            Insider.dom(`.ins-preview-wrapper.ins-preview-wrapper-${ variationId }`).addClass('ins-display-none');
        }
        /* OPT-114535 END */
    }, 500);
}).listen();

productIdList.includes(currentProductId);
/* OPT-112718 END */