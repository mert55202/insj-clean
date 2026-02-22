/* OPT-42930 Start */

Insider.__external.findMostVisitedCategoryAndBrand42930 = function (config) {
    var self = {};

    self.init = functionnction () {
        self.generateStorage();
    };

    self.generateStorage = function () {
        var attributeViews = Insider.storage.get(config.storageName) || [];

        if (config.condition) {
            var isAttributePresent = false;
            var mostViewedAttribute = {
                name: '',
                viewCount: 0,
                url: ''
            };
            var categoryUrl = config.url;

            attributeViews.forEach(function (attributeView) {
                if (attributeView.name === config.attributeName) {
                    attributeView.viewCount++;
                    isAttributePresent = true;
                }

                if (attributeView.viewCount > mostViewedAttribute.viewCount) {
                    mostViewedAttribute.name = attributeView.name;
                    mostViewedAttribute.viewCount = attributeView.viewCount;
                    mostViewedAttribute.url = attributeView.url;
                }
            });

            if (!isAttributePresent) {
                attributeViews.push({
                    name: config.attributeName,
                    viewCount: 1,
                    url: categoryUrl
                });

                if (mostViewedAttribute.viewCount === 0) {
                    mostViewedAttribute.name = config.attributeName;
                    mostViewedAttribute.viewCount = 1;
                    mostViewedAttribute.url = categoryUrl;
                }
            }

            Insider.storage.set({
                name: config.storageName,
                value: attributeViews,
                expires: 30
            });

            Insider.storage.set({
                name: config.mostVisitedStorageName,
                value: mostViewedAttribute,
                expires: 30
            });
        }
    };

    self.init();
};

var categoriesList = Insider.systemRules.call('getCategories');
var firstCategory = categoriesList[0] === 'Nz' ? categoriesList[1] || '' : categoriesList[0] || '';

Insider.__external.findMostVisitedCategoryAndBrand42930({
    storageName: 'ins-category-page-views-OPT42930',
    condition: (Insider.systemRules.call('isOnCategoryPage') && (firstCategory !== 'Au' && firstCategory !== 'Nz' &&
        firstCategory !== 'Sale') && (Insider.utils.getDataFromDataLayer('pageType') !== 'fontis_brands')),
    url: 'https://' + Insider.fns.parseURL().host + '/nz/' +
        ((Insider.utils.getDataFromDataLayer('categoryAttributes') || {}).url_path || '').split('/')[0] || '', /* OPT-78254 */
    attributeName: firstCategory,
    mostVisitedStorageName: 'ins-most-viewed-category-info-OPT42930'
});

Insider.__external.findMostVisitedCategoryAndBrand42930({
    storageName: 'ins-brand-page-views-OPT42930',
    condition: (Insider.utils.getDataFromDataLayer('pageType') === ('fontis_brands') &&
        Insider.fns.parseURL().rawHref !== 'https://hypedc.com/nz/brands'),
    url: Insider.dom('.img-responsive.icon-brand:first').parent().attr('href') || '',
    attributeName: categoriesList[0],
    mostVisitedStorageName: 'ins-most-viewed-brand-info-OPT42930'
});

(Insider.__external.findMostVisitedProduct42930 = function () {
    var self = {};

    self.init = function () {
        self.generateStorage();
    };

    self.generateStorage = function () {
        var storageName = 'ins-product-page-views-OPT42930';
        var productViews = Insider.storage.get(storageName) || [];

        if (Insider.systemRules.call('isOnProductPage')) {
            var productName = decodeURIComponent(Insider.systemRules.call('getCurrentProduct').name);
            var mostViewedProductStorageName = 'ins-most-viewed-product-info-OPT42930';
            var isProductPresent = false;
            var mostViewedProduct = {
                name: '',
                viewCount: 0,
                brandName: '',
                brandUrl: '',
                categoryName: '',
                categoryUrl: ''
            };

            productViews.forEach(function (productView) {
                if (productView.name === productName) {
                    productView.viewCount++;
                    isProductPresent = true;
                }

                if (productView.viewCount > mostViewedProduct.viewCount) {
                    mostViewedProduct.name = productView.name;
                    mostViewedProduct.viewCount = productView.viewCount;
                    mostViewedProduct.productUrl = productView.productUrl;
                    mostViewedProduct.categoryName = productView.categoryName;
                    mostViewedProduct.categoryUrl = productView.categoryUrl;
                    mostViewedProduct.brandName = productView.brandName;
                    mostViewedProduct.brandUrl = productView.brandUrl;
                }
            });

            if (!isProductPresent) {
                var brandNameSelector = '.img-responsive.icon-brand:first';
                var brandUrl = Insider.dom(brandNameSelector).parent().attr('href') || '';
                var categoryName = Insider.systemRules.call('getProductCategories')[0];
                var locationPrefix = Insider.fns.parseURL().pathname.split('/')[1] || '';
                var hostUrl = Insider.fns.parseURL().host;
                var categoryUrl = 'https://' + hostUrl + '/' + locationPrefix + '/' + categoryName.toLowerCase();
                var brandName = Insider.dom(brandNameSelector).attr('alt').split(' ') || '';

                brandName.pop();
                brandName = brandName.join(' ');

                productViews.push({
                    name: productName,
                    viewCount: 1,
                    brandName: brandName,
                    brandUrl: brandUrl,
                    categoryName: categoryName,
                    categoryUrl: categoryUrl
                });

                if (mostViewedProduct.viewCount === 0) {
                    mostViewedProduct.name = productName;
                    mostViewedProduct.viewCount = 1;
                    mostViewedProduct.brandName = brandName;
                    mostViewedProduct.brandUrl = brandUrl;
                    mostViewedProduct.categoryName = categoryName;
                    mostViewedProduct.categoryUrl = categoryUrl;
                }
            }

            Insider.storage.set({
                name: storageName,
                value: productViews,
                expires: 30
            });

            Insider.storage.set({
                name: mostViewedProductStorageName,
                value: mostViewedProduct,
                expires: 30
            });
        }
    };

    self.init();
})({});

