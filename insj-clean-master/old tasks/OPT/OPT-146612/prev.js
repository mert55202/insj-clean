/* ------------------------------- */
/* SD-32394 | started
/* ------------------------------- */
var setCoookie = function(key, value){
    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: key,
        value: value,
        expires: 15
    });
    /* OPT-109184 END */
};

if(spApi.isOnAfterPaymentPage()){
	setCoookie('insLastPurchasedProd', JSON.stringify(JSON.parse(spApi.storageData('paid-products') || '[]')[0]));
	setCoookie('insLastPurchasedDate', JSON.stringify(spApi.getTime()));	
}
if(spApi.isOnCategoryPage() &&  spApi.getCategories().length > 0){
	setCoookie('insLastVisitedCategory', spApi.getCategories()[0]);
}
if(spApi.isOnProductPage()){
	setCoookie('insLastVisitedProd', JSON.stringify(spApi.getCurrentProduct()));
}

var lastPurchasedProduct =(JSON.parse(Insider.storage.localStorage.get('insLastPurchasedProd') || "[]") ||{}); /* OPT-109184 */
var lastVisitedProduct = JSON.parse(Insider.storage.localStorage.get('insLastVisitedProd') || "{}"); /* OPT-109184 */
var basketProducts = spApi.isOnCartPage() ? spApi.getPaidProducts() :(JSON.parse(spApi.storageData('paid-products')) || []);
var prodCats = JSON.parse(spApi.storageData('prodCats')) || [];

if(prodCats.length > 0 || basketProducts.length > 0 || !sQuery.isEmptyObject(lastVisitedProduct) || !sQuery.isEmptyObject(lastPurchasedProduct)){
	d obj = {
		user:{
			name: Insider.dom(".mini-profile.p-1 > a").text().trim().split(" ")[0]||'n/a', /* OPT-144475 */
			location: JSON.parse(spApi.localStorageGet('userLocation') || '{}').city || '',
			totalBasketAmount: spApi.isOnCartPage() ?(spApi.getTotalCartAmount() || 0).toString() :(Number(spApi.storageData('total-cart-amount')) || 0).toString(),
			basketItemCount: spApi.isOnCartPage() ?(spApi.getPaidProducts().length || 0).toString() : basketProducts.length.toString(),
			lastVisitedProductName: decodeURIComponent(lastVisitedProduct.name).trim() || "",
			lastPurchasedDate: spApi.isOnAfterPaymentPage() ?
                /* OPT-109184 START */
                (JSON.stringify(spApi.getTime())) :(Insider.storage.localStorage.get('insLastPurchasedDate')) || '',
			lastVisitedCategory: spApi.isOnCategoryPage() ?
                (spApi.getCategories()[0]) :(Insider.storage.localStorage.get('insLastVisitedCategory')) || '',
                /* OPT-109184 END */
			lastVisitedProductImage: lastVisitedProduct.img || "",
			lastPurchasedProductName: lastPurchasedProduct.name || "",
			lastPurchasedProductImage: lastPurchasedProduct.img || "",
			basketItemName:(basketProducts[0] ||{}).name || "",
			basketItemImage:(basketProducts[0] ||{}).img || "",
			language:"tr_TR",
			bonusRouble:"0",
			basketItemCategory:((basketProducts.map(function(item){
				return prodCats.map(function(prodInfo){
					return item.name == decodeURIComponent(prodInfo.name) ? prodInfo.cat : '';
				});
			})[0] || [])[0]) || ""
		}
	};

	if(typeof insider_object === 'undefined'){
		window.insider_object = obj;
	}else{
		if(typeof insider_object.user !== 'undefined'){
			insider_object.user.email_optin = Boolean(insider_object.user.email_optin);
			insider_object.user.name = obj.user.name;
			insider_object.user.location = obj.user.location;
			insider_object.user.totalBasketAmount = obj.user.totalBasketAmount;
			insider_object.user.basketItemCount = obj.user.basketItemCount;
			insider_object.user.lastVisitedProductName = obj.user.lastVisitedProductName;
			insider_object.user.lastPurchasedDate = obj.user.lastPurchasedDate;
			insider_object.user.lastVisitedCategory = obj.user.lastVisitedCategory;
			insider_object.user.lastVisitedProductImage = obj.user.lastVisitedProductImage;
			insider_object.user.lastPurchasedProductName = obj.user.lastPurchasedProductName;
			insider_object.user.lastPurchasedProductImage = obj.user.lastPurchasedProductImage;
			insider_object.user.basketItemName = obj.user.basketItemName;
			insider_object.user.basketItemImage = obj.user.basketItemImage;
			insider_object.user.basketItemCategory = obj.user.basketItemCategory;
			insider_object.user.language = obj.user.language;
			insider_object.user.bonusRouble = obj.user.bonusRouble;
		}else{
			insider_object.user = obj.user;
		}
	}
}

