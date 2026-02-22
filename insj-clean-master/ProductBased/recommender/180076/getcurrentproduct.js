function parsePrice(str) {
    str = (str || '').toString();
  
    var price = 0;
  
    price = str.replace(/[^0-9.,]/g, '');
  
    if (price.slice(-3).indexOf(',') !== -1) {
        price = parseFloat(str.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
    } else if (price.slice(-3).indexOf('.') !== -1) {
        price = parseFloat(str.replace(/[^0-9.]/g, '')) || 0;
    } else {
        price = parseFloat(str.replace(/[^0-9]/g, '')) || 0;
    }
  
    return price;
}
  
var price = parsePrice(Insider.dom('#productSelected .itemPriceBox .itemPrice-wrapper:first span:first')
    .text());

let product = Insider.dom('[name="productInfo"]').val() || '{}';
/* OPT-178800 START */

if (!Insider.systemRules.call('isOnProductPage') && !Insider.fns.isEmptyString(product)) {
    product = product.replace(/'/g, '"').replace(/([a-zA-Z0-9_]+):/g, '"$1":');
}

product = Insider.fns.parse(product);
/* OPT-178800 END */

var productObj = {
    id: (product || {}).id || '',
    name: encodeURIComponent(((Insider.dom('#productSelected .itemName').text().toUpperCase().trim() ||
                               (product || {}).brand || '').trim())),
    price: price,
    originalPrice: parsePrice(Insider.dom('#productSelected .itemPriceBox .itemOldPrice:first').text()) ||
    price,
    img: Insider.dom('.slick-list .slideItem.active img').attr('data-src') || /* SRTR-22282 */
    Insider.dom('.slick-list .slideItem.active img').prop('src') || '',
    cats: Insider.systemRules.call('getProductCategories'),
    url: window.location.href,
    quantity: parseInt(Insider.dom('#productSelected input[class*=item-quantity_]').val()) || 0,
};
  
if (Insider.fns.hasParameter(window.btoa('insPriceAlert-ikeaid-22282'))) {
    productObj.price = parseFloat((productObj.price * 0.90).toFixed(0));
}
  
if (Insider.fns.hasParameter(window.btoa('insStockPush-ikeaid-22282'))) {
    productObj.quantity = 0;
}
  
return productObj;