/* OPT-117018 START */
(function (self) {
    'use strict';

    var builderIds = {
        web: 682,
        mobile: 683,
        tablet: 684
    };
    var variationId = Insider.campaign.userSegment
        .getActiveVariationByBuilderId(builderIds[Insider.browser.getPlatform()]);

    /* OPT-119267 START */
    var popups = {
        tradeIn: {
            selector: '#hubble-tradein-layer',
            target: 'device'
        },
        care: {
            selector: '#hubble-care-layer',
            target: 'offers'
        },
        confirm: {
            selector: '.confirm-popup',
            target: 'offers'
        }
    };
    /* OPT-119267 END */

    var fields = {
        tradeIn: {
            selector: '.s-option-trade',
            target: 'device',
            cta: '.s-option-trade .hubble-product__options-list'
        },
        device: {
            selector: '.s-option-device',
            target: (Insider.dom('#device').next().nodes[0] || {}).id || 'care', /* OPT-121937 */
            cta: '.s-option-device .hubble-product__options-list'
        },
        storage: {
            selector: '.s-option-storage',
            target: (Insider.dom('#storage').next().nodes[0] || {}).id ? 'color' : 'care', /* OPT-121937 */
            cta: '.s-option-storage .hubble-product__options-list'
        },
        color: {
            selector: '.s-option-color-special',
            target: (Insider.dom('#special-color').next().nodes[0] || {}).id ? 'storage' : 'care', /* OPT-121937 */
            cta: '.s-option-color-special .hubble-product__options-list'
        },
        exclusiveColor: {
            selector: '.s-option-color-special',
            target: fiel
            cta: '.swiper-wrapper'
        },
        care: {
            selector: '.s-option-care',
            target: 'offers',
            cta: '.s-option-care .hubble-product__options-list'
        },
        offers: {
            selector: '.s-option-offer', /* OPT-119267 */
            target: '',
            cta: ''
        }
    };

    /* OPT-119267 START */
    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.setEvents();
        }
    };

    self.setEvents = function () {
        Object.keys(fields).forEach(function (key) {
            Insider.eventManager.once('click.product:field:' + key + ':cta:' + variationId, fields[key].cta,
                function () {
                    setTimeout(function () {
                        !self.isPopupOpen() && fields[fields[key].target] &&
                            (Insider.dom(fields[fields[key].target].selector).nodes[0] || {}).scrollIntoView({
                                behavior: 'smooth'
                            });
                    }, 500);
                });
            });

        Insider.eventManager.once('click.product:field:popup:' + variationId,
            popups.tradeIn.selector + ', ' + popups.care.selector + ', ' + popups.confirm.selector,
            function (event) {
                Object.keys(popups).some(function (popup) {
                    if (Insider.dom(event.currentTarget).closest(popups[popup].selector).exists() &&
                        !self.isPopupOpen()) {
                        (Insider.dom(fields[popups[popup].target].selector).nodes[0] || {}).scrollIntoView({
                            behavior: 'smooth'
                        });

                        return true;
                    }
                });
            });
    };

    self.isPopupOpen = function () {
        return Object.keys(popups).some(function (popup) {
            return Insider.dom(popups[popup].selector).css('display') &&
                Insider.dom(popups[popup].selector).css('display') !== 'none';
        });
    };
    /* OPT-119267 END */

    self.init();
})({});

true;
/* OPT-117018 END */