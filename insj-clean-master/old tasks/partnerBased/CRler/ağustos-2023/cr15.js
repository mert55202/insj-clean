/* OPT-56281 START */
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
/* OPT-56281 END */

/* OPT-58388 START */
(function (self) {
    var conditionList = [{
        properties: ['product_family'],
        values: ['AF1'],
        type: 'contains'
    },
    {
        properties: ['product_family'],
        values: ['BRA'],
        type: 'contains'
    },
    {
        properties: ['product_family'],
        values: ['AM'],
        type: 'contains'
    },
    {
        properties: ['cats'],
        values: ['Kadın'],
        type: 'contains'
    },
    {
        properties: ['cats'],
        values: ['Erkek'],
        type: 'contains'
    },
    {
        properties: ['cats', 'cats'],
        values: ['Çocuk', 'Ayakkabı'],
        type: 'contains'
    },
    {
        properties: ['name'],
        values: ['Galatasaray'],
        type: 'contains'
    },
    {
        properties: ['name'],
        values: ['Fenerbah%C3%A7e'],
        type: 'contains'
    },
    {
        properties: ['name'],
        values: ['Be%C5%9Fikta%C5%9F'],
        type: 'contains'
    },
    {
        properties: ['brand', 'type'],
        values: ['Nike', 'Koşu'],
        type: 'is'
    },
    {
        properties: ['brand', 'cats'],
        values: ['Nike', 'Giyim'],
        type: 'contains'
    },
    {
        properties: ['brand', 'cats'],
        values: ['Nike', 'Spor Ayakkabı'],
        type: 'contains'
    },
    {
        properties: ['brand', 'type'],
        values: ['Nike', 'Futbol'],
        type: 'is'
    },
    {
        properties: ['brand', 'type'],
        values: ['Nike', 'Basketbol'],
        type: 'is'
    }];
    var storageNames = {
        visitedProduct: 'ins-ziyaret-edilen-urunler-58388',
        visitedCategory: 'ins-ziyaret-edilen-kategoriler-58388',
        cartProduct: 'ins-sepete-eklenen-urunler-58388',
        purchasedProduct: 'ins-satin-alinan-urunler-58388',
        order: 'ins-siparisler-58388'
    };

    self.init = function () {
        self.setData();
    };

    self.setData = function () {
        if (Insider.systemRules.call('isOnProductPage')) {
            setTimeout(() => {
                /* OPT-134188 START */
                const insiderObjectProduct = (insider_object || {}).product || {};
                const productData = Insider.fns.assign({
                    brand: insiderObjectProduct.brand || '',
                    product_family: insiderObjectProduct.product_family || '',
                    type: (((Insider.utils.getDataFromDataLayer('ecommerce').detail || {}).products || {})[0] || {})
                        .dimension9 || ''
                }, Insider.systemRules.call('getCurrentProduct'));
                /* OPT-134188 END */

                if (self.checkAvailability(productData)) {
                    self.setStorage(storageNames.visitedProduct, productData);

                    Insider.eventManager.once('cart:amount:update.58388', function () {
                        self.setStorage(storageNames.cartProduct, productData);
                    });
                }
            }, 1000);
        } else if (Insider.systemRules.call('isOnCategoryPage')) {
            var categoryData = {
                id: window.location.href,
                categories: Insider.systemRules.getCategories()
                    .concat(Insider.utils.getDataFromDataLayer('cd_pageCategory'))
            };

            self.setStorage(storageNames.visitedCategory, categoryData);
        } else if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            var cartProduct = Insider.storage.localStorage.get(storageNames.cartProduct) || [];
            var paidProducts = Insider.storageAccessor.paidProducts();

            cartProduct.forEach(function (product) {
                var isPurchased = paidProducts.some(function (paidProduct) {
                    return paidProduct.id === product.id && paidProduct.price === product.price &&
                        paidProduct.quantity === product.quantity;
                });

                if (isPurchased) {
                    self.setStorage(storageNames.purchasedProduct, product);
                }
            });

            var totalCartAmount = Insider.storageAccessor.totalCartAmount();
            var totalQuantity = Insider.storageAccessor.cartProductList().totalQuantity || 0;

            self.setStorage(storageNames.order, {
                orderId: Insider.utils.generateProductId(totalCartAmount * totalCartAmount),
                totalAmount: totalCartAmount,
                totalQuantity: totalQuantity
            });
        }
    };

    self.checkAvailability = function (pageData) {
        return conditionList.some(function (condition) {
            return !condition.properties.some(function (property, index) {
                if (condition.type === 'is') {
                    return condition.values[index] !== pageData[property];
                } else if (condition.type === 'contains') {
                    return (pageData[property] || []).indexOf(condition.values[index]) === -1;
                }

                return true;
            });
        });
    };

    self.setStorage = function (name, data) {
        var storageValue = Insider.storage.localStorage.get(name) || [];
        var isInStorage = storageValue.some(function (item) {
            if (data.id && (item.id === data.id)) {
                /* OPT-64821 */
                item.time = Insider.dateHelper.now();
                item.count++;

                return true;
            }

            return false;
        });

        if (!isInStorage) {
            data.time = Insider.dateHelper.now();
            data.count = 0;

            storageValue.push(data);
        }

        Insider.storage.localStorage.set({
            name: name,
            value: storageValue,
            expires: 180
        });
    };

    self.init();
})({});
/* OPT-58388 END */

