/* OPT-48121 START */
Insider.__external.hasUserBoughtFromCategory48121 = function (params) {
    if (Insider.systemRules.call('isOnAfterPaymentPage')) {
        var hasUserBought = Insider.storageAccessor.productCategoriesWithName().filter(function (product) {
            return product.cat.indexOf(params.categoryName) > -1;
        }).length > 0;

        Insider.storage.localStorage.set({
            name: params.storageName,
            value: hasUserBought,
            expires: params.storageExpiry
        });
    }

    return Insider.storage.localStorage.get(params.storageName) || false;
};
/* OPT-48121 END */

/* OPT-48597 Start */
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
/* OPT-48597 End */

/* OPT-48589 START */
(function () {
    var productId = Insider.storage.get('redirect-user-to-review');
    var $reviewSection = Insider.dom('#verOpinion');

    if (Insider.systemRules.call('getCurrentProduct').id === productId) {
        $reviewSection.click();

        Insider.dom([document.documentElement, document.body]).animate({
            scrollTop: $reviewSection.offset().top - 100
        }, 2000);
    }
})();
/* OPT-48589 END */

/* OPT-54310 Start */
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
/* OPT-54310 Start */

/* OPT-56384 START */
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

    Insider.campaign.isControlGroup(Number(activeVariationId))
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).variationId)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-56384 END */

/* OPT-54303 START */
(function (self) {
    var storageNameVisitedProducts = 'ins-visited-products-54303';
    var visitedProducts = Insider.storage.get(storageNameVisitedProducts) || [];
    var productUrl = (Insider.systemRules.call('getCurrentProduct') || {}).url;

    self.init = function () {
        setTimeout(function () {
            self.addNewProduct();
        }, 2350);
    };

    self.addNewProduct = function () {
        if (Insider.systemRules.call('isOnProductPage') && visitedProducts.indexOf(productUrl) === -1) {
            visitedProducts.push(productUrl);

            Insider.storage.set({
                name: storageNameVisitedProducts,
                value: visitedProducts.reverse(),
                expires: 30
            });
        }
    };

    return self.init();
})({});
/* OPT-54303 END */

/* OPT-97870 START */
(function () {
    'use strict';

    var storageDataVisitedProducts = Insider.storage.session.get('ins-visited-products-opt-97870') || [];
    var currentProduct = Insider.systemRules.call('getCurrentProduct');
    var purchasedProducts = Insider.storage.localStorage.get('userpaids');
    var numberOfVisitsToBlog = Insider.storage.session.get('ins-number-of-visits-to-blog-page-opt-97870') || 0;
    var numberOfVisitsToSite = Insider.storage.session.get('ins-number-of-visits-to-site-opt-97870') || 0;
    var numberOfSessionVisit = Insider.storage.localStorage.get('ins-which-session-opt-97870') || 0;
    var visitedProductPages = Insider.storage.localStorage.get('ins-visited-product-pages-opt-97870') || [];
    var currentProductUrl = (Insider.systemRules.call('getCurrentProduct') || {}).url;
    var visitedCategories = Insider.storage.localStorage.get('ins-visited-categories-opt-97870') || [];
    var currentCategory = Insider.systemRules.call('getCategories')[0];
    var numberOfVisitsToDiscountedProducts = Insider.storage.localStorage
        .get('ins-number-of-visits-to-discounted-products-opt-97870') || 0;

    //browser
    if (Insider.systemRules.call('isOnProductPage') && storageDataVisitedProducts.indexOf(currentProduct.url) === -1) {
        storageDataVisitedProducts.push(currentProduct.url);
        Insider.storage.session.set({
            name: 'ins-visited-products-opt-97870',
            value: storageDataVisitedProducts
        });
    }

    //power_shopper
    if (purchasedProducts) {
        Insider.storage.localStorage.set({
            name: 'ins-buy-every-three-months-opt-97870',
            value: true,
            expires: 90
        });
    }

    //researcher
    if (document.location.href.search('pcbox.com') > -1) {
        numberOfSessionVisit++;

        Insider.storage.localStorage.set({
            name: 'ins-which-session-opt-97870',
            value: numberOfSessionVisit,
        });

        if (numberOfSessionVisit === 1) {
            numberOfVisitsToSite++;

            Insider.storage.localStorage.set({
                name: 'ins-number-of-visits-to-site-opt-97870',
                value: numberOfVisitsToSite,
            });
        }
    }

    Insider.eventManager.once('mousedown.blogPageButton:button',
        '.vtex-store-components-3-x-infoCardCallActionContainer--desktop-footer-blog-article > button,' +
        ' .vtex-rich-text-0-x-link--footer-mobile-button-blog', function () {
            numberOfVisitsToBlog++;

            Insider.storage.localStorage.set({
                name: 'ins-number-of-visits-to-blog-page-opt-97870',
                value: numberOfVisitsToBlog,
            });
        });

    if (Insider.systemRules.call('isOnProductPage')) {
        visitedProductPages.push(currentProductUrl);

        Insider.storage.localStorage.set({
            name: 'ins-visited-product-pages-opt-97870',
            value: visitedProductPages,
            expires: 30
        });
    }

    if (Insider.systemRules.call('isOnCategoryPage')) {
        visitedCategories.push(currentCategory);

        Insider.storage.localStorage.set({
            name: 'ins-visited-categories-opt-97870',
            value: visitedCategories,
            expires: 30
        });
    }

    if (Insider.systemRules.call('isOnProductPage') && currentProduct.originalPrice > currentProduct.price) {
        numberOfVisitsToDiscountedProducts++;

        Insider.storage.localStorage.set({
            name: 'ins-number-of-visits-to-discounted-products-opt-97870',
            value: numberOfVisitsToDiscountedProducts,
        });
    }

})({});
/* OPT-97870 END */