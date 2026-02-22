/* OPT-96800 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 1355 : 1354;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var parameters = ['nieuws', 'nouvelles', 'news'];

/* OPT-103672 START */
var showCampaign = function () {
    Insider.campaign.custom.show(variationId);

    return true; /* OPT-109070 */
};
/* OPT-103672 END */

var sendCustomGoal = function (goalId) {
    if (!Insider.campaign.isControlGroup(variationId)) { /* OPT-103672 */
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    }
};

if (Insider.fns.hasParameter('client-advice')) {
    Insider.eventManager.once('click.advice:button:' + variationId, '.btn-send', function () {
        showCampaign(); /* OPT-103672 */
        sendCustomGoal(55);
    });
}

if (Insider.fns.hasParameter('ronde-tafel-het-angstige-brein')) {
    Insider.eventManager.once('click.signUp:button' + variationId, '.field.text-long .button:first', function () {
        showCampaign(); /* OPT-103672 */
        sendCustomGoal(56);
    });
}

parameters.forEach(function (parameter) {
    Insider.fns.hasParameter(parameter) && showCampaign() && sendCustomGoal(57); /* OPT-103672 */
});

Insider.utils.getDataFromDataLayer('type') === 'professional' && showCampaign() && sendCustomGoal(58); /* OPT-103672 */

false; /* OPT-103672 */
/* OPT-96800 END */

/* OPT-103672 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1422 : 1419;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var requiredTimeSpendOnPage = 60;
    var currentTimeSpendOnPage = 0;
    var timer = Insider.fns.noop();
    var requestedParametersAndGoalIds = [
        {
            parameter: 'nieuws',
            goalId: 64
        }, {
            parameter: 'nouvelles',
            goalId: 65
        }, {
            parameter: 'news',
            goalId: 66
        }
    ];

    self.init = function () {
        self.checkPageUrl();
        self.checkUserType(); /* OPT-105578 */
    };

    self.sendGoal = function (goalId) {
        if (!Insider.campaign.isControlGroup(variationId)) { /* OPT-105578 */
            if (typeof Insider.__external.sendCustomGoal === 'function') {
                Insider.__external.sendCustomGoal(builderId, goalId, true);
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }
        }
    };

    self.setStorage = function (spendTime, storageName) {
        Insider.storage.session.set({
            name: storageName,
            value: spendTime
        });
    };

    self.setTimeSpendOnPage = function (initialValue, storageName, goalId) {
        currentTimeSpendOnPage = initialValue;

        if (currentTimeSpendOnPage !== requiredTimeSpendOnPage) {
            currentTimeSpendOnPage++;
        } else {
            self.sendGoal(goalId);

            clearInterval(timer);
        }

        self.setStorage(currentTimeSpendOnPage, storageName);
    };

    self.setTimerInterval = function (parameter, goalId) {
        var storageName = 'ins-time-on-' + parameter + '-OPT-103672';

        timer = setInterval(function () {
            self.setTimeSpendOnPage(Insider.storage.session.get(storageName) || 0, storageName, goalId);
        }, 1000);
    };

    self.checkPageUrl = function () {
        requestedParametersAndGoalIds.forEach(function (parameterAndGoalId) {
            /* OPT-105578 START */
            if (Insider.fns.hasParameter(parameterAndGoalId.parameter)) {
                self.sendGoal(57);
                self.setTimerInterval(parameterAndGoalId.parameter, parameterAndGoalId.goalId);
            }
        });

        if (Insider.fns.hasParameter('client-advice')) {
            Insider.eventManager.once('click.advice:button:' + variationId, '.btn-send', function () {
                self.sendGoal(55);
            });
        }

        if (Insider.fns.hasParameter('ronde-tafel-het-angstige-brein')) {
            Insider.eventManager.once('click.signUp:button' + variationId, '.field.text-long .button:first',
                function () {
                    self.sendGoal(56);
                });
        }
        /* OPT-105578 END */
    };

    /* OPT-105578 START */
    self.checkUserType = function () {
        Insider.utils.getDataFromDataLayer('type') === 'professional' && self.sendGoal(58);
    };
    /* OPT-105578 END */

    self.init();
})({});

true; /* OPT-105578 */
/* OPT-103672 END */

/* OPT-96800 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 1379 : 1379;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var parameters = ['nieuws', 'nouvelles', 'news'];

var sendCustomGoal = function (goalId) {
    if (typeof Insider.__external.sendCustomGoal === 'function') {
        Insider.__external.sendCustomGoal(builderId, goalId, true);
    } else {
        Insider.logger.log('sendCustomGoal is not a function');
    }
};

if (Insider.fns.hasParameter('client-advice')) {
    Insider.eventManager.once('click.advice:button:' + variationId, '.btn-send', function () {
        sendCustomGoal(55);
    });
}

if (Insider.fns.hasParameter('ronde-tafel-het-angstige-brein')) {
    Insider.eventManager.once('click.signUp:button' + variationId, '.field.text-long .button:first', function () {
        sendCustomGoal(56);
    });
}

parameters.forEach(function (parameter) {
    Insider.fns.hasParameter(parameter) && sendCustomGoal(57);
});

Insider.utils.getDataFromDataLayer('type') === 'professional' && sendCustomGoal(58);

true;
/* OPT-96800 END */