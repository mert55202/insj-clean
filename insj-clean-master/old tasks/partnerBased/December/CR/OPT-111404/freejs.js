/* OPT-94644 START */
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
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && (this.status === 200 || this.status === 201)
                && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
    Insider.__external.ajaxListener(function (url) {
        if (/HandraiserService$/.test(url) && Insider.fns.hasParameter('unpacked')) {
            Insider.storage.localStorage.set({
                name: 'ins-registered-user-opt94644',
                value: true,
                expires: 14
            });
        }
    });
} else {
    Insider.logger.log('Insider.__external.ajaxListener is not a function!');
}
/* OPT-94644 END */

/* OPT-111404 START */
(function (self) {
    'use strict';

    var isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var categories = Insider.systemRules.call('getCategories');
    var storageName = 'ins-visited-categories-111404';
    var storageData = Insider.storage.localStorage.get(storageName) || {};

    var specificCategories = {
        galaxyS: 'Galaxy S',
        galaxyA: 'Galaxy A',
        galaxyZ: 'Galaxy Z'
    };

    self.checkCategory = function () {
        Object.keys(specificCategories).forEach(function (category) {
            categories.indexOf(specificCategories[category]) > -1 && self.saveStorage(category);
        });
    };

    self.saveStorage = function (categoryName) {
        storageData[categoryName] = true;

        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData
        });
    };

    isOnCategoryPage && self.checkCategory();
})({});
/* OPT-111404 END */