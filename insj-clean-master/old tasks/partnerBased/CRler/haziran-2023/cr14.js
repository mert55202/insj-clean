/* OPT-117584 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1557 : 1556;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');

    self.listenElementLoad = function () {
        Insider.fns.onElementLoaded('.sidebar-stories.story-recommendations', function () {
            Insider.dom('.section-title:contains(Stories from The Malaysian Reserve)').exists() && self.init();
        }).listen();
    };

    self.init = function () {
        self.setEvent();

        Insider.campaign.custom.show(variationId);
    };

    self.setEvent = function () {
        var $storiesButtons = Insider.dom('.section-title:contains(Stories from The Malaysian Reserve)').next()
            .find('a');

        Insider.eventManager.once('click.stories:' + variationId, $storiesButtons, function () {
            self.sendCustomGoal(125);

            Insider.campaign.custom.storeJoinLog(variationId);
        });

    };

    self.sendCustomGoal = function (goalID) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalID, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    isOnProductPage && self.listenElementLoad();
})({});

false;
/* OPT-117584 END */