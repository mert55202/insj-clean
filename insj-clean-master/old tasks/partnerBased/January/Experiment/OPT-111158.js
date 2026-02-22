/* OPT-111158 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 683 : 682;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var config = {
        mainImageUrl: 'https://image.useinsider.com/kiehlsindonesia/defaultImageLibrary/Gamification-Cover-1673343781.jpeg',
        firstGiftImageUrl: 'https://image.useinsider.com/kiehlsindonesia/defaultImageLibrary/Gamification-Gift%201-1673381005.jpeg',
        secondGiftImageUrl: 'https://image.useinsider.com/kiehlsindonesia/defaultImageLibrary/Gamification-Gift%202-1673381121.jpeg',
        thirdGiftImageUrl: 'https://image.useinsider.com/kiehlsindonesia/defaultImageLibrary/Gamification-Gift%203-1673381149.jpeg'
    };

    var classes = {
        overlay: 'ins-overlay-' + variationId,
        container: 'ins-popup-container-' + variationId,
        join: 'sp-custom-' + variationId,
        buttonsContainer: 'ins-buttons-container-' + variationId,
        firstGiftButton: 'ins-first-gift-button-' + variationId,
        secondGiftButton: 'ins-second-gift-button-' + variationId,
        thirdGiftButton: 'ins-third-gift-button-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        style: 'ins-custom-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)
            && !Insider.storage.localStorage.get('ins-pop-up-done-opt-111158')) {
            self.reset();
            self.setCSS();
            self.buildHTML();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.overlay + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.overlay + ' {' +
            'background-color: rgba(0,0,0,0.6);' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'width: 100%;' +
            'height: 100%;' +
            'position: fixed;' +
            'z-index: 9999999;' +
            'top: 0px;' +
            'left: 0px;' +
        '}' +
        selectors.container + ' {' +
            'position: absolute;' +
            'width: ' + (isMobile ? '320px;' : '596px;') +
            'height: ' + (isMobile ? '240px;' : '447px;') +
            'border: 0px none rgb(51, 51, 51);' +
            'box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 3px 1px;' +
            'background-image: url("' + config.mainImageUrl + '");' +
            'background-size: cover;' +
        '}' +
        selectors.firstGiftButton + ' {' +
            'position: absolute;' +
            'bottom: 9%;' +
            'left: 10%;' +
            'width: 30%;' +
            'height: 27.5%;' +
            'cursor: pointer;' +
        '}' +
        selectors.secondGiftButton + ' {' +
            'position: absolute;' +
            'bottom: 37%;' +
            'left: 36%;' +
            'width: 30%;' +
            'height: 27.5%;' +
            'cursor: pointer;' +
        '}' +
        selectors.thirdGiftButton + ' {' +
            'position: absolute;' +
            'bottom: 24%;' +
            'right: 4%;' +
            'width: 29.5%;' +
            'height: 29%;' +
            'cursor: pointer;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: 7.5px;' +
            'right: 15px;' +
            'cursor: pointer;' +
            'color: white;' +
            'font-size: 26px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var htmlText =
        '<div class="' + classes.overlay + '">' +
            '<div class="' + classes.container + ' ' + classes.join + '">' +
                '<div class="' + classes.buttonsContainer + '">' +
                    '<div class="' + classes.firstGiftButton + '"></div>' +
                    '<div class="' + classes.secondGiftButton + '"></div>' +
                    '<div class="' + classes.thirdGiftButton + '"></div>' +
                '</div>' +
                '<div class="' + classes.closeButton + '">✕</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.window:click:listen:' + variationId, window, function (event) {
            if (event.target === Insider.dom(selectors.closeButton).nodes[0]
                || event.target === Insider.dom(selectors.overlay).nodes[0]) {
                if (typeof Insider.__external.sendCustomGoal === 'function') {
                    Insider.__external.sendCustomGoal(builderId, 29, true);
                } else {
                    Insider.logger.log('sendCustomGoal is not a function');
                }

                self.setPopupDoneInfo();
                self.reset();
            } else if (event.target === Insider.dom(selectors.firstGiftButton).nodes[0]) {
                Insider.dom(selectors.buttonsContainer).remove();
                Insider.dom(selectors.container).css('background-image', 'url("' + config.firstGiftImageUrl + '")');

                self.setPopupDoneInfo();
            } else if (event.target === Insider.dom(selectors.secondGiftButton).nodes[0]) {
                Insider.dom(selectors.buttonsContainer).remove();
                Insider.dom(selectors.container).css('background-image', 'url("' + config.secondGiftImageUrl + '")');

                self.setPopupDoneInfo();
            } else if (event.target === Insider.dom(selectors.thirdGiftButton).nodes[0]) {
                Insider.dom(selectors.buttonsContainer).remove();
                Insider.dom(selectors.container).css('background-image', 'url("' + config.thirdGiftImageUrl + '")');

                self.setPopupDoneInfo();
            }
        });
    };

    self.setPopupDoneInfo = function () {
        Insider.storage.localStorage.set({
            name: 'ins-popup-done-opt-111158',
            value: true
        });
    };

    self.init();
})({});

true;
/* OPT-111158 END */