/* OPT-OPT-17442 start */
/* OPT-19955 start */
spApi.visitedCategory = function (category, includeProductPage) {
    var that = this;
    var localStorageName = 'ins-list-of-watched-categories';
    var visitedCategoriesArray = JSON.parse(spApi.storageData(localStorageName) || '[]');
    var insiderCategories = spApi.getCategories();
    var categories = includeProductPage ? visitedCategoriesArray : insiderCategories; /* OPT-19955 start-end */
    var visitedCategory = false;
    var isCategoryPage = spApi.isOnCategoryPage();

    that.returnCategoryVisisted = function () {
        sQuery.each(categories, function () {
            if (String(this).indexOf(category) > -1) {
                visitedCategory = true;
            }
        });
    };

    if (includeProductPage &&
        (isCategoryPage || spApi.isOnProductPage())) {
        var currentCategories = isCategoryPage ? insiderCategories : spApi.getProductCategories();
        var necessaryCategory = currentCategories;

        if (visitedCategoriesArray.indexOf(necessaryCategory) === -1) {
            visitedCategoriesArray.push(necessaryCategory);

            spApi.storageData(localStorageName, visitedCategoriesArray);
        }

        that.returnCategoryVisisted();
    } else if (includeProductPage != true && isCategoryPage) {
        that.returnCategoryVisisted();
    }

    return visitedCategory;
};
/* OPT-19955 end */
/* OPT-OPT-17442 end */

spApi.ajaxListener = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200) {
                if (typeof callback === 'function') {
                    try {
                        callback(url, this.responseText, method);
                    } catch (e) {
                        spApi.conLog('Something is crashed, Event:' + e);
                    }
                }
            }
        });
    };
};
/* OPT-29581 Start */
if (Insider.fns.hasParameter('checkout/opc')) {
    var cartPageDataLayerProducts = [];

    (window.dataLayer || []).forEach(function (data) {
        if (data.event === 'checkoutBillingScreen') {
            cartPageDataLayerProducts = (((data || {}).ecommerce || {}).checkout || {}).products || [];
        }
    });

    Insider.storage.set({
        name: 'cart-page-products',
        value: cartPageDataLayerProducts
    });
}
/* OPT-29581 End */
/* OPT-32190 START */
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
/* OPT-32190 END */
/* OPT-34968 START */
var selectedSurveyStorageName = 'ins-last-selected-survey-answer';
var isMobileBrowser = Insider.browser.isMobile();
var surveySelectClickEvent = isMobileBrowser ? 'touchstart.insSurveySelected' : 'click.insSurveySelected';
var elementSelector = '.ins-survey-selection-container.ins-survey-holder > div';

Insider.eventManager.off(surveySelectClickEvent).on(surveySelectClickEvent,
    '.ins-adaptive-button-fixed.ins-selectable-element.ins-element-wrap:first',
    function () {
        var surveyElementCount = Insider.dom(elementSelector).length;

        for (var index = 0; index < surveyElementCount; index++) {
            if (Insider.dom(elementSelector + ':eq(' + index + ')').attr('class').indexOf('checked') !== -1) {
                var selectedSurveyText = Insider.dom(elementSelector + ':eq(' + index + ')').text().trim();

                Insider.storage.set({
                    name: selectedSurveyStorageName,
                    value: selectedSurveyText,
                    expires: 730
                }, 'localStorage', false);
            }
        }
    });
/* OPT-34968 END */

/* OPT-52956 Start */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};
/* OPT-52956 End */

/* OPT-68081 Start */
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
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).variationId)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-68081 End */

/* OPT-92440 START */
Insider.__external.ajaxListener92240 = function (callback) {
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

    var storageName = 'ins-removed-products-92440';
    var cartStorageName = 'ins-cart-product-list';
    var language = Insider.systemRules.call('getLang');
    var removedProductsObject = Insider.storage.localStorage.get(storageName) || {};

    self.removedProductEvents = function () {
        Insider.__external.ajaxListener92240(function (url, response, data) {
            if (url.indexOf('/baskets/basket') > -1 && data !== 'null' && (data || '').indexOf('{') !== -1 &&
                (JSON.parse(data) || {}).quantity === 0) {
                Insider.storage.localStorage.get(cartStorageName).productList.some(function (product) {
                    if (((product || {}).id || '') === ((JSON.parse(data) || {}).product || '').toString()) { /* OPT-117652 */
                        self.updateRemovedProducts(product);

                        return true;
                    }
                });
            }
        });
    };

    self.updateRemovedProducts = function (removedProduct) {/* OPT-117652 */
        if (removedProductsObject[language]) {
            /* OPT-117652 START */
            const productIds = removedProductsObject[language].map((productObject) => productObject.id);
            const productGroupNames = removedProductsObject[language].map((productObject) => productObject.groupName);

            if (!productGroupNames.includes(removedProduct.groupName) && !productIds.includes(removedProduct.id)) {
                removedProductsObject[language].push(removedProduct);
            }
            /* OPT-117652 END */
        } else {
            removedProductsObject[language] = [];
            removedProductsObject[language].push(removedProduct);
        }

        self.setStorage();
    };

    self.setStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: removedProductsObject,
            expires: 30
        });
    };

    self.removedProductEvents();
})({});
/* OPT-92440 END */

/* OPT-93580 START */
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
/* OPT-93580 END */

/* OPT-137341 START */
/* 
Insider.eventManager.once('cart:amount:update.cart:update:137341', () => {
    const storageName = 'ins-current-cart-count-137341';
    const oldCartCount = Insider.storage.localStorage.get(storageName) || 0;
    const newCartCount = Insider.systemRules.call('getCartCount');

    if (oldCartCount !== newCartCount) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: newCartCount,
            expires: Insider.dateHelper.ONE_MONTH_AS_DAYS,
        });

        setTimeout(() => {
            Insider.eventManager.dispatch('init-manager:re-initialize');

            Insider.logger.log('Insider initialized OPT-137341');
        }, 1500);
    }
}); OPT-144484 */
/* OPT-137341 END */