/* OPT-108270 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var language = Insider.systemRules.call('getLang');
    var builderId = {
        en_US: isMobile ? 3168 : 3165,
        fr_FR: isMobile ? 3169 : 3166,
        ar_AR: isMobile ? 3170 : 3167
    }[language];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    self.onFastScroll = function () {
        var lastOffset = Insider.dom(window).scrollTop();
        var lastDate = new Date().getTime();
        var listeningScrollDirection = 'Up';
        var isRun = false;
        var scrollEvent = 'scroll.exit:intent:' + variationId;

        Insider.eventManager.once(scrollEvent, window, function (event) {
            var delayInMs = event.timeStamp - lastDate;
            var offset = event.target.scrollingElement.scrollTop - lastOffset;
            var speedPerMs = offset / delayInMs;

            if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                isRun = true;

                Insider.eventManager.off(scrollEvent);

                Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(variationId);
            }

            lastDate = event.timeStamp;
            lastOffset = event.target.scrollingElement.scrollTop;
        });
    };

    self.checkExitIntent = function () {
        Insider.eventManager.once('mouseleave.custom:exit:intent' + variationId, document,
            Insider.fns.debounce(function (event) {
                if (event.pageY - Insider.dom(window).scrollTop() <= 1) {
                    Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                    Insider.campaign.info.show(variationId);

                    Insider.eventManager.off('mouseleave.custom:exit:intent' + variationId);
                }
            }), 250);
    };

    isMobile ? self.onFastScroll() : self.checkExitIntent();
})({});

false;
/* OPT-108270 END */