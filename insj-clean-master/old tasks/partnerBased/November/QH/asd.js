/* OPT-103372 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1755 : 1754;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isAllReadyShaken = false;
    var isCampaignVisible;

    var classes = {
        style: 'ins-custom-style-' + variationId,
        shakeEffect: 'ins-shake-effect-' + variationId,
        adjustText: 'ins-adjust-text-' + variationId,
        joinLog: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        cartIconSelector: isMobile ? '.shopping-cart-qty' : '#lblUrunAdet'
    });

    self.init = function () {
        self.reset();
        self.addCSS();
        self.addEvents();
        self.showCampaign();
    };

    self.reset = function () {
        Insider.dom(selectors.style).remove();

        Insider.dom(selectors.cartIconSelector)
            .removeClass(classes.shakeEffect + ' ' + classes.adjustText + ' ' + classes.joinLog);

        isCampaignVisible = false;
    };

    self.addCSS = function () {
        var styleTag =
        'btnsepeteAt.ems-added {background:red !important;}';

        Insider.dom('<style>').addClass(classes.style).html(styleTag).appendTo('head');
    };

    self.addEvents = function () {
        Insider.eventManager.once('click.add:to:cart:' + variationId, '.btnsepeteAt, .grid-remove a', function () {
            setTimeout(function () {
                self.showCampaign();
            }, 1000);
        });

        Insider.eventManager.once('cart:amount:update.' + variationId, function () {
            setTimeout(function () {
                self.showCampaign();
            }, 1000);
        });
    };

    self.showCampaign = function () {
        self.checkProductCount();

        if (isCampaignVisible && !isAllReadyShaken) {
            !Insider.campaign.isControlGroup(variationId) && self.startShaking();

            isAllReadyShaken = true;

            Insider.campaign.custom.show(variationId);
        }
    };

    self.checkProductCount = function () {
        isCampaignVisible = (Number(Insider.dom(selectors.cartIconSelector + (isMobile ? ':first' : '')).text()) > 0);
    };

    self.startShaking = function () {
        self.checkProductCount();

        if (isCampaignVisible) {
            Insider.dom(selectors.cartIconSelector).toggleClass(classes.shakeEffect);

            Insider.dom(selectors.cartIconSelector).addClass(classes.adjustText + ' ' + classes.joinLog);

            setTimeout(function () {
                Insider.dom(selectors.cartIconSelector).toggleClass(classes.shakeEffect);
            }, 250);

            setTimeout(function () {
                self.startShaking();
            }, 2000);
        } else {
            Insider.dom(selectors.cartIconSelector).removeClass(classes.adjustText);

            isAllReadyShaken = false;

            setTimeout(function () {
                self.startShaking();
            }, 2000);
        }

        if (isMobile) {
            Insider.eventManager.once('touchend.click:basket:' + variationId, '.go-cart', function () {
                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            });
        }
    };

    self.init();
})({});

false;
/* OPT-103372 END */