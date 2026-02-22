/* OPT-122035 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 413 : 414;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var goalIds = {
        productSuccessGoalId: 120,
        productAddToCartGoalId: 121,
    };

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.sendAfterPaymentGoal();
            self.sendAddToCartGoal();
        }
    };

    self.sendAfterPaymentGoal = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            self.sendCustomGoal(goalIds.productSuccessGoalId);
        }
    };

    self.sendAddToCartGoal = function () {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener(function (url) {
                if (url.indexOf('rand') > -1) {
                    self.sendCustomGoal(goalIds.productAddToCartGoalId);
                }
            });
        } else {
            Insider.logger.log('ajaxListener not found!');
        }
    };

    self.sendCustomGoal = function (goalId) {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal not found!');
        }
    };

    self.init();
})({});

true;
/* OPT-122035 END */