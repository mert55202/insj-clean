/* OPT-101978 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1081 : 1079;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var popupDone = Insider.storage.session.get('ins-pop-up-done-opt-101978') || false;

    var classes = {
        content: 'ins-popup-content-' + variationId,
        join: 'sp-custom-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
        overlay: 'ins-overlay-' + variationId,
        popupButtons: 'ins-popup-buttons-' + variationId,
        buttonsContainer: 'ins-popup-button-container-' + variationId,
        joinINGButton: 'ins-popup-join-ing-' + variationId,
        moreInfoButton: 'ins-popup-more-info-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.setCSS();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.overlay + ', ' + selectors.style).remove();
    };

    self.buildHTML = function () {
        var INGliOlButtonLink =
            isMobile ? 'https://ing.com.tr/mobil' : 'https://www.ing.com.tr/tr/ing/7-24-bankacilik/ingli-ol';
        var htmlText =
        '<div class="' + classes.overlay + '">' +
            '<div class="' + classes.content + ' ' + classes.join + '">' +
                '<div class="' + classes.closeButton + '"></div>' +
                '<div class="' + classes.buttonsContainer + '">' +
                    '<a href="' + INGliOlButtonLink + '" ' +
                        'class="' + classes.popupButtons + ' ' + classes.joinINGButton + '"></a>' +
                    '<a href="https://www.ing.com.tr/tr/sizin-icin/kampanyalar/cekilis-22" ' +
                        'class="' + classes.popupButtons + ' ' + classes.moreInfoButton + '"></a>' +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
    };

    self.setCSS = function () {
        var backgroundImageUrl = 'https://image.useinsider.com/ingbank/2137/feczAbLyHt6rdgYBfW1l1664960669.jpeg';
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
        selectors.content + ' {' +
            'background-color: white;' +
            'position: absolute;' +
            'width: ' + (isMobile ? '95vw;' : '500px;') +
            'height: ' + (isMobile ? '95vw;' : '500px;') +
            'border-radius: ' + (isMobile ? '10px;' : '0;') +
            'border: 0px none rgb(51, 51, 51);' +
            'box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 3px 1px;' +
            'background-image: url(' + backgroundImageUrl + ');' +
            'background-size: cover;' +
        '}' +
        selectors.closeButton + ' {' +
            'float: right;' +
            'cursor: pointer;' +
            'background-color: transparent;' +
            'border-radius: 100%;' +
            'width: 2.4rem;' +
            'height: 2.4rem;' +
            'margin: ' + (isMobile ? '.3rem .25rem 0 0;' : '.85rem .7rem 0 0;') +
        '}' +
        selectors.popupButtons + ' {' +
            'background-color: transparent;' +
            'padding: 5px;' +
            'height: ' + (isMobile ? 2 : 1.2) + 'rem;' +
            'margin-top: ' + (isMobile ? 13 : 18.05) + 'rem;' +
            'cursor: pointer;' +
        '}' +
        selectors.buttonsContainer + ' {' +
            'display: flex;' +
        '}' +
        selectors.joinINGButton + ' {' +
            'margin-left: ' + (isMobile ? 0.3 : 1.35) + 'rem;' +
            'width: 63px;' +
        '}' +
        selectors.moreInfoButton + ' {' +
            'margin-left: 0.4rem;' +
            'width: 93px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = function () {
        var eventToListen = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(eventToListen + '.close:click:' + variationId, window,
            function (event) {
                if (event.target === Insider.dom(selectors.closeButton).nodes[0] ||
                    event.target === Insider.dom(selectors.overlay).nodes[0]) {

                    self.sendGoal(338);
                    self.setPopupDoneInfo();

                    Insider.dom(selectors.overlay).remove();
                }
            });

        Insider.eventManager.once(eventToListen + '.join:ing:button:' + variationId, selectors.joinINGButton,
            function () {
                self.sendGoal(336);
                self.setPopupDoneInfo();

                setTimeout(function () {
                    Insider.dom(selectors.overlay).remove();
                }, 1000);
            });

        Insider.eventManager.once(eventToListen + '.more:info:button:' + variationId, selectors.moreInfoButton,
            function () {
                self.sendGoal(337);
                self.setPopupDoneInfo();

                setTimeout(function () {
                    Insider.dom(selectors.overlay).remove();
                }, 1000);
            });
    };

    self.sendGoal = function (goalId) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.setPopupDoneInfo = function () {
        Insider.storage.session.set({
            name: 'ins-pop-up-done-opt-101978',
            value: true,
        });
    };

    !Insider.campaign.isControlGroup(variationId) && popupDone === false && self.init();
})({});

true;
/* OPT-101978 END */