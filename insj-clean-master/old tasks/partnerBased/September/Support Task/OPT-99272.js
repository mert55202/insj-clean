/* OPT-99272 START */
(function (self) {
    'use strict';

    var builderId = 2307;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var popupDone = Insider.storage.session.get('ins-pop-up-done-opt-99272') || false;

    var classes = {
        content: 'ins-popup-content-' + variationId,
        title: 'ins-popup-title-' + variationId,
        item: 'ins-popup-item-' + variationId,
        item1: 'ins-popup-item1-' + variationId,
        item2: 'ins-popup-item2-' + variationId,
        image1: 'ins-popup-image1-' + variationId,
        image2: 'ins-popup-image2-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
        overlay: 'ins-overlay-' + variationId,
        shopNowButton: 'ins-popup-shop-now-button-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    var contentTexts = {
        title: 'Exclusive Online Offer For You',
        item1: 'Enjoy <b>RM200 rebate</b> (RM50 rebated over 4 months) when you sign up for Maxis Postpaid 98 and above',
        item2: 'Enjoy unlimited calls & SMS for all Maxis Postpaid plans'
    };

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
        var htmlText =
        '<div class="' + classes.overlay + '">' +
            '<div class="' + classes.content + ' sp-custom-' + variationId + '">' +
                '<div class="' + classes.closeButton + '">&times;</div>' +
                '<div class="' + classes.title + '"><strong>' + contentTexts.title + '</strong></div>' +
                '<div class="' + classes.item + ' ' + classes.item1 + '">' + contentTexts.item1 + '</div>' +
                '<div class="' + classes.item + ' ' + classes.item2 + '">' + contentTexts.item2 + '</div>' +
                '<div class="' + classes.image1 + '">' +
                    '<img src="//www.maxis.com.my/content/dam/mxs/rebrand/fibre/icons/tick.svg">' +
                '</div>' +
                '<div class="' + classes.image2 + '">' +
                    '<img src="//www.maxis.com.my/content/dam/mxs/rebrand/fibre/icons/tick.svg">' +
                '</div>' +
                '<div class="' + classes.shopNowButton + '">' +
                    '<a href="https://store.maxis.com.my/PlanList/#Principal">SHOP NOW</a>' +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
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
            'z-index: 9999;' +
            'top: 0px;' +
            'left: 0px;' +
        '}' +
        selectors.content + ' {' +
            'background-color: white;' +
            'position: absolute;' +
            'width: 500px;' +
            'height: 330px;' +
            'padding: 15px;' +
            'border-radius: 11px;' +
            'border: 0px none rgb(51, 51, 51);' +
            'box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 3px 1px;' +
        '}' +
        selectors.closeButton + ' {' +
            'float: right;' +
            'font-weight: bolder;' +
            'font-size: 2rem;' +
            'line-height: 0.75;' +
            'cursor: pointer;' +
        '}' +
        selectors.title + ' {' +
            'font-family: Calibri, sans-serif;' +
            'color: #115e67;' +
            'font-size: 26px;' +
            'text-align: center;' +
            'padding-top: 16px;' +
            'padding-bottom: 15px;' +
            'left: 33px;' +
        '}' +
        selectors.item + ' {' +
            'font-family: Roboto, sans-serif;' +
            'font-size: 16px;' +
            'position: absolute;' +
            'width: 356px;' +
            'padding: 5px;' +
            'line-height: normal;' +
        '}' +
        selectors.item1 + ' {' +
            'left: 75px;' +
            'top: 85px;' +
        '}' +
        selectors.item2 + ' {' +
            'left: 75px;' +
            'top: 162px;' +
        '}' +
        selectors.image1 + ' {' +
            'position: absolute;' +
            'left: 38px;' +
            'top: 94px;' +
            'width: 20px;' +
            'height: 20px;' +
        '}' +
        selectors.image2 + ' {' +
            'position: absolute;' +
            'left: 39px;' +
            'top: 166px;' +
            'width: 20px;' +
            'height: 20px;' +
        '}' +
        selectors.shopNowButton + ' {' +
            'position: absolute;' +
            'left: 81px;' +
            'top: 229px;' +
            'width: 332px;' +
            'height: 50px;' +
            'background-color: rgb(64, 199, 6);' +
            'font-family: Roboto, sans-serif;' +
            'border-radius: 14px;' +
            'font-size: 16px;' +
            'font-weight: bold;' +
            'text-align: center;' +
        '}' +
        selectors.shopNowButton + ' a {' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'width: 100%;' +
            'height: 100%;' +
            'color: white;' +
        '}' +
        selectors.shopNowButton + ' a:hover {' +
            'text-decoration: none;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:click' + variationId, window,
            function (event) {
                if (event.target === Insider.dom(selectors.closeButton).nodes[0] ||
                    event.target === Insider.dom(selectors.overlay).nodes[0]) {
                    if (typeof Insider.__external.sendCustomGoal === 'function') {
                        Insider.__external.sendCustomGoal(builderId, 811, true);
                    } else {
                        Insider.logger.log('sendCustomGoal is not a function');
                    }

                    Insider.storage.session.set({
                        name: 'ins-pop-up-done-opt-99272',
                        value: true,
                    });

                    Insider.dom(selectors.overlay).remove();
                }
            });

        Insider.eventManager.once('click.shopNowButton:click' + variationId, selectors.shopNowButton, function () {
            Insider.storage.session.set({
                name: 'ins-pop-up-done-opt-99272',
                value: true,
            });
        }
        );
    };

    !Insider.campaign.isControlGroup(variationId) && popupDone === false && self.init();
})({});

true;
/* OPT-99272 END */