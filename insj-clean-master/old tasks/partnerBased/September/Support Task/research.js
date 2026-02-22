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
  
  var productObject = (window.insider_object || {}).product || {};
  var price = parseFloat((parseFloat(productObject.unit_sale_price) || parseFloat(productObject.unit_price) ||
                          0).toFixed(2)) || parsePrice(Insider.dom('.banner_content .price_box .final-price::visible:first').text());
  var originalPrice = parseFloat((parseFloat(productObject.unit_price) || 0).toFixed(2)) ||
      parsePrice(Insider.dom('.banner_content .strike-through-price .price:visible:first').text()) || price;
  var nameHtml = document.createElement('div');
  var stockText = (Insider.dom('.banner_container').attr('data-marketing-status') || '').toLowerCase();
  
  nameHtml.innerHTML = (productObject.name || '').toString().trim() ||
    Insider.dom('.product_summary:first').text().trim() ||
    (Insider.dom('meta[name=title]').attr('content') || '').trim();
  
  var product = {
    id: ((productObject.id || '').toString().trim() || (Insider.dom('[name=productcode]')
                                                        .attr('content') || '').trim()).toUpperCase(),
    name: encodeURIComponent(Insider.dom(nameHtml).text().trim()),
    price: price,
    originalPrice: originalPrice > price ? originalPrice : price,
    img: (Insider.dom('.banner_content_pics .swiper-slide:not(.swiper-slide-duplicate) .image-pic img')
          .prop('src') || productObject.product_image_url || '').split('?')[0],
    cats: Insider.systemRules.call('getProductCategories'),
    url: window.location.protocol + '//' + window.location.host + window.location.pathname,
    quantity: stockText.indexOf('unavailable') === -1 &&
    stockText.replace(/[^A-z]/g, '') !== 'endoflife' ? 1 : 0
  };
  
  if (Insider.fns.hasParameter(window.btoa('insPriceAlert-lenovoau-14781'))) {
    product.price = parseFloat((product.price * 0.90).toFixed(0));
  }
  
  if (Insider.fns.hasParameter(window.btoa('insStockPush-lenovoau-14781'))) {
    product.quantity = 0;
  }
  
  return product;