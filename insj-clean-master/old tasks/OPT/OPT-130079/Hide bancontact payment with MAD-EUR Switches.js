/* OPT-119731 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();

    var builderId = {
        fr_FR: isDesktop ? 3408 : 3413,
        es_ES: isDesktop ? 3519 : 3532,
        it_IT: isDesktop ? 3531 : 3533,
        en_US: isDesktop ? 3407 : 3409,
    }[Insider.systemRules.call('getLang')];

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var bancontactText = 'Bancontact';

    var classes = {
        hidden: 'ins-hide-bancontact-payment-' + variationId,
        checkObserver: 'ins-mutation-observer-' + variationId,
    };

    var selectors = {
        bancontact: isDesktop ? '.text:contains(' + bancontactText + ')' :
            'span.payment-logo:contains(' + bancontactText + ')',
        switchContainer: '.ins-custom-container-switch-' + variationId,
        activeCurrency: '.ins-active-currency-' + variationId,
        paymentLogo: 'span.payment-logo',
    };

    self.init = function () {
        if (variationId && !isControlGroup) {
            Insider.fns.onElementLoaded(selectors.switchContainer, function () {
                self.setEvents();
            }).listen();
        }
    };

    self.setEvents = function () {
        var $bancontactPayment = Insider.dom(selectors.bancontact);

        if (Insider.dom(selectors.activeCurrency).text() === 'MAD') {
            self.hideBancontactPayment($bancontactPayment); /* OPT-130079 */
        }

        if (!$bancontactPayment.hasClass(classes.checkObserver)) {
            new MutationObserver(function () {
                $bancontactPayment = Insider.dom(selectors.bancontact);

                switch (Insider.dom(selectors.activeCurrency).text()) {
                    case 'MAD': {
                        self.hideBancontactPayment($bancontactPayment); /* OPT-130079 */
                        break;
                    }
                    case 'EUR': {
                        self.showBancontactPayment($bancontactPayment); /* OPT-130079 */
                        break;
                    }
                }
            }).observe(Insider.dom(selectors.switchContainer).nodes[0], { attributes: true });

            $bancontactPayment.addClass(classes.checkObserver);
        }
    };

    self.hideBancontactPayment = function ($bancontactPayment) {
        isDesktop ? $bancontactPayment.closest(selectors.paymentLogo).parent().addClass(classes.hidden).hide() :
            $bancontactPayment.hide();
            
    };

    self.showBancontactPayment = function ($bancontactPayment) {
        isDesktop ? $bancontactPayment.closest(selectors.paymentLogo).parent().removeClass(classes.hidden).show() :
            $bancontactPayment.show();
    };

    self.init();
})({});

true;
/* OPT-119731 END */