/* OPT-20218 START */
spApi.notPurchasedVisitedCategory = Insider.storage.localStorage.get('ins-visited-category-not-purchased')
    || []; /* OPT-52468 START END */

var categoryObject = Insider.storage.localStorage.get('ins-visited-main-cats') || {}; /* OPT-52468 START END */
var categoryStorageName = 'ins-visited-category-not-purchased';
var visitedCategory = [];

Object.keys(categoryObject).forEach(function (category) {
    if (categoryObject[category] > 0) {
        visitedCategory.push(category);
    }
});

var purchasedCategories = Insider.storageAccessor.userPurchased(); /* OPT-52468 START END */

sQuery.each(purchasedCategories, function (index, product) {
    var indexOfCategory = visitedCategory.indexOf(product.cat);

    if (indexOfCategory > -1) {
        visitedCategory.splice(indexOfCategory, 1);
    }
});

spApi.storageData(categoryStorageName, visitedCategory, {
    expires: 30
});
/* OPT-20218 END */

/* OPT-52957 START */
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

Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' && this.readyState === 4 &&
                (this.status === 200 || this.status === 201) && typeof callback === 'function') { /* OPT-99698 */
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};
/* OPT-52957 END */

/* OPT-62827 START  */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(options.builderId);

    if (!activeVariationId) {
        return false;
    }
    var getLocationConfig = function (variationId) {
        return ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig || {};
    };
    var changeLocation = function (locationConfig) {
        locationConfig.selectedElement = options.selectedElement || locationConfig.selectedElement;
        locationConfig.insertAction = options.insertAction || locationConfig.insertAction;
    };

    changeLocation(getLocationConfig(activeVariationId));

    if (Insider.campaign.isControlGroup(activeVariationId)) {
        var campaignFirstVariationId =
            (Insider.campaign.userSegment.getFirstVariationByBuilderId(options.builderId) || {}).variationId;

        changeLocation(getLocationConfig(campaignFirstVariationId));
    }

    return true;
};
/* OPT-62827 END */

/* OPT-66113 START */
Insider.__external.ajaxListener(function (url) {
    if (url.indexOf('carrier.useinsider.com/v1/web-push/token-collector') > -1) {
        Insider.storage.localStorage.set({
            name: 'ins-allow-optin-opt-66113',
            value: true,
            expires: 14,
        });
    }
});
/* OPT-66113 END */

/* OPT-137252 START */
Insider.eventManager.once('cart:amount:update.cart:update:137252', function () {
    var storageName = 'ins-current-cart-count-137252';
    var oldCartCount = Insider.storage.localStorage.get(storageName) || 0;
    var newCartCount = Insider.systemRules.call('getCartCount');

    if (oldCartCount !== newCartCount) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: newCartCount,
            expires: Insider.dateHelper.ONE_MONTH_AS_DAYS,
        });

        setTimeout( function () {
            Insider.eventManager.dispatch('init-manager:re-initialize');

            Insider.logger.log('Insider initialized OPT-137252');
        }, 1500);
    }
});
/* OPT-137252 END */

/* OPT-146612 START */
((self) => {
    'use strict';

    const customInsiderObject = {
        user: {}
    };
    const { user } = customInsiderObject;

    self.init = () => {
        self.setLastPurchasedProducts();
        self.setLastVisitedCategory();
        self.setLastVisitedProduct();
        self.setBasketProducts();

        user.bonusRouble = 0;
        user.language = (window.insider_object || {}).language || Insider.systemRules.call('getLang').split('_')[0];
        user.location = (Insider.storage.localStorage.get('userLocation') || {}).city || '';

        self.setInsiderObject();
    };

    self.setLastPurchasedProducts = () => {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            const lastPurchasedProduct = Insider.storageAccessor.userPurchased()[0] || {};

            user.lastPurchasedDate = lastPurchasedProduct.time || '';
            user.lastPurchasedProductName = decodeURIComponent(lastPurchasedProduct.name || '');
            user.lastPurchasedProductImage = lastPurchasedProduct.img || '';
        }
    };

    self.setLastVisitedCategory = () => {
        user.lastVisitedCategory = (Insider.storage.localStorage.get('ins-default-attributes') || {})
            .last_visited_category_name || '';
    };

    self.setLastVisitedProduct = () => {
        const defaultAttributes = Insider.storage.localStorage.get('ins-default-attributes') || {};

        user.lastVisitedProductName = decodeURIComponent(defaultAttributes.last_visited_product_name || '');
        user.lastVisitedProductImage = defaultAttributes.last_visited_product_img || '';
    };

    self.setBasketProducts = () => {
        const lastBasketProduct = (Insider.utils.cart.getCartProductStorage() || [])[0] || {};

        user.basketItemName = decodeURIComponent(lastBasketProduct.name || '');
        user.basketItemImage = lastBasketProduct.img || '';
        user.basketItemCategory = lastBasketProduct.cats || [];
        user.totalBasketAmount = Insider.storageAccessor.totalCartAmount() || 0;
        user.basketItemCount = Insider.systemRules.call('getCartCount') || 0;
    };

    self.setInsiderObject = () => {
        if (window.insider_object) {
            insider_object.user = Insider.fns.assign(insider_object.user || {}, customInsiderObject.user);
        } else {
            window.insider_object = customInsiderObject;
        }
    };

    self.init();
})({});
/* OPT-146612 END */