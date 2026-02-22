/* OPT-107384 START */
(function (self) {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1210 : 1209;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let isCampaignShown = false;

    const campaignConfig = {
        threshold: 250,
        textBeforeThreshold: 'Proceed to checkout',
        textAfterThreshold: 'Checkout with free shipping'
    };

    const classes = {
        shipping: `ins-free-shipping-${ variationId }`,
        goal: `sp-custom-${ variationId }`,
        style: `ins-custom-styles-${ variationId }`,
        hover: `ins-custom-hover-${ variationId }` /* OPT-122037 */
    };

    const selectors = {
        buttonWrapper: '.toolbar__action a',
        buttonText: '.toolbar__action>.button[ng-click="tci.checkoutFromCartPopup()"]',
        cartIcon: '.toolbar__list'
    };

    Object.keys(classes).forEach(function (key) {
        selectors[key] = `.${ classes[key] }`;
    });

    self.init = function () {
        if (!isControlGroup) {
            self.reset();
            self.setCss();
            self.setButton();
        } else {
            if (Insider.systemRules.call('getTotalCartAmount') >= campaignConfig.threshold) {
                Insider.dom(selectors.buttonWrapper).addClass(`${ classes.goal }`);
            } else {
                Insider.dom(selectors.buttonWrapper).removeClass(`${ classes.goal }`);
            }
        }

        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.style).remove();
    };

    self.setCss = function () {
        /* OPT-122037 START */
        const style =
        `${ selectors.shipping } {
            padding: .2em 1em !important;
        }
        ${ selectors.hover }:hover {
            color: #fff !important;
            background-color: #000 !important;
        }`;
        /* OPT-122037 END */

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setButton = function () {
        Insider.dom(selectors.buttonWrapper).addClass(`${ classes.hover }`); /* OPT-122037 */

        if (Insider.systemRules.call('getTotalCartAmount') >= campaignConfig.threshold) {
            Insider.dom(selectors.buttonWrapper).addClass(`${ classes.shipping } ${ classes.goal }`);

            Insider.dom(selectors.buttonText).text(campaignConfig.textAfterThreshold);
        } else {
            Insider.dom(selectors.buttonWrapper).removeClass(`${ classes.shipping } ${ classes.goal }`);

            Insider.dom(selectors.buttonText).text(campaignConfig.textBeforeThreshold);
        }
    };

    self.setEvents = function () {
        const eventName = isMobile ? 'touchend' : 'mouseover';

        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, function () {
            !isControlGroup && self.setButton();
        });

        Insider.eventManager.once(`${ eventName }.cart:icon:hover:${ variationId }`, selectors.cartIcon, function () {
            if (!isCampaignShown && Insider.systemRules.call('getTotalCartAmount') >= campaignConfig.threshold) {
                isCampaignShown = Insider.campaign.custom.show(variationId);
            }
        });
    };

    self.init();
})({});

false;
/* OPT-107384 END */