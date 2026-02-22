/* OPT-120685 START */
const categoryName = 'Beauty Hall';
let hasCategory = false;

if (Insider.systemRules.call('isOnProductPage')) {
    hasCategory = Insider.systemRules.call('getProductCategories').includes(categoryName);
} else if (Insider.systemRules.call('isOnCategoryPage')) {
    hasCategory = Insider.systemRules.call('getCategories').includes(categoryName);
} else if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    hasCategory = (Insider.storage.localStorage.get('userpaids') || [])
        .purchasedProducts.some((element) => (element.cats || []).includes(categoryName));
}

hasCategory;
/* OPT-120685 END */



/* OPT-120685 START */
(() => {
    'use strict';

    let visitedOrPurchasedCategories = Insider.storage.localStorage.get('visited-or-purchased-categories-120685') || [];

    let productCategories = [];

    if (Insider.systemRules.call('isOnProductPage')) {
        productCategories = Insider.systemRules.call('getProductCategories');
    } else if (Insider.systemRules.call('isOnCategoryPage')) {
        productCategories = Insider.systemRules.call('getCategories');
    } else if (Insider.systemRules.call('isOnAfterPaymentPage')) {
        (Insider.storage.localStorage.get('userpaids') || []).forEach((element) => {
            productCategories = productCategories.concat(element.cats);
        });
    }

    const mergedArrays = visitedOrPurchasedCategories.concat(productCategories);

    visitedOrPurchasedCategories = mergedArrays.filter((item, index) => mergedArrays.indexOf(item) === index);

    Insider.storage.localStorage.set({
        name: 'visited-or-purchased-categories-120685',
        value: visitedOrPurchasedCategories,
        expires: 365
    });
})({});
/* OPT-120685 END */

visitedOrPurchasedCategories.some((visited) => productCategories.find((visiting) => visiting === visited));
