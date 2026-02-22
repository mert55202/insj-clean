/* SRTR-22159 START */
/* SRTR-22859 START */
var currency = Insider.systemRules.call('getCurrency');
var preferredCurrency = Insider.currencyService.to;
/* SRTR-22859 END */
var price = parseFloat((parseFloat(Insider.utils.getDataFromIO('product', 'unit_sale_price') ||
                                   Insider.utils.getDataFromIO('product', 'unit_price')) || 0).toFixed(2)) || 0;
var product = {
  id: Insider.utils.getDataFromIO('product', 'id').toString().trim(),
  name: encodeURIComponent(Insider.utils.getDataFromIO('product', 'name').trim()),
  notConvertedPrice: price,
  /* SRTR-22859 */
  price: price,
  originalPrice: parseFloat((parseFloat(Insider.utils.getDataFromIO('product', 'unit_price')) || 0)
                            .toFixed(2)) || price,
  img: Insider.utils.getDataFromIO('product', 'product_image_url').split('?')[0].replace(".webp", "-small.webp"),/* OPT-169217 */
  url: window.location.protocol + '//' + window.location.host + window.location.pathname,
  cats: Insider.systemRules.call('getProductCategories'),
  quantity: parseInt(Insider.dom('div.flex-row span.items-center:first').text()) || 1,
  exchange: 'from ' + currency + ' to ' + preferredCurrency,
  /* SRTR-22859 */
};

/* SRTR-22859 START */
Insider.currencyService.getConvertedPrice(currency, preferredCurrency, product, 'price');

product.price = parseFloat(product.price.toFixed(2)) || 0;
/* SRTR-22859 END */

if (Insider.fns.hasParameter(window.btoa('insPriceAlert-komunamarket-22859'))) {
  product.price = parseFloat((product.price * 0.90).toFixed(0));
}

if (Insider.fns.hasParameter(window.btoa('insStockPush-komunamarket-22859'))) {
  product.quantity = 0;
}

return product;
/* SRTR-22159 END */