/* OPT-105344 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 959 : 958; /* OPT-106024 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isVariationDefined = !Insider.fns.isUndefined(variationId);

    self.init = function () {
        /* OPT-106024 START */
        if (Insider.systemRules.call('isOnMainPage') && isVariationDefined &&
            !(Insider.storage.localStorage.get('sp-camp-' + variationId) || {})['step1-displayed'] &&
            !Insider.storage.localStorage.get('ins-user-submit-form-opt-106024')) {
            self.exitIntent();

            Insider.fns.onElementLoaded('.form-success:visible', function () {
                Insider.storage.localStorage.set({
                    name: 'ins-user-submit-form-opt-106024',
                    value: true,
                    expires: 300
                });
            }).listen();
        }
        /* OPT-106024 END */
    };

    self.exitIntent = function () {
        if (isMobile) {
            var onFastScroll = function (callback) {
                var lastOffset = Insider.dom(window).scrollTop();
                var lastDate = new Date().getTime();
                var listeningScrollDirection = 'Up';
                var isRun = false;
                var scrollEvent = 'scroll.ins-' + variationId;

                Insider.eventManager.once(scrollEvent, window, function (event) {
                    var delayInMs = event.timeStamp - lastDate;
                    var offset = event.target.scrollingElement.scrollTop - lastOffset;
                    var speedPerMs = offset / delayInMs;

                    if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                        isRun = true;
                        Insider.eventManager.off(scrollEvent);
                        callback();
                    }
                    lastDate = event.timeStamp;
                    lastOffset = event.target.scrollingElement.scrollTop;
                });
            };

            onFastScroll(function () {
                Insider.campaign.custom.show(variationId);
            });
        } else {
            Insider.utils.onExitIntended(true, function () {
                Insider.campaign.custom.show(variationId);
            });
        }
    };

    return self.init();
})({});

false;
/* OPT-105344 END */