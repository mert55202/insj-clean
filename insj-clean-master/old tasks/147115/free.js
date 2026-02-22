/* OPT-10997 START */
spApi.ajaxListener = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200) {
                if (typeof callback === 'function') {
                    try {
                        callback(url, this.responseText, method);
                    } catch (error) {
                        spApi.conLog('Something is crashed, Event:' + error);
                    }
                }
            }
        });
    };
};
/* OPT-10997 END */

/* OPT-10909 Start */
spApi.boughtFromCategory = function (category, subCategory) {
    var visitedProductReceived = false;
    var storageDataName = 'ins-last-visited-product-categories';

    if (spApi.isOnProductPage()) {
        var getProductCategories = spApi.getProductCategories();
        var productCategory = getProductCategories[0];
        var productSubCategory = getProductCategories[2];
        var productPaidWithWebPush = spApi.hasParameter('web_push');

        if (productPaidWithWebPush || (productCategory === category && productSubCategory === subCategory)) {
            var productId = '';
            var cartAddedProductCategoryArray = JSON.parse(spApi.storageData(storageDataName) || '[]');

            sQuery(document).off('click.insAddToCart', '.js-add-basket').on('click.insAddToCart', '.js-add-basket',
                function () {
                    if (sQuery('.product-variant__item-options .size-list-wrapper .size-list .size-item.is-select')
                        .exists() && !sQuery('.product-basket__error:visible').exists()) {
                        productId = (sQuery('.product-add-basket__button').data('pk') || '').toString();

                        cartAddedProductCategoryArray.push({
                            productId: productId,
                            productCategory: productCategory,
                            productSubCategory: productSubCategory,
                            productPaidWithWebPush: productPaidWithWebPush
                        });

                        spApi.storageData(storageDataName, cartAddedProductCategoryArray);
                    }
                });
        }
    } else if (spApi.isOnAfterPaymentPage()) {
        var paidProducts = JSON.parse(spApi.storageData('paid-products') || '[]');
        var cartAddedProductCategories = JSON.parse(spApi.storageData(storageDataName) || '[]');

        paidProducts.filter(function (currentProduct) {
            cartAddedProductCategories.filter(function (currentCategory) {
                if (currentProduct.id === currentCategory.productId && ((currentCategory.productPaidWithWebPush &&
                    category === '' && subCategory === '') || currentCategory.productCategory === category &&
                    (currentCategory.productSubCategory === subCategory ||
                        currentCategory.productSubCategory === ''))) {
                    visitedProductReceived = true;
                }
            });
        });
    }

    return visitedProductReceived;
};
/* OPT-10909 End */

/* OPT-10632 START */
spApi.getLastPurchasedProductValue = function (attribute) {
    if (spApi.isOnAfterPaymentPage()) {
        return (JSON.parse(spApi.storageData('paid-products') || '[]').pop() || {})[attribute];
    }
};

spApi.getLeftInCartProductValue = function (attribute) {
    if (spApi.isOnCartPage()) {
        return (spApi.getCartProductStorage().shift() || {})[attribute];
    }
};
/* OPT-10632 END */

/* OPT-15696 START*/
spApi.checkIfCampaignIsSeen = function(variationId) {
    var storageName = 'sp-camp-' + variationId;
    var storage = spApi.storageData(storageName);

    return !!storage;
};
/* OPT-15696 END*/

/* OPT-15867 START*/
spApi.sendCustomGoal = function (builderId, goalId) {
    var goalOfCamp = spApi.personalizationCamps[builderId]['goalBuilderList'][goalId];
 
    if (typeof goalOfCamp === 'undefined') {
        return false;
    }
    if (goalOfCamp.type === 'rules') {
        goalOfCamp.goalList[0]['selectorString'] = "true";
 
        spApi.addGoalTracking(true);
    }
};
/* OPT-15867 END*/

/* OPT-116428 START*/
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
/* OPT-116428 END*/

/* OPT-96276 START */
(function () {
    if (Insider.systemRules.call('isOnProductPage')) {
        var storageName = 'insiderVersusData';
        var versusData = Insider.storage.localStorage.get(storageName) || {};
        var language = Insider.systemRules.call('getLang');
        var productVariants = Insider.systemRules.call('getCurrentProduct').variants;
        var filteredVersusData = {};

        filteredVersusData[language] = (versusData[language] || []).filter(function (product) {
            return productVariants.indexOf(product.id) === -1;
        });

        Insider.storage.localStorage.set({
            name: storageName,
            value: filteredVersusData,
            expires: 30
        });
    }
})({});
/* OPT-96276 END */

