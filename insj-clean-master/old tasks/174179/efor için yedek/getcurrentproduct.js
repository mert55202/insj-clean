/* SRTR-25473 START */
const productInformation = JSON.parse(Insider.dom('#seo-schema:first').text().trim() || '{}') || {};
const dataLayerProduct = ((((window.dataLayer || []).filter((data) => {
    return (data.event || '').toString().toLowerCase().trim() === 'view_item';
}).slice(-1)[0] || {}).ecommerce || {}).items || [])[0] || {};

const price = parseFloat((parseFloat(dataLayerProduct.price) || 0).toFixed(2)) ||
      parseFloat((parseFloat((productInformation.offers || {}).lowPrice) || 0).toFixed(2)) || 0;
const product = {
    id: window.location.pathname.split('-').slice(-1)[0].split('/p')[0].replace(/\//g, '').trim(),
    name: encodeURIComponent(Insider.dom('h1[data-id=product-name]').text().trim() ||
                            (productInformation.name || '').toString().trim()),
    price: price,
    originalPrice: parseFloat((parseFloat(dataLayerProduct.list_price) || 0).toFixed(2)) ||
    parseFloat((parseFloat((productInformation.offers || {}).highPrice) || 0).toFixed(2)) || price,
    img: (Insider.dom('meta[property=og:image]').prop('content') || (productInformation.image || '').toString()
        .trim() || '').split('?')[0],
    url: window.location.protocol + '//' + window.location.host + window.location.pathname,
    cats: Insider.systemRules.call('getProductCategories'),
    quantity: parseInt(Insider.dom('select[id=quantity-select] option:selected').val()) || 1,
    productAttributes: Insider.getCustomProductAttributes() ?? {}, /* OPT-174179 */
};

if (Insider.fns.hasParameter(window.btoa('insPriceAlert-easycl-25473'))) {
    product.price = parseFloat((product.price * 0.90).toFixed(0));
}

if (Insider.fns.hasParameter(window.btoa('insStockPush-easycl-25473'))) {
    product.quantity = 0;
}

return product;
/* SRTR-25473 END */