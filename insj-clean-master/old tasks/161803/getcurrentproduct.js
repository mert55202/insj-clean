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

/* SRTR-22108 START */
var price = parsePrice(Insider.dom('.pricing__price .price:first').text());
var imgUrl = (Insider.dom('.product__image [data-product-image]').attr('data-product-image') || '')
.split('?')[0];
var product = {
    id: Insider.dom('.ref__vm .variant-value:visible:first').text().trim() ||
    Insider.dom('.ref__vm:first').text().trim().split(':').slice(-1)[0].trim(),
    name: encodeURIComponent(Insider.dom('.product__name:visible').text().trim()), /* OPT-159301 */
    price: price,
    originalPrice: price,
    /* OPT-161803 START */
    brand: Insider.dom('.product__brand a').text().trim(),
    color: Insider.dom('h3.panel__line-title:contains("Couleur")').siblings('.panel__line-desc').text().trim(),
    /* OPT-161803 END */
    img: imgUrl !== '' && imgUrl.indexOf(window.location.origin) === -1 ?
        window.location.origin + imgUrl : imgUrl,
    url: window.location.protocol + '//' + window.location.host + window.location.pathname,
    cats: Insider.systemRules.call('getProductCategories'),
    quantity: (price === 0 || Insider.dom('button#product__add-btn[disabled]:visible').exists())
    || !Insider.dom('button#product__add-btn:visible').exists() ?
        0 : parseInt(Insider.dom('input#sylius_add_to_cart_cartItem_quantity').val()) || 0
};
/* SRTR-22108 END */

if (Insider.fns.hasParameter(window.btoa('insPriceAlert-vmmateriaux-22108'))) {
product.price = parseFloat((product.price * 0.90).toFixed(0));
}

if (Insider.fns.hasParameter(window.btoa('insStockPush-vmmateriaux-22108'))) {
product.quantity = 0;
}

return product;