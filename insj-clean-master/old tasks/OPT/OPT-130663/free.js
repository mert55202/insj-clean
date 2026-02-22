/* OPT-96891 START */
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
/* OPT-96891 END */

Insider.__external.xhrListener = function (callback) {
    'use strict';

    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (sendData) {
        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, this.responseText, sendData);
            }
        });

        oldSend.apply(this, arguments);
    };
};

/* OPT-113169 START */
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
/* OPT-113169 END */

/* OPT-130663 START */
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
/* OPT-130663 END */