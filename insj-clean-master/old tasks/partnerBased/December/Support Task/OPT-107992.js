/* OPT-107992 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 2078 : 2045;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var bannerClosed = Insider.storage.session.get('ins-banner-closed-opt-107992') || false;

    var classes = {
        banner: 'ins-banner-' + variationId,
        join: 'sp-custom-' + variationId + '-1',
        closeButton: 'ins-close-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId) && !bannerClosed) {
            self.reset();
            self.buildHTML();
            self.setCSS();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.banner + ', ' + selectors.style).remove();
    };

    self.buildHTML = function () {
        var htmlText =
        '<div class="' + classes.banner + ' ' + classes.join + '">' +
            '<div class="' + classes.closeButton + '">✕</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
    };

    self.setCSS = function () {
        var desktopBannerImageUrl = 'https://image.useinsider.com/tatilsepeti/3994/3JcDqr6V0ofDVucb4aAq1670907598.jpeg';
        var mobileBannerImageUrl = 'https://image.useinsider.com/tatilsepeti/3994/BS1jtz05NjbT1wBJpaQ61670907523.jpeg';
        var styleText =
        selectors.banner + ' {' +
            'position: fixed;' +
            'z-index: 9999999999;' +
            'box-shadow: 0px 4px 14px rgba(0, 52, 102, 0.2);' +
            'bottom: 15px;' +
            'border-radius: .4rem;' +
            'cursor: pointer;' +
            'background-size: 100% 100%;' +
            'background-image: url(' + (isMobile ? mobileBannerImageUrl : desktopBannerImageUrl) + ');' +
            'width: ' + (isMobile ? 'calc(100% - 30px);' : '345px;') +
            'height: ' + (isMobile ? '80px;' : '160px;') +
            (!isMobile ? 'right: 15px;' : '') +
            (isMobile ? 'margin-left: 15px;' : '') +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: 15px;' +
            'right: 15px;' +
            'color: white;' +
            'font-size: 22px;' +
            'line-height: 13px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:click:' + variationId, selectors.closeButton, function () {
            self.sendGoal(313);
            self.setBannerClosedInfo();
            self.reset();
        });
    };

    self.sendGoal = function (goalId) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.setBannerClosedInfo = function () {
        Insider.storage.session.set({
            name: 'ins-banner-closed-opt-107992',
            value: true,
        });
    };

    self.init();
})({});

true;
/* OPT-107992 END */