/* OPT-100641 START */
(function () {
    var storageName = 'ins-add-to-cart-group-code-opt-99338';
    var storageData = Insider.storage.localStorage.get(storageName) || {};

    if (Insider.systemRules.call('isOnProductPage')) {
        var currentProduct = Insider.systemRules.call('getCurrentProduct');
        var insSrProductId = JSON.parse(Insider.fns.decode(Insider.fns.getParameter('ins_sr') || '') || '{}')
            .productId || '';
        var referredStorage = Insider.storage.localStorage.get('ins-referred-products') || [];

        var referredProducts = referredStorage.reduce(function (accumulator, product) {
            accumulator[(product || {}).productId] = product;

            return accumulator;
        }, {});

        if (currentProduct.id && currentProduct.groupcode) {
            if (insSrProductId || referredProducts[currentProduct.id]) {
                storageData.groupCode = currentProduct.groupcode;

                var newReferredProduct = referredProducts[insSrProductId] || referredProducts[currentProduct.id];

                newReferredProduct.productId = currentProduct.id;

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: {
                        groupCode: currentProduct.groupcode,
                        productCampaignInformation: newReferredProduct
                    },
                });
            }

            if (storageData.groupCode === currentProduct.groupcode &&
            Object.keys(referredProducts).indexOf(currentProduct.id) === -1 &&
            Insider.storage.localStorage.get('ins-referred-products')) {

                storageData.productCampaignInformation.productId = currentProduct.id;

                referredStorage.push(storageData.productCampaignInformation);

                Insider.storage.localStorage.set({
                    name: 'ins-referred-products',
                    value: referredStorage
                });
            }
        }
    }
})({});
/* OPT-100641 END */

/* OPT-106276 START */
(function () {
    'use strict';

    Insider.eventManager.once('cart:count:update.106276', function (event, details) {
        if (details.isAddedToCart && details.product) {
            Insider.storage.localStorage.set({
                name: 'ins-cart-abandonment-attributes-106276',
                value: {
                    last_item_added_to_cart_name: decodeURIComponent(details.product.name),
                    last_item_added_to_cart_url: details.product.url,
                    last_item_added_to_cart_img: (details.product.img.split('?')[0] || '')
                },
                expires: 90
            });

            setTimeout(function () {
                Insider.initializeHitAPI();
            }, 250);
        }
    });
})({});
/* OPT-106276 END */

/* OPT-115782 START */
(function () {
    'use strict';

    var boxItemSelector = Insider.browser.isMobile() ? '.ins-mobile-web-smart-recommender-inner-box a' :
        '.ins-web-smart-recommender-inner-box a';

    Insider.fns.onElementLoaded(boxItemSelector, function () {
        setTimeout(function () {
            Insider.dom(boxItemSelector).accessNodes(function (node) {
                var newLink = Insider.dom(node).attr('href').replace('#', '&');

                Insider.dom(node).attr('href', newLink);
            });
        }, 1000);
    }).listen();
})({});
/* OPT-115782 END */

/* OPT-119506 START */
(function () {
    'use strict';

    var ruleIds = [1361, 1362, 1363];

    ruleIds.forEach(function (ruleId) {
        Insider.fns.eval((Insider.rules[ruleId] || {}).test);
    });
})({});
/* OPT-119506 END */

