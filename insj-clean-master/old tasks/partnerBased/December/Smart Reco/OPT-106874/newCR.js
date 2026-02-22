/* OPT-106874 START */
(function (self) {
    'use strict';

    var builderId = 235;
    var variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.manipulateElement();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom('.ins-custom-style-' + variationId).remove();
    };

    self.setCSS = function () {
        var styleText =
        '.ins-display-none-' + variationId + ' {' +
            'display: none !important;' +
        '}';

        Insider.dom('<style>').addClass('ins-custom-style-' + variationId).html(styleText).appendTo('head');
    };

    self.manipulateElement = function () {
        Insider.dom('.esearch-nav__popular.js-end-typeahead-popular').addClass('ins-display-none-' + variationId);
    };

    self.setEvents = function () {
        Insider.eventManager.once('DOMSubtreeModified.ins:eureka:hidden:control:' + variationId,
            'aside', Insider.fns.debounce(function () {
                if (Insider.dom('.js-nav-content-block.hidden').length === 2) {
                    Insider.dom('.ins-content-wrapper-' + variationId).addClass('ins-eureka-hide');
                }
            }));
    };

    self.init();
})({});

true;
/* OPT-106874 END */