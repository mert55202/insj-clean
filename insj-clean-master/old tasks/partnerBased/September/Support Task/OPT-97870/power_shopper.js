/* OPT-97870 START */
var purchasedProducts = Insider.storage.localStorage.get('userpaids');
var allProductsDiscounted = purchasedProducts.every(function (purchasedProduct) {
    return purchasedProduct.originalPrice > purchasedProduct.price;
});
var isNotBuyFullPriceProducts = purchasedProducts && allProductsDiscounted;
var wishListFull = Insider.storage.session.get('wishlist_wishlisted').length > 1;
var userBuysEveryMonths = Insider.storage.localStorage.get('ins-buy-every-three-months-opt-97870') === true;

isNotBuyFullPriceProducts || wishListFull || userBuysEveryMonths;
/* OPT-97870 END */