/* OPT-119762 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (data) {
        function handler() {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, this.responseText, data);
            }
        }

        this.removeEventListener('readystatechange', handler);
        this.addEventListener('readystatechange', handler.bind(this));

        oldSend.apply(this, arguments);
    };
};

(function (self) {
    'use strict';

    var removedProduct = {};
    var cartProductList = [];
    var productQuantity = 1;

    self.checkRemovedProductEvents = function () {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            var productInfo;

            Insider.__external.ajaxListener(function (url, response, data) {
                if (url.indexOf('/baskets/basket') > -1 && data !== 'null') {
                    productInfo = data && self.checkValidJSON(data) && Insider.fns.parse(data) || {};

                    cartProductList = Insider.storageAccessor.cartProductList().productList || [];
                    productQuantity = productInfo.quantity;
                }

                if (url.indexOf('/insert') > -1 && data !== 'null') {
                    productInfo = data && self.checkValidJSON(data) && Insider.fns.parse(data) || {};

                    cartProductList.some(function (product) {
                        (productInfo.events || []).some(function (event) {
                            if (productQuantity === 0 && (event.event_name === 'item_removed_from_cart') &&
                            product.id === (((productInfo.events || [])[0]).event_params || {}).pid || '') {
                                removedProduct = product;

                                self.updateRemovedProducts();

                                return true;
                            }
                        });
                    });
                }
            });
        } else {
            Insider.logger.log('ajaxListener is not a function');
        }
    };

    self.checkValidJSON = function (data) {
        return /^[\],:{}\s]*$/.test(data.replace(/\\["\\\/bfnrtu]/g, '@').
            replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g, ']').
            replace(/(?:^|:|,)(?:\s*\[)+/g, ''));
    };

    self.updateRemovedProducts = function () {
        var language = Insider.systemRules.call('getLang');
        var removedStorageName = 'ins-removed-products-119762';
        var removedProductsObject = Insider.storage.localStorage.get(removedStorageName) || {};

        if (removedProductsObject[language]) {
            removedProductsObject[language] = removedProductsObject[language].filter(function (productObject) {
                return productObject.id !== removedProduct.id;
            });

            removedProductsObject[language].push(removedProduct);
        } else {
            removedProductsObject[language] = [];
            removedProductsObject[language].push(removedProduct);
        }

        Insider.storage.localStorage.set({
            name: removedStorageName,
            value: removedProductsObject,
            expires: 30
        });
    };

    self.checkRemovedProductEvents();
})({});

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

    Insider.campaign.isControlGroup(activeVariationId)
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).vi)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-119762 END */

/* OPT-120572 START */
(function () {
    var builderId = Insider.browser.isMobile() ? 1771 : 1772;

    Insider.__external['currentSubCategory' + builderId] = {
        subCategories: {
            'Ladies > CASUAL TOPS': 'Ladies > DENIM %26 CASUAL BTM',
            'Ladies > THE EDIT TRS & OW': 'Ladies > CASUAL TOPS',
            'Ladies > DENIM & CASUAL BTM': 'Ladies > CASUAL TOPS',
            'Ladies > HOLIDAY': 'Ladies > DENIM %26 CASUAL BTM',
            'Lingerie > BRAS': 'Lingerie KNICKERS',
            'Lingerie > SLEEPWEAR': 'Lingerie KNICKERS',
        }
    };

    Insider.request.get({
        url: 'https://recommendation.api.useinsider.com/10002773/tr_TR/user/16831195026428352c05903.21c6b0da?details=true&size=10&currency=TRY&filter=[item_id][=][' + Insider.systemRules.call('getCurrentProduct').id + ']&',
        success: function (payload) {
            Insider.__external['currentSubCategory' + builderId].currentCategory =
                ((((payload || {}).data || [])[0] || {}).product_attributes || {}).subcategory || ''; /* OPT-121640 */
        },
        parse: true,
    });
})({});
/* OPT-120572 END */

