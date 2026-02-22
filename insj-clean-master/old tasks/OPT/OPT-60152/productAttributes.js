/* OPT-60152 START */
var effectivePrice = (Insider.dom('.price-effective').text().split('£') || [])[1] || '';

parseFloat(effectivePrice.replace(',', '.') || 0);
/* OPT-60152 END */

Insider.dom('.detail__images .overlay-ribbon-cashback').text().trim(); /* OPT-60152 START-END */

Number(Insider.dom('.product-review').text().trim().split('(')[0] || 0); /* OPT-60152 START-END */

Number((Insider.dom('.detail__coins--loyaltypoints').text().split(' ') || [])[1] || 0); /* OPT-60152 START-END */

/* OPT-60152 START */
Insider.systemRules.call('getCategories').some(function (category) {
    return category.toLowerCase().indexOf('used') > -1;
});
/* OPT-60152 END */

Insider.dom('.detail__discontinued').exists(); /* OPT-60152 START-END */

parseFloat((Insider.dom('.save_price').text().split('£') || [])[1] || 0); /* OPT-60152 START-END */

Insider.systemRules.call('getProductCategories')[0]; /* OPT-60152 START-END */

/* OPT-60152 START */
if (Insider.systemRules.call('isOnProductPage')) {
    Insider.fns.onElementLoaded('.product-review .tf-rating:visible', function ($productReview) {
        var productReview = Number($productReview.text().trim().split('(')[0] || 0);

        if (productReview > 0) {
            Insider.initializeHitAPI();
        }
    }).listen();
}
/* OPT-60152 END */
