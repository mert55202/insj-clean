/* OPT-97870 START */
var paidProducts = Insider.storage.localStorage.get('paid-products');
var productInfo = Insider.systemRules.call('getCurrentProduct');
var isOnProductPage = Insider.systemRules.call('isOnProductPage');
var getStorageData = Insider.storage.localStorage.get('ins-product-added-to-cart-opt-97870');
var visitedProducts = [];

var notMakePurchase = function () {
    Insider.storage.localStorage.get('userpaids') === null;
};

//adding products to the cart and then leave to another Tab or another page on the same web site, visiting product page,
//main page or category page after adding products to the cart
if (isOnProductPage) {
    Insider.eventManager.once('mousedown.addToCart:button',
        '.vtex-flex-layout-0-x-flexRow--product-details-buy-button .vtex-button', function () {
            Insider.storage.localStorage.set({
                name: 'ins-product-added-to-cart-opt-97870',
                value: productInfo.url
            });
        });
}

if (getStorageData && getStorageData !== productInfo.url) {
    Insider.systemRules.call('isOnMainPage') || Insider.systemRules.call('isOnProductPage') ||
        Insider.systemRules.call('isOnCategoryPage');
}
//adding different products to the cart and then may delete some products and add other categories products etc. OK GİBİ
paidProducts.length > 1;

//The users who have always products on the wishlist
Insider.storage.session.get('wishlist_wishlisted').length > 0;

//The users who add more than 1 product to cart but do not make a purchase
paidProducts.length > 0 && notMakePurchase();

//The users who visit 3 different products but do not make a purchase
if (isOnProductPage) {
    if (visitedProducts.indexOf(productInfo.id) === -1 && visitedProducts.length < 4) {
        visitedProducts.push(productInfo.id);
    }
    visitedProducts.length > 2 && notMakePurchase();
}
/* OPT-97870 END */