/* OPT-59381 START */
var builderId = 1438;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var discountRate = 50;
var discountText = 'Sepette %' + discountRate + ' İndirim:';
var badgeSelector = '.ins-custom-badge';
Insider.dom('.ins-detay-exstra-s.ins-' + discountRate).remove();

Insider.fns.onElementLoaded(badgeSelector, function () {
    (Insider.campaign.get(variationId).customizationList || []).forEach(function (object) {
        var productWrapperSelector = '.' + object.id;
        var price = Insider.dom(productWrapperSelector).find('.product-price-general').text().replace('.', ',');
        var extraPrice = ((Number(price.replace(/[^0-9,]/g, '').replace(',', '.')) * (100 - discountRate)) / 100)
            .toFixed(2);

        Insider.dom(productWrapperSelector).find('.product__inside').addClass('sp-custom-' + variationId + '-1');

        Insider.dom(productWrapperSelector).find('.insider-integration').append(
            '<div class="ins-detay-exstra-s ins-' + discountRate + '">' +
            ' <span class="ins-indirim-text-s">' + discountText + '</span> ' + extraPrice + ' TL');
    });

    Insider.dom(badgeSelector).remove();
}).listen();
/* OPT-59381 END */

 /* OPT-13453 START */
 .ins-detay - exstra -s {
    color: #e20000;
    font - weight: bold;
    text - align: center;
    position: absolute;
    font - size: 14px;
    left: 0;
    right: 0;
    margin - left: 0;
    margin - right: 0;
}
/* OPT-13453 END */

.ins - indirim - text - s {
    color: rgb(0, 0, 0);
    font - size: 12px;
}