/* OPT-127110 START */
(function () {
    var builderId = Insider.browser.isMobile() ? 2366 : 2365;

    Insider.__external['currentSubCategory' + builderId] = {
        subCategories: {
            'Men > MENS SOCKS': [
                'Men > MENS UNDERWEAR'
            ],
            'Men > MENS NIGHTWEAR': [
                'Men > MENS UNDERWEAR'
            ],
            'Lingerie > SHAPE VEST THERMAL': [
                'Lingerie KNICKERS',
                'Lingerie > BRAS'
            ],
            'Lingerie > BRAS': [
                'Lingerie KNICKERS'
            ],
            'Lingerie > SLEEPWEAR': [
                'Lingerie KNICKERS',
                'Lingerie > BRAS'
            ],
            'Lingerie > HOSIERY': [
                'Lingerie KNICKERS',
                'Lingerie > BRAS'
            ],
            'Lingerie > COLLECTION': [
                'Lingerie KNICKERS',
            ],
            'Cosmetics > OB BEAUTY SINGLES': [
                'Lingerie KNICKERS',
                'Lingerie > BRAS'
            ],
            'Ladies > PER UNA': [
                'Ladies > CASUAL TOPS',
                'Ladies > DENIM %26 CASUAL BTM',
                'Ladies > THE EDIT TRS %26 OW',
                'Ladies > THE EDIT TOPS'
            ],
            'Ladies > DENIM & CASUAL BTM': [
                'Ladies > CASUAL TOPS',
                'Ladies > THE EDIT TRS %26 OW',
                'Ladies > THE EDIT TOPS',
                'Ladies > HOLIDAY'
            ],
            'Ladies > HOLIDAY': [
                'Ladies > CASUAL TOPS',
                'Ladies > THE EDIT TRS %26 OW'
            ],
            'Ladies > THE EDIT TRS & OW': [
                'Ladies > CASUAL TOPS',
                'Ladies > DENIM %26 CASUAL BTM',
                'Ladies > THE EDIT TOPS',
                'Ladies > HOLIDAY'
            ],
            'Ladies > THE EDIT TOPS': [
                'Ladies > CASUAL TOPS',
                'Ladies > DENIM %26 CASUAL BTM',
                'Ladies > THE EDIT TRS %26 OW',
                'Ladies > HOLIDAY'
            ],
            'Ladies > CASUAL DRESSES': [
                'Ladies > CASUAL TOPS',
                'Ladies > DENIM %26 CASUAL BTM',
                'Ladies > HOLIDAY'
            ],
            'Ladies > CASUAL TOPS': [
                'Ladies > DENIM %26 CASUAL BTM',
                'Ladies > THE EDIT TRS %26 OW',
                'Ladies > THE EDIT TOPS',
                'Ladies > HOLIDAY'
            ],
            'Ladies > KNITWEAR': [
                'Ladies > DENIM %26 CASUAL BTM'
            ],
            'Lingerie > KNICKERS': [
                'Lingerie > BRAS'
            ],
            'Children > BABY ESSENTIALS': [
                'Children > Baby Daywear'
            ],
            'Men > MENS JERSEY': [
                'Men > MWCas Trs%26Denim'
            ],
            'Men > MENS CASUAL SHIRTS': [
                'Men > MWCas Trs%26Denim',
                'Men > MENS JERSEY'
            ],
            'Men > MWCas Trs&Denim': [
                'Men > MENS JERSEY'
            ],
            'Men > MENS UNDERWEAR': [
                'Men > MENS NIGHTWEAR',
                'Men > MENS SOCKS'
            ],
        }
    };

    Insider.request.get({
        url: 'https://recommendation.api.useinsider.com/10002773/tr_TR/user/16831195026428352c05903.21c6b0da?details=true&size=10&currency=TRY&filter=[item_id][=][' + Insider.systemRules.call('getCurrentProduct').id + ']&',
        success: function (payload) {
            Insider.__external['currentSubCategory' + builderId].currentCategory =
                ((((payload || {}).data || [])[0] || {}).product_attributes || {}).subcategory || '';
        },
        parse: true,
    });
})({});
/* OPT-127110 END */

/* OPT-134109 START */
(function () {
    var storageName = 'ins-is-coupon-code-applied-134109';

    if (Insider.fns.isFunction(Insider.__external.ajaxListener) && Insider.systemRules.call('isOnCartPage')) {
        Insider.__external.ajaxListener(function (url, response, data) {
            if (url.indexOf('/baskets/basket') > -1) {
                if (data.indexOf('remove_voucher_code') > -1) {
                    Insider.storage.localStorage.remove(storageName);
                } else if (data.indexOf('voucher_code') > -1) {
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: true,
                        expires: Insider.dateHelper.ONE_YEAR_AS_DAY
                    });
                }
            }
        });
    } else {
        Insider.logger.log('Insider.__external.ajaxListener is not a function');
    }
})({});
/* OPT-134109 END */

