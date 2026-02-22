/* OPT-71406 START */
var categoryName = 'El Örgü İpleri';
var isOnCorrectCategory = (Insider.systemRules.call('getCategories') || '').indexOf(categoryName) !== -1;
var localStorageName = 'ins-visit-counter-last-30-days';
var localStorageProductOnBasket = 'ins-prod-on-basket-with-categories';
var isThereAnyProductFromDesiredCategoryInBasket = false;
var userPaidFromLocalStorage = Insider.storage.localStorage.get('userpaids');

if (isOnCorrectCategory) {
    Insider.storage.localStorage.set({
        name: localStorageName,
        value: true,
        expires: 30,
    });
}

if (Insider.storage.localStorage.get(localStorageName) || false) {
    var productWithCategories = [];

    (((insider_object || {}).basket || {}).line_items || []).forEach(function (item) {
        var category = ((item || {}).product || {}).taxonomy || [];

        if (category.indexOf(categoryName) !== -1) {
            productWithCategories.push({
                id: (((item || {}).product || {}).id || '').replace('_', ''),
                categories: category,
            });
        }
    });

    Insider.storage.localStorage.set({
        name: localStorageProductOnBasket,
        value: productWithCategories,
        expires: 1,
    });

    (Insider.storage.localStorage.get(localStorageProductOnBasket || [])).some(function (productFromDesiredCategory) {
        if (userPaidFromLocalStorage || false) {
            userPaidFromLocalStorage.some(function (paidProduct) {
                if (productFromDesiredCategory.id === paidProduct.id) {
                    isThereAnyProductFromDesiredCategoryInBasket = true;
                }
            });
        }
    });
}

isThereAnyProductFromDesiredCategoryInBasket;
/* OPT-71406 END */