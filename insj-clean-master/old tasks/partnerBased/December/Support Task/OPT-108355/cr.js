/* OPT-108355 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 2067 : 2066;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var bannerClosed = Insider.storage.session.get('ins-banner-closed-opt-108355') || false;

    var classes = {
        container: 'ins-banner-container-' + variationId,
        banner: 'ins-banner-' + variationId,
        title: 'ins-banner-title-' + variationId,
        icon: 'ins-banner-icon-' + variationId,
        detailButton: 'ins-detail-button-' + variationId,
        join: 'sp-custom-' + variationId + '-1',
        closeButton: 'ins-close-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
        innerContainer: 'ins-inner-container-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId) && !bannerClosed) {
            self.reset();
            self.setCSS();
            self.buildHTML();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.container + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.container + ' {' +
            'display: flex;' +
            'justify-content: center;' +
        '}' +
        selectors.banner + ' {' +
            'position: fixed;' +
            'display: flex;' +
            'color: white;' +
            'z-index: 9999999999;' +
            'bottom: 0;' +
            'border-top-left-radius: 6px;' +
            'border-top-right-radius: 6px;' +
            'background-color: #43b5e5;' +
            (isMobile ?
                'flex-direction: column;' +
                'padding: 0 15px;' +
                'width: 100%;' +
                'max-height: 98px;' :
                'padding: 0 30px;' +
                'max-width: 680px;' +
                'max-height: 56px;') +
        '}' +
        selectors.innerContainer + ' {' +
            'display: flex;' +
        '}' +
        selectors.icon + ' {' +
            'margin-top: 20px;' +
            'margin-right: 15px;' +
            'width: 21px;' +
            'height: 16px;' +
            'color: white;' +
            'font-size: 22px;' +
            'line-height: 13px;' +
        '}' +
        selectors.title + ' {' +
            (isMobile ?
                'line-height: 16px;' +
                'margin-top: 10px;' +
                'font-size: 14px;' +
                'font-family : "Open Sans";' +
                'font-weight: bold;' :
                'line-height: 17px;' +
                'margin-top: 19px;' +
                'font-size: 15px;' +
                'font-family : "Open Sans";') +
        '}' +
        selectors.detailButton + ' {' +
            'margin: ' + (isMobile ? '10px 0;' : '10px 30px;') +
            'cursor: pointer;' +
            'background-color: #003466;' +
            'display: flex;' +
            'align-items: center;' +
            'padding: 0 15px;' +
            'height: 36px;' +
            'border-radius: 5px;' +
            'font-weight: bold;' +
            'color: white;' +
            'font-size: 14px;' +
            'line-height: 16px;' +
        '}' +
        selectors.detailButton + ':hover {' +
            'color: white;' +
            'text-decoration: none;' +
        '}' +
        selectors.closeButton + ' {' +
            (isMobile ? 'margin-left: auto;' : '') +
            'cursor: pointer;' +
            'height: 56px;' +
            'font-size: 22px;' +
            'line-height: 13px;' +
            'display: flex;' +
            'align-items: center;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var iconUrl = 'https://image.useinsider.com/tatilsepeti/4013/ZVUDDqTJuWitudRh7Cbh1671086689.png';
        var buttonUrl = 'http://tatilsepeti.com/';
        var htmlText =
        '<div class="' + classes.container + '">' +
            '<div class="' + classes.banner + ' ' + classes.join + '">' +
                '<div class="' + classes.innerContainer + '">' +
                    '<img class="' + classes.icon + '" src="' + iconUrl + '"></>' +
                    '<div class="' + classes.title + '">Giriş Günü Ödeme Yapabileceğin Otelleri Gördün Mü?</div>' +
                '</div>' +
                '<div class="' + classes.innerContainer + '">' +
                    '<a class="' + classes.detailButton + '" href="' + buttonUrl + '">Hemen İncele</a>' +
                    '<div class="' + classes.closeButton + '">✕</div>' +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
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
            name: 'ins-banner-closed-opt-108355',
            value: true,
        });
    };

    self.init();
})({});

true;
/* OPT-108355 END */