(Insider.__external.findMostPurchasedProducts42930 = function () {
    var self = {};

    self.init = function () {
        self.generateStorage();
    };

    self.generateStorage = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            var lastPurchasedProductsStorageName = 'ins-last-products-added-to-cart-OPT42930';
            var mostPurchasedProductsInfoStorageName = 'ins-most-purchased-products-info-OPT42930';
            var mostPurchasedProducts = Insider.storage.get(mostPurchasedProductsInfoStorageName) || [];
            var lastPurchasedProducts = Insider.storage.get(lastPurchasedProductsStorageName) || [];
            var bestSellerProduct = {
                name: '',
                purchaseCount: 0,
                categoryName: '',
                categoryUrl: '',
                brandName: ''
            };

            lastPurchasedProducts.forEach(function (lastPurchasedProduct) {
                var isProductBoughtBefore = false;

                mostPurchasedProducts.forEach(function (mostPurchasedProduct) {
                    if (lastPurchasedProduct.name === mostPurchasedProduct.name) {
                        isProductBoughtBefore = true;
                        mostPurchasedProduct.purchaseCount = mostPurchasedProduct.purchaseCount +
                            lastPurchasedProduct.quantity;
                    }
                });

                if (!isProductBoughtBefore) {
                    mostPurchasedProducts.push({
                        name: lastPurchasedProduct.name,
                        purchaseCount: lastPurchasedProduct.quantity,
                        categoryName: lastPurchasedProduct.categoryName,
                        categoryUrl: lastPurchasedProduct.categoryUrl,
                        brandName: lastPurchasedProduct.brandName
                    });
                }
            });

            mostPurchasedProducts.forEach(function (mostPurchasedProduct) {
                if (mostPurchasedProduct.purchaseCount > bestSellerProduct.purchaseCount) {
                    bestSellerProduct.name = mostPurchasedProduct.name;
                    bestSellerProduct.purchaseCount = mostPurchasedProduct.purchaseCount;
                    bestSellerProduct.categoryName = mostPurchasedProduct.categoryName;
                    bestSellerProduct.categoryUrl = mostPurchasedProduct.categoryUrl;
                    bestSellerProduct.brandName = mostPurchasedProduct.brandName;
                }
            });

            Insider.storage.set({
                name: mostPurchasedProductsInfoStorageName,
                value: mostPurchasedProducts,
                expires: 30
            });

            Insider.storage.set({
                name: 'ins-best-seller-product-OPT42930',
                value: bestSellerProduct,
                expires: 30
            });
        }
    };

    self.init();
})({});

(Insider.__external.lastPurchasedProducts42930 = function () {
    var self = {};

    self.init = function () {
        self.generateStorage();
    };

    self.generateStorage = function () {
        if (Insider.fns.parseURL().rawHref === 'https://hypedc.com/nz/checkout/onepage') {
            var purchasedProducts = [];
            var cartItems = Insider.utils.getDataFromDataLayer('cartItems');
            var storageName = 'ins-last-products-added-to-cart-OPT42930';

            cartItems.forEach(function (cartItem) {
                var categoryName = cartItem.category.split('/')[1] || '';
                var purchasedProduct = {
                    name: cartItem.name,
                    brandName: cartItem.brand,
                    categoryName: categoryName,
                    categoryUrl: 'https://hypedc.com/nz/' + categoryName.toLowerCase(),
                    quantity: cartItem.quantity
                };

                purchasedProducts.push(purchasedProduct);
            });

            Insider.storage.set({
                name: storageName,
                value: purchasedProducts,
                expires: 30
            });
        }
    };

    self.init();
})({});

/* OPT-42930 End */

Insider.__external.sendCustomGoal = function (builderId, goalId, checkGoalExistence) {
    var goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
    var variationId = Insider.campaign.userSegment.get()[builderId];
    var storageNameOfGoal = 'sp-goal-' + variationId + '-' + goalId;

    if (typeof goalOfCamp === 'undefined' ||
        (checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
        return false;
    }
    goalOfCamp.goalList[0]['selectorString'] = 'true';
    Insider.goalBuilder.addGoalTracking();
};

/* OPT-61394 Start */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var locationConfig = ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId)
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).variationId)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-61394 End */

/* OPT-107780 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};
/* OPT-107780 END */