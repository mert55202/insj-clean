/* OPT-52176 START */
(function () {
    setTimeout(function () {
        var storageName = 'ins-visited-purchased-52176';
        var storageInfo = {
            purchased: false,
            homeVisitedProducts: [],
            textileVisitedProducts: [],
            isPurchasedHome: false,
            isPurchasedTextile: false
        };
        var storageData = Insider.storage.localStorage.get(storageName) || storageInfo;

        if (Insider.systemRules.call('isOnProductPage')) {
            var productCategories = Insider.systemRules.call('getProductCategories');
            var productId = (Insider.systemRules.call('getCurrentProduct').id || '').split('_')[0];

            if (productCategories.indexOf('Tekstil') > -1) {
                storageData.textileVisitedProducts.push(productId);
            } else if (productCategories.indexOf('Ev Aksesuarı') > -1) {
                storageData.homeVisitedProducts.push(productId);
            }
        }

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            storageData.purchased = (Insider.storageAccessor.userPurchased()).some(function (purchasedProduct) {
                if (storageData.textileVisitedProducts.indexOf((purchasedProduct.id || '').split('_')[0]) > -1) {
                    storageData.isPurchasedTextile = true;
                }

                if (storageData.homeVisitedProducts.indexOf((purchasedProduct.id || '').split('_')[0]) > -1) {
                    storageData.isPurchasedHome = true;
                }

                return storageData.isPurchasedHome || storageData.isPurchasedTextile;
            });
        }

        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
        });
    }, 1000);
})({});
/* OPT-52176 END */

