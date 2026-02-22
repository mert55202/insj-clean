/* OPT-104820 START */
var customAttributesData = Insider.storage.localStorage.get('insCustomAttributes') || {};
var isCategoryVisited = customAttributesData.visited_cocuk || false;
var paidProductFromCategoryStorageName = 'ins-paid-product-from-cocuk-opt-104820';
var isPaidProductFromCurrentCategory = Insider.storage.localStorage.get(paidProductFromCategoryStorageName) || false;

if (Insider.systemRules.isOnAfterPaymentPage()) {
    var checkoutDataLayer = dataLayer.filter(function (data) {
        return data.event === 'checkout';
    });

    isPaidProductFromCurrentCategory = (((checkoutDataLayer[0].ecommerce || {}).checkout || {}).products || {})
        .some(function (product) {
            return product.category.toLowerCase().indexOf('çocuk') > -1;
        });

    if (isPaidProductFromCurrentCategory) {
        Insider.storage.localStorage.set({
            name: paidProductFromCategoryStorageName,
            value: true
        });
    }
}

isCategoryVisited && isPaidProductFromCurrentCategory;
/* OPT-104820 END */

(Insider.storage.localStorage.get('insCustomAttributes') || {}).cocuk_gezen || false; /* OPT-104820 */
