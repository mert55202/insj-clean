/* eslint-disable strict */
/* OPT-45876 */
var builderId = 18;
var variationId = Insider.campaign.userSegment.segments[builderId];
var isControlGroup = Insider.campaign.custom.isControlGroup(variationId);
var headerMiddleSelector = '.header-middle';

if (!isControlGroup) {
    Insider.eventManager.once('scroll.sticky:middle:header:' + variationId, window, function () {
        if (Insider.dom(window).scrollTop() >= 60) {
            Insider.dom(headerMiddleSelector).addClass('sticky');
        } else {
            Insider.dom(headerMiddleSelector).removeClass('sticky');
        }
    });
}
Insider.dom(headerMiddleSelector).addClass('sp-custom-' + variationId + '-1');
Insider.dom('.header-cart__icon').addClass('sp-custom-' + variationId + '-1');

true;
/* OPT-45876 */
/* OPT-66126 START */
var variantStocks = {};

Insider.dom('.product__variants a').accessNodes(function (variant) {
    var $variant = Insider.dom(variant);
    var variantId = ($variant.attr('href') || '').split('variant=')[1] || '';

    if (variantId) {
        variantStocks[variantId] = $variant.nodes[0].hasAttribute('data-no-stock') ? 0 : 1;
    }
});

JSON.stringify(variantStocks);
/* OPT-66126 END */