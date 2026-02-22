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

/* OPT-71641 - START */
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
/* OPT-71641 - END */

/* OPT-98154 START */
(function () {
    var userId = parseInt(Insider.utils.getDataFromDataLayer('userId'));
    var accountType = Insider.storage.localStorage.get('ins-user-id-98154') || {};

    if (userId === 0) {
        accountType['customerAccount'] = true;
    } else if (userId > 0 ) {
        accountType['bussinessAccount'] = true;
    }

    Insider.storage.localStorage.set({
        name: 'ins-user-id-98154',
        value: accountType
    });
})();
/* OPT-98154 END */

/* OPT-107580 START */
Insider.eventManager.once('cart:amount:update.cart:update:107580', function () {
    var lastCartItemsCount = Insider.storage.localStorage.get('ins-cart-items-amount-OPT-107580') || -1;
    var cartItems = (Insider.storage.localStorage.get('ins-cart-product-list') || {}).productList || [];
    var lastCartAddedItem = Insider.storage.localStorage.get('ins-last-cart-item-OPT-107580') || {};
    var lastCartItem = cartItems[0] || {};
    var cartItemsCount = cartItems.length;

    if(cartItemsCount > lastCartItemsCount) {
        lastCartAddedItem = lastCartItem;

        Insider.storage.localStorage.set({
            name: 'ins-last-cart-item-OPT-107580',
            value: lastCartAddedItem,
            expires: Insider.dateHelper.addDay(365)
        });
    }

    lastCartItemsCount = cartItemsCount;

    Insider.storage.localStorage.set({
        name: 'ins-cart-items-amount-OPT-107580',
        value: lastCartItemsCount,
        expires: Insider.dateHelper.addDay(365)
    });
});
/* OPT-107580 END */