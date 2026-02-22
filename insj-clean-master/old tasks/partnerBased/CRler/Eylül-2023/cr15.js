/* OPT-135384 START */
(function (self) {
    'use strict';

    /* OPT-136361 START */
    var language = Insider.systemRules.call('getLang');
    var isDesktop = Insider.browser.isDesktop();
    /* OPT-136361 END */
    var builderId = {
        'en_US': {
            mobile: 3484,
            web: 3480
        },
        'zh_tw': {
            mobile: 3481,
            web: 3478
        },
        'zh-cn': {
            mobile: 3483,
            web: 3479
        }
    }[language][Insider.browser.getPlatform()];

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isAdjustmentRequired = false;
    var adjustedMarginValue = 0;

    var config = {
        'en_US': {
            welcome: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Welcome-1694002792.jpeg',
                offerText: 'Enjoy $50 Welcome Offers'
            },
            shopping: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Shopping-1693787127.jpeg',
                offerText: 'Earn Shopping Rewards'
            },
            birthday: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Birthday-1693787149.png',
                offerText: 'Birthday Gift'
            },
            member: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Member-1693787139.jpeg',
                offerText: 'Member Exclusive Discount'
            }
        },
        'zh_tw': {
            welcome: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Welcome-1694002792.jpeg',
                offerText: '享有$50迎新優惠'
            },
            shopping: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Shopping-1693787127.jpeg',
                offerText: '購物回贈 '
            },
            birthday: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Birthday-1693787149.png',
                offerText: '生日優惠'
            },
            member: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Member-1693787139.jpeg',
                offerText: '會員獨家折扣'
            }
        },
        'zh-cn': {
            welcome: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Welcome-1694002792.jpeg',
                offerText: '享有$50迎新优惠'
            },
            shopping: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Shopping-1693787127.jpeg',
                offerText: '购物回赠'
            },
            birthday: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Birthday-1693787149.png',
                offerText: '生日优惠'
            },
            member: {
                iconLink: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Member-1693787139.jpeg',
                offerText: '会员独家折扣'
            }
        }
    }[Insider.systemRules.call('getLang')];

    var classes = {
        wrapper: 'ins-custom-offers-' + variationId,
        offerContainer: 'ins-custom-offer-container-' + variationId,
        icon: 'ins-custom-offer-icon-' + variationId,
        text: 'ins-custom-offer-text-' + variationId,
        join: 'sp-custom-' + variationId + '-1',
        style: 'ins-custom-offers-style-' + variationId,
        marginAdjusted: 'ins-custom-margin-adjusted-' + variationId,
        overflowAdjusted: 'ins-custom-overflow-adjusted-' + variationId,
        row: 'ins-row-' + variationId /* OPT-136361 */
    };

    var selectors = Insider.fns.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {
        rightSection: '.right-register',
        loginButton: '.left-login button',
        appendLocation: '.right-register form',
        loginTitle: '.titleOne',
        registerTitle: '.right-register h1',
        loginSection: '.loginPage',
        registerButton: '.right-register button'
    });

    self.init = function () {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, function () {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    isAdjustmentRequired = self.isAdjustmentRequired();

                    self.reset();
                    isAdjustmentRequired && self.adjustPartnerSection();
                    self.setCSS();
                    self.buildHTML();
                    self.setEvents();
                }

                self.setJoinClass();

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.isAdjustmentRequired = function () {
        var $rightSection = Insider.dom(selectors.rightSection).getNode(0);
        var $loginButton = Insider.dom(selectors.loginButton).getNode(0);

        if (Insider.fns.isFunction(($rightSection || {}).getBoundingClientRect) &&
            Insider.fns.isFunction(($loginButton || {}).getBoundingClientRect)) {
            return $loginButton.getBoundingClientRect().top > $rightSection.getBoundingClientRect().top;
        }

        return false;
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ',' + selectors.style).remove();
    };

    self.adjustPartnerSection = function () {
        var $loginTitle = Insider.dom(selectors.loginTitle);
        var $loginTitleNode = $loginTitle.getNode(0);
        var $registerTitle = Insider.dom(selectors.registerTitle);
        var $registerTitleNode = $registerTitle.getNode(0);

        if (Insider.fns.isFunction(($loginTitleNode || {}).getBoundingClientRect) &&
            Insider.fns.isFunction(($registerTitleNode || {}).getBoundingClientRect)) {
            var loginSectionPaddingDifference =
            $loginTitle.css('padding-top').replace('px', '') -
            $loginTitle.css('padding-bottom').replace('px', '');
            var loginSectionCenter = $loginTitleNode.getBoundingClientRect().top +
                ($loginTitle.height() + loginSectionPaddingDifference) / 2;
            var registerTitleCenter = $registerTitleNode.getBoundingClientRect().top +
                $registerTitle.height() / 2;

            adjustedMarginValue = (loginSectionCenter - registerTitleCenter);

            Insider.dom(selectors.appendLocation).addClass(classes.marginAdjusted);
            Insider.dom(selectors.loginSection).addClass(classes.overflowAdjusted);
        }
    };

    self.setCSS = function () {
        /* OPT-136361 START */
        var isEnglish = language === 'en_US';
        var desktopWidthValue = (isEnglish ? '500px;' : '420px;');
        /* OPT-136361 END */

        var styleText =
        selectors.wrapper + ' {' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'flex-direction: column;' +
            'margin: ' + (isAdjustmentRequired ? '35px' : '50px') + ' auto 0 auto;' +
            'width: ' + (isDesktop ? desktopWidthValue : 'max-content;') + /* OPT-136361 */
        '}' +
        selectors.offerContainer + ' {' +
            'display: flex;' +
            'justify-content: flex-start;' +
            'align-items: center;' +
            'gap: 5px;' +
            'width: 100% !important;' +
            'font-size: 14px;' +
            'color: #333;' +
        '}' +
        /* OPT-136361 START */
        selectors.row + ' {' +
            'display: inline-flex;' +
            'width: -webkit-fill-available;' +
            'width: -moz-available;' +
            'width: fill-available;' +
            'text-align: left;' +
        '}' +
        selectors.row + ' > div:nth-child(odd) {' +
            'margin-right: 20px;' +
        '}' +
        '@media screen and (min-width: 1200px) and (max-width: 1225px) {' +
            selectors.row + ' > div:nth-child(odd) {' +
                'margin-right: ' + (isEnglish ? '5px;' : '20px;') +
            '}' +
        '}' +
        /* OPT-136361 END */
        selectors.icon + ' {' +
            'width: 55px;' +
        '}' +
        (isAdjustmentRequired ?
            (selectors.overflowAdjusted + ' {' +
                'overflow: visible !important;' +
            '}' +
            selectors.marginAdjusted + ' {' +
                'margin-top: ' + adjustedMarginValue + 'px;' +
            '}') :
            '');

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var htmlText =
        '<div class="' + classes.wrapper + ' ' + classes.join + '">' +
            self.buildOfferHTML() +
        '</div>';

        Insider.dom(selectors.appendLocation).after(htmlText);
    };

    self.buildOfferHTML = function () {
        var offerHTML =
        Insider.fns.keys(config).reduce(function (accumulator, offerType, index) {
            var isEvenIndex = index % 2 === 0; /* OPT-136361 */

            accumulator +=
            (isDesktop && isEvenIndex ? '<div class="' + classes.row + '">' : '') + /* OPT-136361 */
                '<div class="' + classes.offerContainer + '">' +
                    '<img src="' + config[offerType].iconLink + '" class="' + classes.icon + '">' +
                    '<div class="' + classes.text + '">' + config[offerType].offerText + '</div>' +
                '</div>' +
            (isDesktop && !isEvenIndex ? '</div>' : ''); /* OPT-136361 */

            return accumulator;
        }, '');

        return offerHTML;
    };

    self.setEvents = function () {
        Insider.eventManager.once('orientationchange.orientation:change:' + variationId, window, function () {
            setTimeout(self.init, 50);
        });
    };

    self.setJoinClass = function () {
        var eventType = Insider.browser.isMobile() ? 'touchend' : 'click';

        Insider.eventManager.once(eventType + '.register:button:' + variationId, selectors.registerButton,
            function () {
                Insider.campaign.custom.storeJoinLog(variationId);
                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            });
    };

    self.init();
})({});

false;
/* OPT-135384 END */