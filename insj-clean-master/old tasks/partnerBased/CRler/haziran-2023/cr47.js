var browse_abandonment_article = 0;

if (Insider.storage.localStorage.get('browse_abandonment_article') === null && spApi.isOnProductPage()) { /* OPT-109184 */
    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: 'browse_abandonment_article',
        value: 1,
        expires: 360
    });
    /* OPT-109184 END */
} else if (Insider.storage.localStorage.get('browse_abandonment_article') == 11 && spApi.isOnProductPage()) { /* OPT-109184 */
    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: 'browse_abandonment_article',
        value: null,
        expires: 360
    });
    /* OPT-109184 END */
} else if (Insider.storage.localStorage.get('browse_abandonment_article') !== null && spApi.isOnProductPage()) { /* OPT-109184 */
    browse_abandonment_article = parseFloat(Insider.storage.localStorage.get('browse_abandonment_article') || 0); /* OPT-109184 */
    browse_abandonment_article += 1;

    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: 'browse_abandonment_article',
        value: browse_abandonment_article,
        expires: 360
    });
    /* OPT-109184 END */
}

//SD-42747 START User Attr
if (spApi.isOnProductPage()) {
    var visitedCategories = JSON.parse(spApi.localStorageGet('ins-last-visited-article-category-count') || '{}');
    var articleCategory = spApi.getCategories()[0];/* OPT-15835 start-end */
	
    if (typeof visitedCategories[articleCategory] === 'undefined') {
        visitedCategories[articleCategory] = 1;
    } else {
        visitedCategories[articleCategory] += 1;
    }
	
    spApi.localStorageSet('ins-last-visited-article-category-count', JSON.stringify(visitedCategories));
    spApi.localStorageSet('ins-last-visited-article-url', spApi.getCurrentProduct().url); /* OPT-15845 - START - END */
}

if (spApi.isOnCategoryPage()) {
    spApi.localStorageSet('ins-last-visited-category-name', spApi.getCategories().pop());
    spApi.localStorageSet('ins-last-visited-category-url', location.href);
}
//SD-42747 END

// OPT-6313 start
spApi.listenAjaxCalls = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200) {
                callback(url, this.responseText, method);
            }
        });
    };
};
// OPT-6313 end

/* OPT-117119 START */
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
/* OPT-117119 END */

if (JSON.parse(spApi.storageData('insUserPermissionGranted') || '{}').state) {
    spApi.triggerActionConversionPush = function (pushId, action) {
        sQuery('#spWorker').pm(function (data) {
            var insdrSubsId = sQuery.cookie('insdrSubsId');

            sQuery(window).pm(function (conversionConfig) {
                var userData = {
                    insdrSubsId: conversionConfig.insdrSubsId,
                    spUID: spApi.storageData('spUID')
                };

                spApi.activeConversionPushes.reset = [];
                spApi.activeConversionPushes.set = [];
                spApi.activeConversionPushes.update = [];

                if (conversionConfig.action === 'set') {
                    spApi.activeConversionPushes.set.push(spApi.webPushes[conversionConfig.pushId]);
                } else if (conversionConfig.action === 'reset') {
                    spApi.activeConversionPushes.reset.push(spApi.webPushes[conversionConfig.pushId]);
                }

                spApi.setConversionPushes(userData);
            }, undefined, {
                insdrSubsId: insdrSubsId,
                pushId: data.pushId,
                action: data.action
            });
        }, undefined, {
            pushId: pushId,
            action: action
        });
    };
}

spApi.sendCustomGoalForDesktop = function (builderId, goalId) {
    var variationId = spApi.userSegments[builderId];
    var goalClass = spApi.generateGoalClass({
        builderId: builderId,
        variationId: variationId,
        goalId: goalId,
        subId: sQuery.now()
    });

    sQuery('body').append(sQuery('<button>', {
        class: goalClass,
        style: 'display:none'
    }));

    sQuery('.' + goalClass).trigger('click').remove();
};

/* OPT-39342 START */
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
/* OPT-39342 END */

/* OPT-46807 Start */
Insider.__external.getDayDifference = function (currentDate, lastDate) {
    return Math.ceil(Math.abs(currentDate - lastDate) / (1000 * 60 * 60 * 24));
};