/* OPT-134441 START */
(function () {
    var builderId = Insider.browser.isMobile() ? 2366 : 2365;

    Insider.__external['currentSubCategory' + builderId] = {
        subCategories: {
            'MENS SOCKS': [
                'MENS UNDERWEAR'
            ],
            'MENS NIGHTWEAR': [
                'MENS UNDERWEAR'
            ],
            'SHAPE VEST THERMAL': [
                'KNICKERS',
                'BRAS'
            ],
            'BRAS': [
                'KNICKERS'
            ],
            'SLEEPWEAR': [
                'KNICKERS',
                'BRAS'
            ],
            'HOSIERY': [
                'KNICKERS',
                'BRAS'
            ],
            'COLLECTION': [
                'KNICKERS',
            ],
            'OB BEAUTY SINGLES': [
                'KNICKERS',
                'BRAS'
            ],
            'PER UNA': [
                'CASUAL TOPS',
                'DENIM %26 CASUAL BTM',
                'THE EDIT TRS %26 OW',
                'THE EDIT TOPS'
            ],
            'DENIM & CASUAL BTM': [
                'CASUAL TOPS',
                'THE EDIT TRS %26 OW',
                'THE EDIT TOPS',
                'HOLIDAY'
            ],
            'HOLIDAY': [
                'CASUAL TOPS',
                'THE EDIT TRS %26 OW'
            ],
            'THE EDIT TRS & OW': [
                'CASUAL TOPS',
                'DENIM %26 CASUAL BTM',
                'THE EDIT TOPS',
                'HOLIDAY'
            ],
            'THE EDIT TOPS': [
                'CASUAL TOPS',
                'DENIM %26 CASUAL BTM',
                'THE EDIT TRS %26 OW',
                'HOLIDAY'
            ],
            'CASUAL DRESSES': [
                'CASUAL TOPS',
                'DENIM %26 CASUAL BTM',
                'HOLIDAY'
            ],
            'CASUAL TOPS': [
                'DENIM %26 CASUAL BTM',
                'THE EDIT TRS %26 OW',
                'THE EDIT TOPS',
                'HOLIDAY'
            ],
            'KNITWEAR': [
                'DENIM %26 CASUAL BTM'
            ],
            'KNICKERS': [
                'BRAS'
            ],
            'BABY ESSENTIALS': [
                'Baby Daywear'
            ],
            'MENS JERSEY': [
                'MWCas Trs%26Denim'
            ],
            'MENS CASUAL SHIRTS': [
                'MWCas Trs%26Denim',
                'MENS JERSEY'
            ],
            'MWCas Trs&Denim': [
                'MENS JERSEY'
            ],
            'MENS UNDERWEAR': [
                'MENS NIGHTWEAR',
                'MENS SOCKS'
            ],
        }
    };
})({});
/* OPT-134441 END */

/* OPT-134792 START */
(function (self) {
    'use strict';

    var storageName = 'ins-payment-method-134792';

    self.init = function () {
        self.checkPaymentType();
        self.sendEvent();
    };

    self.checkPaymentType = function () {
        if (Insider.fns.hasParameter('/checkout')) {
            var paymentMethods = ['payment-tab-credit_card', 'payment-tab-credit_payment', 'payment-tab-bkm_express'];
            var currentMethod;
            var proxy = (window.dataLayer || {}).push;

            dataLayer.push = function (gtmEvent) {
                proxy(gtmEvent);

                self.setStorage((Insider.dom('.payment-tab.active').attr('data-type') || ''));

                currentMethod = (gtmEvent['gtm.elementClasses'] && gtmEvent['gtm.elementClasses'].split(' ')[1] || '');

                paymentMethods.forEach(function (paymentMethod) {
                    if (currentMethod === paymentMethod ) {
                        self.setStorage(currentMethod);
                    }
                });
            };
        }
    };

    self.setStorage = function (paymentType) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: paymentType,
            expires: Insider.dateHelper.addDay(1)
        });
    };

    self.sendEvent = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            Insider.track('events', [{
                event_name: 'refer_success',
                timestamp: (new Date()).toJSON().replace('.', ':'),
                event_params: {
                    currency: Insider.systemRules.call('getCurrency') || '',
                    custom: {
                        app_version: window.navigator.appVersion || '',
                        user_agent: window.navigator.userAgent || '',
                        device_type: Insider.browser.getDeviceType(),
                        payment_method: Insider.storage.localStorage.get(storageName) || '',
                    }
                }
            }]);
        }
    };

    self.init();
})({});
/* OPT-134792 END */

