/* SRTR-19731 START */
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

var totalPaid = Insider.storageAccessor.totalCartAmount();

if (Insider.systemRules.call('isOnCartPage')) {
    var totalPrice = Insider.dom('.total [data-ng-bind=shoppingCartModel.Total]:first').text();
    var shippingPrice = Insider.dom('.dd-wrap [data-ng-bind=shoppingCartModel.DeliveryCharge]:first').text();

    totalPrice = totalPrice.indexOf('.') !== -1 && totalPrice.split('.').slice(-1)[0].length === 3 ?
        parseFloat((parsePrice(totalPrice) / 1000).toFixed(2)) || 0 : parsePrice(totalPrice);
    shippingPrice = shippingPrice.indexOf('.') !== -1 && shippingPrice.split('.').slice(-1)[0].length === 3 ?
        parseFloat((parsePrice(shippingPrice) / 1000).toFixed(2)) || 0 : parsePrice(shippingPrice);
    totalPaid = parseFloat((totalPrice - shippingPrice).toFixed(2)) || 0;

    if (totalPaid === 0) {
        totalPaid = Insider.systemRules.call('getPaidProducts').reduce(function (sum, product) {
            return parseFloat((product.price * product.quantity + sum).toFixed(2));
        }, 0);
    }
}

return totalPaid;
/* SRTR-19731 END */


/* SRTR-19731 START */
return Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  window.location.pathname + '_' + window.location.href + '_' + Insider.dateHelper.now();
/* SRTR-19731 END */