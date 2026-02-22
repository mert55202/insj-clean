/* SRTR-22840 START */
const paidProducts = [];

Insider.dom('table.cart tbody tr').accessNodes((productRow, key) => {
  const price = Insider.utils.opt.parsePrice(Insider.dom('.product-unit-price:first', productRow).text());
  const productUrl = (Insider.dom('a.product-name', productRow).prop('href') || '').split('?')[0];

  price > 0 && paidProducts.push({
    id: productUrl.split('/').slice(-1)[0].trim(),
    name: (Insider.dom('.product-name:first', productRow).text().trim()),
    price: price,
    originalPrice: Insider.utils.opt.parsePrice(Insider.dom('.unit-price span.original-price:first',
                                                            productRow).text()) || price,
    img: (Insider.dom('.product-picture img', productRow).prop('src') || '').split('?')[0]
    .replace('_XS.jpeg', '_XXL.jpeg').replace('_S.jpeg', '_XXL.jpeg'),
    url: productUrl,
    cats: (((Insider.utils.getDataFromIO('basket', 'line_items', [])[key] || {}).product || {})
           .taxonomy || []).filter(Boolean),
    quantity: parseInt(Insider.dom('.quantity input', productRow).val()) || 1,
    time: Insider.dateHelper.now()
  });
});

return Insider.utils.opt.mergeDuplicateProducts(paidProducts);
/* SRTR-22840 END */