/* OPT-141016 START */
((self) => {
    'use strict';

    const payload = {
        partner_name: Insider.partner.name,
        insider_id: Insider.getUserId(),
        events: {
            product_detail_page_view: {
                params: ['url']
            }, confirmation_page_view: {
                params: ['url']
            }, item_added_to_cart: {
                params: ['url']
            }, item_added_to_wishlist: {
                params: ['url']
            }
        },
        sensitiveInformation: {
            attributes: ['uuid'],
        }
    };
    const storageNameMap = {
        30: {
            name: 'ins-events-count-30days-141016',
            data: Insider.storage.localStorage.get('ins-events-count-30days-141016') || {}
        },
        /* OPT-145836 START */
        90: {
            name: 'ins-events-count-90days-141016',
            data: Insider.storage.localStorage.get('ins-events-count-90days-141016') || {}
        },
        /* OPT-145836 END */
        180: {
            name: 'ins-events-count-180days-141016',
            data: Insider.storage.localStorage.get('ins-events-count-180days-141016') || {}
        },
        365: {
            name: 'ins-events-count-137456',
            data: Insider.storage.localStorage.get('ins-events-count-137456') || {}
        }
    };

    self.init = () => {
        self.listenProductsAdded();

        setTimeout(() => {
            Insider.fns.keys(storageNameMap).forEach((expireTime) => {
                const { name, data } = storageNameMap[expireTime];

                if (Insider.fns.keys(data).length > 0) {
                    self.calculateEngagementScore(name, data, expireTime);
                }
            });
        }, 500);
    };

    self.listenProductsAdded = () => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const eventNames = ((response || {}).data || {}).events || {};

                Insider.fns.keys(storageNameMap).forEach((expireTime) => {
                    Insider.fns.keys(eventNames).forEach((eventName) => {
                        switch (eventName) {
                            case 'item_added_to_cart':
                                self.addStorage(expireTime, {
                                    eventName: 'addToCart',
                                    eventData: eventNames[eventName].length
                                });
                                break;

                            case 'item_added_to_wishlist':
                                self.addStorage(expireTime, {
                                    eventName: 'addToWishlist',
                                    eventData: eventNames[eventName].length
                                });
                                break;

                            case 'confirmation_page_view':
                                self.addStorage(expireTime, {
                                    eventName: 'purchaseProduct',
                                    eventData: eventNames[eventName].length
                                });
                                break;

                            case 'product_detail_page_view':
                                self.addStorage(expireTime, {
                                    eventName: 'itemView',
                                    eventData: eventNames[eventName].length
                                });
                                break;

                            default:
                                return false;
                        }
                    });
                });
            },
            error(err) {
                Insider.logger.log(err);
            }
        });
    };

    self.addStorage = (expireTime, data) => {
        const { name, data: storageData } = storageNameMap[expireTime];
        const { eventName, eventData } = data;

        storageData[eventName] = eventData;

        self.setStorage(name, storageData, expireTime);
    };

    self.calculateEngagementScore = (nameOfStorage, data, expires) => {
        let totalScore = 0;

        Insider.fns.keys(data).forEach((item) => {
            if (item !== 'engagementScore') {
                totalScore += data[item];
            }
        });

        if (totalScore) {
            data['engagementScore'] = totalScore;

            self.setStorage(nameOfStorage, data, expires);
        }
    };

    self.setStorage = (name, value, expires) => {
        Insider.storage.localStorage.set({
            name,
            value,
            expires: parseInt(expires)
        });
    };

    self.init();
})({});
/* OPT-141016 END */

/* OPT-147115 START */
(() => {
    const storageName = 'ins-offline-order-count-147115'
    const payload = {
        partner_name: Insider.partner.name,
        insider_id: '1B23393A42984BF18D7BD556A1934E9B',
        events: {
            confirmation_page_view: {
                params: ['src','ta']
            }
        }
    };
    
    Insider.request.post({
        url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
        headers: {
            'Content-Type': 'application/json'
        },
        data: Insider.fns.stringify(payload),
        parse: true,
        success(response) {
            const oflineOrders = response?.data?.events?.confirmation_page_view ?? [];
            Insider.storage.localStorage.set({
                name: storageName,
                value: oflineOrders.filter(item => item.src === "crm").length
            });
         
        },
        error(error) {
            Insider.logger.log(`${ error } - OPT-Number: 1470115`);
        }
    });
})();
/* OPT-147115 END */   