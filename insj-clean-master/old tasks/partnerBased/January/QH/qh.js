/* OPT-103741 START */
(function (self) {
    'use strict';

    const isOnCartPage = Insider.systemRules.call('isOnCartPage'); /* OPT-109373 */
    /* QH-112210 START */
    const isInPrivatePages = Insider.fns.hasParameter('checkout/#shipping')
        || Insider.fns.hasParameter('checkout/#payment');
    const appendSelectorControl = isInPrivatePages ? '.checkout-container' : '.opc-block-summary span.title';
    const mobileAppendSelector = isOnCartPage ? '.page-header' : appendSelectorControl;
    /* QH-112210 START */

    /* OPT-110532 START */
    const isOnChangeLocation = Insider.fns.hasParameter('checkout/#shipping')
        || Insider.fns.hasParameter('/checkout/cart') || Insider.fns.hasParameter('checkout/#payment'); /* QH-112210 */

    const partnerItemCountSelector = '.items-in-cart .title';
    /* OPT-110532 END */

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 236 : 235; /* OPT-110532 */
    var variationId = Insider.campaign.userSegment.get()[builderId];
    var cartAmount = 0;
    var isOnCheckoutPage = Insider.fns.hasParameter('/checkout') && !Insider.fns.hasParameter('/checkout/cart');
    var isOnCheckout = Insider.fns.hasParameter('/checkout');
    var desktopAppendSelector =  isOnCheckoutPage ? '.opc-block-summary span.title' : '.panel-heading';
    var appendSelector = isMobile ? mobileAppendSelector : desktopAppendSelector;

    /* OPT-109373 START */
    if (isOnCartPage && !isMobile) {
        appendSelector = `${ appendSelector }, .cart-summary > strong:first`;
    }
    /* OPT-109373 END */

    var countriesInfo = {
        en_US: {
            textStart: 'You are ',
            textEnd: ' away from free shipping.',
            thresholdAmount: 450,
            currency: '$',
            successText: 'Free Shipping Obtained'
        },
        es_ES: {
            textStart: 'Te faltan ',
            textEnd: ' para el envío gratuito.',
            thresholdAmount: 289,
            currency: '€',
            successText: 'Envío gratuito obtenido'
        },
        fr_FR: {
            textStart: 'Il vous manque ',
            textEnd: ' pour bénéficier de la livraison gratuite.',
            thresholdAmount: 291,
            currency: '€',
            successText: 'Obtention d&#39;une livraison gratuite'
        },
        it_IT: {
            textStart: 'Ti mancano ',
            textEnd: ' per beneficiare della spedizione gratuita.',
            thresholdAmount: 350,
            currency: '€',
            successText: 'Spedizione gratuita ottenuta'
        },
        de_DE: {
            textStart: 'Ihnen fehlen ',
            textEnd: ' für den kostenlosen Versand.',
            thresholdAmount: 294,
            currency: '€',
            successText: 'Kostenloser Versand erhalten',
        }
    }[Insider.systemRules.call('getLang')]
        || {
            textStart: 'Il vous manque ',
            textEnd: ' pour bénéficier de la livraison gratuite.',
            thresholdAmount: 294,
            currency: '€',
            successText: 'Obtention d&#39;une livraison gratuite'
        }; 

    var classes = {
        style: 'ins-custom-style-' + variationId,
        progressBarWrapper: 'ins-progress-bar-wrapper-' + variationId,
        sliderWrapper: 'ins-slider-wrapper-' + variationId,
        firstPageWrapper: 'ins-first-page-wrapper-' + variationId,
        remainingText: 'ins-remaining-text-' + variationId,
        remainingBarWrapper: 'ins-remaining-bar-' + variationId,
        remainingBarFill: 'ins-remaining-bar-fill-' + variationId,
        secondPageWrapper: 'ins-second-page-wrapper-' + variationId,
        successText: 'ins-success-text-' + variationId,
        successBar: 'ins-success-bar-' + variationId,
        displayNone: 'ins-display-none-' + variationId
    };

    var selectors = {};

    Object.keys(classes).forEach(function (key) {
        selectors[key] = '.' + classes[key];
    });

    self.init = function () {
        self.reset();
        self.setEvents();

        if (Insider.systemRules.call('getTotalCartAmount') > 0) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                Insider.fns.onElementLoaded(appendSelector, function () {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                    self.readjustElements();
                }).listen();
            }

            return true;
        }

        return false;
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.progressBarWrapper).remove();

        Insider.dom(selectors.displayNone).removeClass(classes.displayNone);
    };

    self.setEvents = function () {
        Insider.eventManager.once('cart:amount:update.adjust:progress:bar:' + variationId, function () {
            if (Insider.dom(selectors.progressBarWrapper).exists()) {
                self.readjustElements();
            } else {
                self.init();
            }
        });

        Insider.fns.onElementLoaded(appendSelector, function (element) {
            Insider.dom(element).addClass('ins-append-element-' + variationId);
        }).listen();

        Insider.eventManager.once(isMobile ? 'touchend' : 'click' + '.progress:bar:' + variationId,
            selectors.progressBarWrapper, function () {
                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            });

        Insider.fns.onElementLoaded('.totals.sub .price', function () {
            self.readjustElements();
        }).listen();
    };

    self.buildCSS = function () {
        var styleHTML =
        selectors.progressBarWrapper + ' {' +
            'width: 100%;' +
            'height: 58px;' +
            'overflow: hidden;' +
            'font-size: 15px;' +
            'font-weight: bold;' +
            'color: #E0E0E0;' +
            'cursor: pointer;' +
            'margin-bottom: 20px;' +
            (isInPrivatePages && 'margin-top: 15px;') + /* QH-112294 */
        '}' +
        ((isMobile && isOnCartPage) ? selectors.progressBarWrapper + ' {' +
            'height: 68px;' +
            'padding-top: 20px;' +
            'margin-bottom: -10px;' +
        '}' : '') +
        selectors.sliderWrapper + ' {' +
            'width: 100%;' +
            'height: 100%;' +
            'display: flex;' +
            'transform: translateX(0);' +
            'transition: transform .5s ease-in;' +
        '}' +
        selectors.firstPageWrapper + ', ' +
        selectors.secondPageWrapper + ' {' +
            'min-width: 100%;' +
            'height: 100%;' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'justify-content: center;' +
            'gap: ' + (isMobile ? 5 : 10) + 'px;' +
            (isMobile ? 'flex-direction: column;' : '') +
        '}' +
        selectors.secondPageWrapper + ' {' +
            'visibility: hidden;' +
        '}' +
        selectors.remainingBarWrapper + ' {' +
            'width: 300px;' +
            'height: 10px;' +
            'background-color: #E0E0E0;' +
        '}' +
        selectors.remainingBarFill + ' {' +
            'height: 100%;' +
            'width: 0;' +
            'background-color: #fdc300 ;' +
            'transition: width 1s ease-out;' +
        '}' +
        selectors.successText + ', ' +
        selectors.remainingText + ' {' +
            'color: #827d7d;' +
            'text-align: center;' +
            'width: 85%;' +
        '}' +
        selectors.successBar + ' {' +
            'width: 300px;' +
            'height: 10px;' +
            'background-color: #1C9409  ;' +
        '}' +
        selectors.displayNone + ' {' +
            'display: none !important;' +
        '}' +
        partnerItemCountSelector + ' {' +
            'top: 78px !important;' +
        '}';
        /* (isMobile ? selectors.successText + ' {' +
            'font-size: 11px;' +
        '}' : '') QH-112294 */

        Insider.dom('<style>').addClass(classes.style).html(styleHTML).appendTo('head');
    };

    self.buildHTML = function () {
        var html =
        '<div class="' + classes.progressBarWrapper + '">' +
            '<div class="' + classes.sliderWrapper + '">' +
                '<div class="' + classes.firstPageWrapper + '">' +
                    '<div class="' + classes.remainingText + '">' + self.getRemainingText() + '</div>' +
                    '<div class="' + classes.remainingBarWrapper + '">' +
                        '<div class="' + classes.remainingBarFill + '"></div>' +
                    '</div>' +
                '</div>' +
                '<div class="' + classes.secondPageWrapper + '">' +
                    '<div class="' + classes.successText + '">' + countriesInfo.successText + '</div>' +
                    '<div class="' + classes.successBar + '"></div>' +
                '</div>' +
            '</div>' +
        '</div>';

        isOnChangeLocation ? Insider.dom('.ins-append-element-' + variationId).before(html)
            : Insider.dom('.ins-append-element-' + variationId).after(html); /* OPT-110532 */
    };

    self.getRemainingText = function () {
        if (Insider.systemRules.call('getCurrency') === 'USD') {
            cartAmount = isOnCheckout ?
                parseFloat(Insider.dom('.totals.sub .price').text().replace(',' , '. ').substring(1)) : /* OPT-109373 */
                Insider.storage.localStorage.get('total-cart-amount');
        } else {
            cartAmount = Insider.systemRules.call('getTotalCartAmount');
        }

        var remainingAmount = (countriesInfo.thresholdAmount - cartAmount).toFixed(2);

        if (remainingAmount < 0) {
            remainingAmount = 0;
        }

        var remainingText = countriesInfo.textStart + remainingAmount + countriesInfo.currency + countriesInfo.textEnd;

        return remainingText;
    };

    self.readjustElements = function () {
        self.adjustRemainingText();
        self.adjustProgressBarFillWidth();
        self.adjustSlidePosition();
    };

    self.adjustRemainingText = function () {
        Insider.dom(selectors.remainingText).text(self.getRemainingText());
    };

    self.adjustProgressBarFillWidth = function () {
        var fillPercent = self.getFillPercent();

        Insider.dom(selectors.remainingBarFill).css('width', fillPercent + '%');
    };

    self.getFillPercent = function () {
        if (Insider.systemRules.call('getCurrency') === 'USD') {
            cartAmount = isOnCheckout ?
                parseFloat(Insider.dom('.totals.sub .price').text().replace(',' , '. ').substring(1)) : /* OPT-109373 */
                Insider.storage.localStorage.get('total-cart-amount');
        } else {
            cartAmount = Insider.systemRules.call('getTotalCartAmount');
        }

        var fillPercent = (cartAmount / countriesInfo.thresholdAmount) * 100;

        if (fillPercent >= 100) {
            return 100;
        }

        return fillPercent;
    };

    self.adjustSlidePosition = function () {
        /* OPT-109373 START */
        if (self.getFillPercent() === 100) {
            Insider.dom(selectors.sliderWrapper).css('transform', 'translateX(-100%)');
            Insider.dom(selectors.secondPageWrapper).css('visibility', 'visible');
            Insider.dom(selectors.firstPageWrapper).css('visibility', 'hidden');
        } else {
            Insider.dom(selectors.sliderWrapper).css('transform', 'translateX(0%)');
            Insider.dom(selectors.secondPageWrapper).css('visibility', 'hidden');
        }
        /* OPT-109373 END */
    };

    return self.init();
})({});
/* OPT-103741 END */