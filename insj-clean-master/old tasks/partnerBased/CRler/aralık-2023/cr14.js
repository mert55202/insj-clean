/* OPT-32417 Start */
Insider.__external.ajaxComplete = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (Number(this.readyState) === 4 && Number(this.status) === 200 &&
                typeof callback === 'function') {
                callback(url, method, this.responseText);
            }
        });
    };
};
/* OPT-32417 End */
/* OPT-33468 START */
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
/* OPT33468 END */

/* OPT-36151 Start */
Insider.__external.triggerActionConversionPush = function (pushId, action) {
    Insider.worker.pm({
        type: 'getPushStorageData',
        success: function (data) {
            var conversionPush = new Insider.webPush.ConversionPush();

            conversionPush.action = function () {
                return action;
            };

            conversionPush.push = conversionPush.getPushById(pushId);
            conversionPush.pushStorageData = data;
            conversionPush.send();
        }
    });
};

Insider.__external.setGuestSubmitPush = function (pushId) {
    var guestSelector = '#checkout-guest';
    var guestSubmitSelector = '.js-guest-checkout-form .CheckoutStartEvent_Class';

    if (!Insider.systemRules.isUserLoggedIn() && Insider.fns.hasParameter('/login/checkout') &&
        Insider.dom(guestSelector).exists()) {
        if (!Insider.dom(guestSelector).prop('checked')) {
            Insider.eventManager.once('click.ins:click:event:opt36151-1', guestSelector, function () {
                Insider.eventManager.once('click.ins:click:event:opt36151-0', guestSubmitSelector, function () {
                    Insider.__external.triggerActionConversionPush(pushId, 'set');
                });
            });
        } else {
            Insider.eventManager.once('click.ins:click:event:opt36151', guestSubmitSelector, function () {
                Insider.__external.triggerActionConversionPush(pushId, 'set');
            });
        }
    }
};
/* OPT-36151 End */

/* OPT-62277 START */
(function (self) {
    var storageName = 'ins-last-purchased-product-info-opt62277';
    var storageData = Insider.storage.localStorage.get(storageName) || {};

    self.init = function () {
        self.setLastPurchasedProduct();
    };

    self.setLastPurchasedProduct = function () {
        var cartList = Insider.systemRules.call('getPaidProducts');
        var lastProduct = cartList[cartList.length - 1] || {};

        if (!Insider.fns.isEmptyArray(Insider.fns.objectValues(lastProduct))) {
            storageData.name = lastProduct.name || '';
            storageData.url = lastProduct.url || '';
            storageData.img = lastProduct.img || '';

            self.updateStorage(storageData);

            lastProduct.url && Insider.request.get({
                url: lastProduct.url,
                success: function (data) {
                    var parser = new DOMParser();
                    var parseHTML = parser.parseFromString(data.response, 'text/html');

                    var categories = [];

                    Insider.dom('.e2-breadcrumbs-navigation li:not(:first):not(:last)', parseHTML)
                        .each(function (index, element) {
                            categories.push(self.convertName(Insider.dom(element).text().trim()));
                        });

                    categories = categories.filter(function (category, index, thisArray) {
                        return thisArray.indexOf(category) === index;
                    });

                    storageData.category = categories.join('/');

                    self.updateStorage(storageData);
                }
            });
        }
    };

    self.updateStorage = function (lastProduct) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: lastProduct,
            expires: 90
        });
    };

    self.convertName = function (categoryName) {
        return (categoryName[0] || '') + categoryName.slice(1).toLowerCase().replace(/[-_@!/]/g, ' ');
    };

    Insider.systemRules.call('isOnCartPage') && setTimeout(self.init, 1000);
})({});
/* OPT-62277 END */

/* OPT-66889 START */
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
/* OPT-66889 END */

/* OPT-69822 START */
(function (self) {
    self.init = function () {
        setTimeout(function () {
            self.updateVersusObject();
        }, 500);
    };

    self.updateVersusObject = function () {
        var storageName = 'insiderVersusData';
        var localValue = Insider.systemRules.call('getLocale') || '';
        var productAttributes = Insider.getCustomProductAttributes() || {};
        var productId = Insider.systemRules.call('getCurrentProduct').id;
        var versusItems = Insider.storage.localStorage.get(storageName);

        if (Insider.systemRules.call('isOnProductPage')) {
            var counter = 0;
            var updateStorage = setInterval(function () {
                if (versusItems) {
                    versusItems[localValue] = (versusItems[localValue] || []).map(function (productObject) {
                        if (productObject.id === productId) {
                            productObject['productAttributes'] = productAttributes;
                        }

                        return productObject;
                    });
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: versusItems,
                        expires: 30
                    });
                }

                if (counter >= 3) {
                    clearInterval(updateStorage);
                }
                counter++;
            }, 300);
        }
    };

    self.init();
})({});
/* OPT-69822 END */