/* OPT-70168 START */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var camp = Insider.campaign.get(variationId) || {};
        var ps = camp.pageSettings || camp.ps || {};
        var locationConfig = ps.locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId) ?
        changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).vi) :
        changeLocation(activeVariationId);

    return true;
};
/* OPT-70168 END */

/* OPT-90223 START */
(function (self) {
    self.changePayloadDrParameter = function (callback) {
        var oldOpen = XMLHttpRequest.prototype.open;

        XMLHttpRequest.prototype.open = function (method, url) {
            this.addEventListener('readystatechange', function () {
                if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                    && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                    callback(url, method, this.response);
                }
            });
            oldOpen.apply(this, arguments);

            var send = this.send;

            this.send = function () {
                if (url.indexOf('collect?v') > -1 && url.indexOf('dr') > -1) {
                    var urlFirstPart = url.split('dr=')[0] + 'dr=';
                    var urlSecondPart = url.split('dr=')[1].split('&').slice(1).join('&');
                    var drParameter = url.split('dr=')[1].split('&')[0];

                    if (drParameter.indexOf('barcin') === -1) {
                        url = urlFirstPart + encodeURIComponent('https://www.barcin.com/') + '&' + urlSecondPart;

                        self.sendGAEvent(url);

                        return;
                    }
                }

                return send.apply(this, arguments);
            };
        };
    };

    self.sendGAEvent = function (newUrl) {
        Insider.request.post({
            url: newUrl
        });
    };

    self.changePayloadDrParameter();
})({});
/* OPT-90223 END */

/* OPT-103511 START */
(function (self) {
    'use strict';

    var isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var storageName = 'ins-visited-categories-opt103511';
    var brandNames = [
        'Nike', 'Adidas', 'Puma', 'Columbia', 'New Balance', 'Skechers',
        'Asics', 'Vans', 'Converse', 'Crocs', 'Timberland', 'Salomon'
    ];
    var currentBrandFromIO = (Insider.utils.getDataFromIO('page', 'breadcrumb', [])[0] || '');
    var pathname = Insider.fns.parseURL().pathname;

    var attributes = Insider.storage.localStorage.get(storageName) ||
    {
        futbol: false,
        basketbol: false,
        gunluk: false,
        visited_x_brand: ''
    };

    self.updateAttributes = function () {
        var isUpdated = true;

        switch (true) {
            case isOnCategoryPage && pathname.indexOf('futbol') > -1:
                attributes.futbol = true;
                break;

            case isOnCategoryPage && pathname.indexOf('basketbol') > -1:
                attributes.basketbol = true;
                break;

            case isOnCategoryPage && pathname.indexOf('gunluk') > -1:
                attributes.gunluk = true;
                break;

            case brandNames.indexOf(currentBrandFromIO) > -1:
                attributes.visited_x_brand = currentBrandFromIO;
                break;

            default:
                isUpdated = false;
                break;
        }

        isUpdated && self.setStorage();
    };

    self.setStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: attributes,
            expires: 365
        });
    };

    self.updateAttributes();
})({});
/* OPT-103511 END */