Insider.__external.getVisitedCountForCategory = function (options) {
    var self = {};
    var currentLocaleDateString = new Date().toLocaleDateString().replace('.', '/');
    var storageName = 'ins-visited-categories-46807';
    var storageData = Insider.storage.localStorage.get(storageName) || [];

    self.init = function () {
        self.resetVisitedCategory();

        if (!options.clickControl && self.validatePage()) {
            self.updateVisitedCategory();
        }

        if (options.clickControl) {
            Insider.eventManager.off('click.vouchers:menu:46807', '#navbarToggler .nav-item:contains(Vouchers)')
                .on('click.vouchers:menu:46807', '#navbarToggler .nav-item:contains(Vouchers)', function () {
                    self.updateVisitedCategory();
                });
        }

        return self.getVisitedCount();
    };

    self.resetVisitedCategory = function () {
        storageData = storageData.filter(function (category) {
            if (category.name !== options.name) {
                return category;
            }

            var currentDate = new Date(currentLocaleDateString);
            var lastVisitedDate = new Date(category.visitedDate);

            return Insider.__external.getDayDifference(currentDate, lastVisitedDate) < options.minimumVisitedDay;
        });

        self.setStorageData();
    };

    self.setStorageData = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: 365
        });
    };

    self.validatePage = function () {
        return (Insider.systemRules.call('isOnCategoryPage') &&
        Insider.systemRules.call('getCategories').indexOf(options.name) > -1) ||
        (Insider.systemRules.call('isOnProductPage') &&
        Insider.systemRules.call('getProductCategories').indexOf(options.name) > -1) ||
        (Insider.fns.parseURL().rawHref.indexOf(options.name) > -1) ||
        (Insider.fns.parseURL().rawHref.indexOf(options.name.toLowerCase()) > -1);
    };

    self.updateVisitedCategory = function () {
        var isCategoryExists = storageData.some(function (category) {
            return category.name === options.name && category.visitedDate === currentLocaleDateString;
        });

        if (!isCategoryExists) {
            storageData.push({
                name: options.name,
                visitedDate: currentLocaleDateString,
                count: 1
            });
        } else {
            storageData.forEach(function (category) {
                if (category.name === options.name && category.visitedDate === currentLocaleDateString) {
                    category.count++;
                }

                return category;
            });
        }

        self.setStorageData();
    };

    self.getVisitedCount = function () {
        var count = 0;

        storageData.forEach(function (category) {
            if (category.name === options.name) {
                count += category.count;
            }
        });

        return count > 2;
    };

    return self.init();
};
/* OPT-46807 End */

/* OPT-90845 Start */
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
/* OPT-90845 End */

/* OPT-125128 START */
(function (self) {
    'use strict';

    var categoryStorageName = 'ins-visited-category-125128';
    var visitedCategoryStorageValue = Insider.storage.localStorage.get(categoryStorageName) || {};
    var categories = ['Nation', 'Crime-courts', 'Politics', 'Groove', 'Business', 'Badminton'];

    self.init = function () {
        if (Object.keys(visitedCategoryStorageValue).length === 0) {
            self.setVisitedCategory();
        }
    };

    self.setVisitedCategory = function () {
        if (Insider.systemRules.call('isOnProductPage')) {
            categories.some(function (category) {
                Insider.systemRules.call('getCurrentProduct').cats.some(function (cat) {
                    if (category === cat) {
                        visitedCategoryStorageValue[category] = true;
                        visitedCategoryStorageValue['Visit Time'] = Insider.dateHelper.now();

                        return true;
                    }
                });
            });
        }

        self.storeVisitedURL(categoryStorageName, visitedCategoryStorageValue);
    };

    self.storeVisitedURL = function (storageName, storageValue) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageValue,
            expires: 2
        });
    };

    self.init();
})({});
/* OPT-125128 END */

/* OPT-125128 START */
var storageName = Insider.storage.localStorage.get('ins-visited-category-125128') || {};
var thresholdMinute = 15;
var isThresholdPassed = false;

if (storageName['Nation']) {
    var visitedTime = storageName['Visit Time'];

    isThresholdPassed = ((Insider.dateHelper.now() - visitedTime) / Insider.dateHelper.ONE_MINUTE_AS_SECONDS) >
        thresholdMinute;
}

isThresholdPassed;
/* OPT-125128 END */