/* OPT-35805 Start */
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

Insider.__external.lastAddedProductImgAndUrl = function () {
    var storageName = 'ins-user-added-last-product-img-url-and-name';

    if (Insider.systemRules.isOnProductPage()) {
        var currentImg = Insider.systemRules.getCurrentProduct().img;
        var currentUrl = Insider.systemRules.getCurrentProduct().url;
        var currentName = Insider.systemRules.getCurrentProduct().name;

        Insider.__external.ajaxListener(function (url) {
            if (url.indexOf('/order') > -1) {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: [currentImg, currentUrl, currentName],
                    expires: 14
                });
            }
        });
    }

    return !!Insider.storage.localStorage.get(storageName) && Insider.storage.localStorage.get(storageName);
};
/* OPT-35805 End */
/* OPT-44321 START*/
(function (self) {
    self.init = function () {
        self.storeDelivery();
    };

    self.storeDelivery = function () {
        if (Insider.systemRules.call('isOnMainPage')) {
            Insider.eventManager.once('click.ins:next:button44321', '#nextBtn', function () { /* OPT-65500 */
                var deliveryType = '';

                if (Insider.dom('.store_slt-block.takeout-block').css('display') === 'block') {
                    deliveryType = 'takeout';
                } else if (Insider.dom('.store_slt-block.delivery-block').css('display') === 'block') {
                    deliveryType = 'delivery';
                }

                Insider.storage.session.set({
                    name: 'ins-delivery-type-44321',
                    value: deliveryType,
                });
            });
        }
    };

    self.init();
})({});
/* OPT-44321 END*/

/* OPT-54613 START */
(function (self) {
    var isDesktop = Insider.browser.isDesktop();
    var recommenderButtonSelector = '.ins-' + (isDesktop ? '' : 'mobile-') +
        'web-smart-recommender-main-wrapper .ins-add-to-cart-wrapper';

    self.init = function () {
        self.setEvents();

        return true;
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.prevent:pop:up:54613', recommenderButtonSelector, function () {
            Insider.__external.isRecommenderProductAdded54613 = true;
        });
    };

    return self.init();
})({});
/* OPT-54613 END */

/* OPT-63054 START */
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
/* OPT-63054 END */

/* opt-69876 start */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(options.builderId);

    if (!activeVariationId) {
        return false;
    }

    activeVariationId = Number(activeVariationId);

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
            (Insider.campaign.userSegment.getFirstVariationByBuilderId(options.builderId) || {}).vi;

        changeLocation(getLocationConfig(Number(campaignFirstVariationId)));
    }

    return true;
};
/* opt-69876 end */

/* OPT-139431 START */
(() => {
    'use strict';

    const storageName = 'user-campaign-visibility-139431';

    Insider.storage.localStorage.get(storageName) ||
    Insider.storage.localStorage.set({
        name: storageName,
        value: Math.floor(Math.random() * 100) + 1,
        expires: 36500
    });
})({});
/* OPT-139431 END */