/* OPT-130763 START */
(function (self) {
    'use strict';

    var builderId = 5793;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var hasServiceSelectedStorage = 'ins-has-service-selected-130763';
    var servicePurchasingGoalId = 459;

    self.init = function () {
        if (variationId) {
            self.checkServiceSelections();
            self.checkPurchasedService();
        }
    };

    self.checkServiceSelections = function () {
        if (Insider.fns.hasParameter('/reservation')) {
            if (Insider.fns.hasParameter('/extras')
                && Insider.dom('.ssr-airport-image').parents('.extras-main-item').find('.summery-panel-header').exists()) {
                self.setLocalStorage(true);
            }
        } else {
            self.setLocalStorage(false);
        }
    };

    self.setLocalStorage = function (value) {
        Insider.storage.localStorage.set({
            name: hasServiceSelectedStorage,
            value: value,
            expires: 90
        });
    };

    self.checkPurchasedService = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage') && !!Insider.storage.localStorage.get(hasServiceSelectedStorage)) {
            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, servicePurchasingGoalId, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
            }
        }
    };

    self.init();
})({});

true;
/* OPT-130763 END */

/* OPT-130763 START */
(function (self) {
    'use strict';

    var builderId = 5793;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var servicePurchasingGoalId = 459;

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId) && Insider.systemRules.call('isOnAfterPaymentPage')) {
            self.sendCustomGoal();
        }
    };

    self.sendCustomGoal = function () {
        var lastExtrasEvent = (window.dataLayer || []).filter(function (data) {
            return data.event === 'extras';
        }).slice(-1)[0] || {};

        var serviceSelections = ((lastExtrasEvent.transactionProducts || []).slice(-1)[0] || {}).selectedAnci || {};

        if (!!serviceSelections.ssrAirport || !!serviceSelections.ssrInFlight) {
            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, servicePurchasingGoalId, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
            }
        }
    };

    self.init();
})({});

true;
/* OPT-130763 END */