/* OPT-97870 START */
var paidProducts = Insider.storage.localStorage.get('paid-products') || [];
var purchasedProducts = Insider.storage.localStorage.get('userpaids') || [];
var numberOfVisitsToDiscountedProducts = Insider.storage.localStorage
    .get('ins-number-of-visits-to-discounted-products-opt-97870') || 0;

//adding discounted products to the cart
paidProducts.some(function (paidProduct) {
    return paidProduct.originalPrice > paidProduct.price;
});

//buying discounted products 
purchasedProducts.some(function (purchasedProduct) {
    return purchasedProduct.originalPrice > purchasedProduct.price;
});

//visiting SALE category and discounted products                                          
numberOfVisitsToDiscountedProducts > 2;

window.location.href.indexOf('/promociones/pcbox') > -1 || window.location.href.indexOf('/catalogo') > -1 ||
    window.location.href.indexOf('/folleto-msi-verano') > -1;

//using a cupon on their purchase

/* OPT-97870 END */