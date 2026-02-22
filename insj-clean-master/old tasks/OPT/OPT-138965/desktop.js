/* OPT-107384 START */
((self) => { /* OPT-138965 */
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1355 : 1354; /* OPT-138965 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let hasCartHovered = false; /* OPT-138965 */

    const campaignConfig = {
        threshold: 250,
        textBeforeThreshold: 'Proceed to checkout',
        textAfterThreshold: 'Checkout with free shipping'
    };

    const classes = {
        shipping: `ins-free-shipping-${ variationId }`,
        goal: `sp-custom-${ variationId }`,
        style: `ins-custom-styles-${ variationId }`,
        hover: `ins-custom-hover-${ variationId }`, /* OPT-122037 */
        changeFontSize: `ins-change-font-size-${ variationId }`, /* OPT-138965 */
    };

    /* OPT-138965 START */
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        buttonWrapper: '.toolbar__action a',
        buttonText: '.toolbar__action>.button[ng-click="tci.checkoutFromCartPopup()"]',
        cartIcon: '.toolbar__list:has([ng-show="toolbarCart"])',
        popupButton: '.button__text.ng-binding:contains(CHECKOUT)',
        cartPopup: '.cart-popup'
    });
    /* OPT-138965 END */

    self.init = () => { /* OPT-138965 */
        if (!isControlGroup) {
            self.reset();
            self.setCss();
            self.setButton();
        } else {
            if (Insider.systemRules.call('getTotalCartAmount') >= campaignConfig.threshold) {
                Insider.dom(selectors.buttonWrapper).addClass(classes.goal);
            } else {
                Insider.dom(selectors.buttonWrapper).removeClass(classes.goal);
            }
        }

        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.style).remove();
    };

    self.setCss = function () {
        const { shipping, hover, changeFontSize } = selectors; /* OPT-138965 */
        /* OPT-122037 START */
        const style =
        `${ shipping } {
            padding: .2em 1em !important;
        }
        ${ hover }:hover {
            color: #fff !important;
            background-color: #000 !important;
        }
        /* OPT-138965 START */
        ${ changeFontSize } {
            font-size: 1.1rem !important;
            text-transform: uppercase;
        }`;
        /* OPT-138965 END */
        /* OPT-122037 END */

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    /* OPT-138965 START */
    self.setButton = () => {
        const { buttonWrapper, buttonText } = selectors;
        const { shipping, goal, hover } = classes;
        const { threshold, textAfterThreshold, textBeforeThreshold } = campaignConfig;
        const $buttonWrapper = Insider.dom(buttonWrapper);
        const $buttonText = Insider.dom(buttonText);

        $buttonWrapper.addClass(hover); /* OPT-122037 */

        if (Insider.systemRules.call('getTotalCartAmount') >= threshold) {
            $buttonWrapper.addClass(`${ shipping } ${ goal }`);

            $buttonText.text(textAfterThreshold);
        } else {
            $buttonWrapper.removeClass(`${ shipping } ${ goal }`);

            $buttonText.text(textBeforeThreshold);
        }
    };

    self.setEvents = () => {
        const eventName = isMobile ? 'touchend' : 'mouseover';
        const { changeFontSize, goal } = classes;
        const { popupButton, cartIcon, cartPopup } = selectors;
        const { threshold, textAfterThreshold } = campaignConfig;

        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
            const isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');

            if (Insider.systemRules.call('getTotalCartAmount') >= threshold) {
                if (!isControlGroup) {
                    self.setButton();

                    isOnCategoryPage && Insider.dom(popupButton).addClass(`${ changeFontSize } ${ goal }`)
                        .text(textAfterThreshold);
                }

                (Insider.dom(cartPopup).exists() || (isOnCategoryPage && hasCartHovered)) &&
                    Insider.campaign.custom.show(variationId);

                hasCartHovered = false;
            }
        });
        /* OPT-138965 END */

        Insider.eventManager.once(`${ eventName }.cart:icon:hover:${ variationId }`, cartIcon, () => {
            if (Insider.systemRules.call('getTotalCartAmount') >= threshold) {
                Insider.campaign.custom.show(variationId);

                hasCartHovered = true; /* OPT-138965 */
            }
        });
    };

    self.init();
})({});

false;
/* OPT-107384 END */