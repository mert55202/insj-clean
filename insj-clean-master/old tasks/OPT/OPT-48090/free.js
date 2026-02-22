/* eslint-disable strict */
/* OPT-48090 START */
(function () {
    var basketProductsName = 'ins-basket-products-OPT-48090';
    var largestSizeName = 'ins-largest-size-OPT-48090';
    var basketProducts = Insider.storage.get(basketProductsName) || [];
    var oldLargestSize = Insider.storage.get(largestSizeName) || {};
    var sizeNames = ['Prematüre', 'Yeni Doğan', 'Ay', 'Yaş'];
    var getSize = function (size) {
        var newSize = -1;

        if (size === sizeNames[0]) {
            newSize = 0;
        } else if (size === sizeNames[1]) {
            newSize = 1;
        } else if (size.indexOf(sizeNames[2]) > -1) {
            newSize = parseInt(size.split(' ')[0]);
        } else if (size.indexOf(sizeNames[3]) > -1) {
            newSize = parseInt(size.split(' ')[0]) * 12;
        }

        return newSize;
    };

    if (Insider.systemRules.call('isOnCartPage')) {
        var basketProductsIO = (insider_object.basket || {}).line_items || [];

        Insider.storage.set({
            name: basketProductsName,
            value: basketProductsIO,
            expires: 365
        });
    }

    if (Insider.systemRules.call('isOnAfterPaymentPage')) {
        var sizes = {};
        var largestSize = {
            size: -1,
            name: ''
        };
        var maxCount = 0;

        setTimeout(function () {
            basketProducts.forEach(function (basketProduct) {
                Insider.storageAccessor.userPurchased().some(function (purchasedProduct) {
                    var currentSize = getSize(basketProduct.product.size);

                    if (basketProduct.product.id === purchasedProduct.id &&
                         currentSize > -1) {
                        if (sizes[basketProduct.product.size]) {
                            sizes[basketProduct.product.size]++;
                        } else {
                            sizes[basketProduct.product.size] = basketProduct.quantity;
                        }

                        if (sizes[basketProduct.product.size] > maxCount) {
                            maxCount = sizes[basketProduct.product.size];
                            largestSize = {
                                size: currentSize,
                                name: basketProduct.product.size
                            };
                        } else if (sizes[basketProduct.product.size] === maxCount &&
                            currentSize >= largestSize.size) {
                            maxCount = sizes[basketProduct.product.size];
                            largestSize = {
                                size: currentSize,
                                name: basketProduct.product.size
                            };
                        }

                        return true;
                    }
                });
            });

            Insider.storage.set({
                name: 'ins-old-time-OPT-61233',
                value: new Date().toISOString(),
                expires: 365
            });

            Insider.storage.set({
                name: largestSizeName,
                value: largestSize.size > -1 ? largestSize : oldLargestSize,
                expires: 365
            });
        }, 1000);
    }
})({});
/* OPT-48090 END */