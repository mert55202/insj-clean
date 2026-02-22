/* OPT-97870 START */
var paidProducts = Insider.storage.localStorage.get('paid-products');
var purchasedProducts = Insider.storage.localStorage.get('userpaids') || [];
var visitedProducts = Insider.storage.session.get('ins-visited-products-opt-97870') || [];
var wishListData = Insider.storage.session.get('wishlist_wishlisted') || [];

//visits more than 3 products in the same session, time on the website is over 2min and 40 sec,
// visiting different pages without buying or adding to cart or wishlist"
if (visitedProducts.length > 3) {
    Insider.storage.localStorage.get('userpaids') === null && paidProducts.length === 0 &&
        Insider.storage.session.get('wishlist_addAfterLogin') === null && wishListData.length === 0;
}

//- Does not buy in the first session
Insider.segmentModules['newReturningUser']('new') && purchasedProducts.length === 0;
/* OPT-97870 END */