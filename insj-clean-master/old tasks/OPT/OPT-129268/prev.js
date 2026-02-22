var builderId = 228;
var variationId = spApi.userSegments[builderId];
var closedStorageName = 'ins-campaign-closed-' + variationId;
var lastVisitedProductsStorageName = 'ins-last-visited-products';
var lastVisitedProducts = JSON.parse(spApi.storageData(lastVisitedProductsStorageName) || '[]');

/* OPT-20133 Start */
/*
if (spApi.isOnCartPage() && !spApi.storageData(closedStorageName) && spApi.getCartCount() === 0) {
    (function (self) {
        var campaign = spApi.getCamp(variationId).camp;
        var partnerId = '10002040';
        var currency = spApi.getCurrency();
        var maxProductCount = 3;

        self.init = function () {
            if (campaign && spApi.checkCampaignLanguage(campaign)) {
                self.getPredictiveProducts(self.checkCampaign);
            }
        };

        self.getPredictiveProducts = function (callback) {
            sQuery.ajax({
                url: self.generateEndpoint(),
                success: function (response) {
                    if (typeof callback === 'function') {
                        callback(self.mapPredictiveProducts(response.data || []));
                    }
                }
            });
        };

        self.generateEndpoint = function () {
            var productIds = lastVisitedProducts.map(function (product) {
                return product.id;
            });

            return 'https://recommendation.api.useinsider.com/' + partnerId + '/' + spApi.getLocale() +
                '/most/viewed/partner' + '?details=true&size=10&currency=' + currency +
                '&filter=[item_id][=][' + productIds.join('||') + ']';
        };

        self.mapPredictiveProducts = function (products) {
            var mappedProducts = {};

            sQuery.each(products, function (index, product) {
                mappedProducts[product.item_id] = product;
            });

            return mappedProducts;
        };

        self.checkCampaign = function (predictiveProducts) {
            self.updateLastVisitedProducts(predictiveProducts);

            if (lastVisitedProducts.length > 0) {
                spApi.showCustomCamp(campaign);
            }
        };

        self.updateLastVisitedProducts = function (predictiveProducts) {
            lastVisitedProducts = lastVisitedProducts.filter(function (product) {
                return predictiveProducts[product.id] && predictiveProducts[product.id].in_stock > 0;
            }).map(function (product) {
                return self.updateProductPrices(product, predictiveProducts[product.id]);
            }).slice(0, maxProductCount);

            spApi.storageData(lastVisitedProductsStorageName, lastVisitedProducts);
        };

        self.updateProductPrices = function (product, predictiveProduct) {
            var price = (predictiveProduct.price || {})[currency];
            var originalPrice = (predictiveProduct.original_price || {})[currency];

            if (price && originalPrice) {
                product.price = price;
                product.originalPrice = originalPrice;
                product.img = predictiveProduct.image_url;
                product.url = predictiveProduct.url;
            }

            return product;
        };

        self.init();
    }({}));*/
if (spApi.isOnCartPage() && document.referrer.indexOf('/shop/cart/cart.aspx') === -1) {
    var paidProducts = spApi.getPaidProducts();
    var startIndex = paidProducts.length > 3 ? paidProducts.length - 3 : 0;
    var cartProducts = paidProducts.slice(startIndex, 3);

    sQuery.each(cartProducts, function (index, lastAddedProduct) {
        var isProductInStorage = lastVisitedProducts.some(function (product) {
            return product.id === lastAddedProduct.id;
        });

        if (!isProductInStorage) {
            lastVisitedProducts.unshift(lastAddedProduct);

            if (lastVisitedProducts.length > 3) {
                lastVisitedProducts.pop();
            }

            spApi.storageData(lastVisitedProductsStorageName, lastVisitedProducts);
        }
    });
    /* OPT-20133 End */
} else if (spApi.isOnAfterPaymentPage()) {
    spApi.storageData(lastVisitedProductsStorageName, []);
}

spApi.isOnCartPage() && !spApi.storageData(closedStorageName) &&
    spApi.getCartCount() === 0 && lastVisitedProducts.length > 0;