/* OPT-88672 START */
function parsePrice(stringPrice) {
    var price = 0;

    stringPrice = (stringPrice || '').toString();
    price = stringPrice.replace(/[^0-9.,]/g, '');

    if (price.slice(-3).indexOf(',') !== -1) {
        price = parseFloat(stringPrice.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
    } else if (price.slice(-3).indexOf('.') !== -1) {
        price = parseFloat(stringPrice.replace(/[^0-9.]/g, '')) || 0;
    } else {
        price = parseFloat(stringPrice.replace(/[^0-9]/g, '')) || 0;
    }

    return price;
}

var total = 0;

if (Insider.systemRules.call('isOnCartPage')) {
    if (Insider.dom('.sticky-area__payment--amount.red').exists() ||
        Insider.dom('.cart-footer .composite-area__info__fee:first .red').exists() ||
        Insider.dom('.cart-content-container .merchandise:first')) { /* OPT-105668 */
        total = parsePrice(Insider.dom('.sticky-area__payment--amount.red').text()) ||
            parsePrice(Insider.dom('.cart-footer .composite-area__info__fee:first .red').text());
    }

    if (total === 0) {
        Insider.systemRules.call('getPaidProducts').map(function (product) {
            total += product.price * product.quantity;
        });
    }
} else {
    ((Insider.storage.localStorage.get('ins-cart-product-list') || {})
        .productList || []).map(function (product) {
        total += product.price * product.quantity;
    });
}

return parseFloat(total.toFixed(2)) || 0;
/* OPT-88672 END */