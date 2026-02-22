/* OPT-147050 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 4056 : 4055;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        guestTitle: '.message-inner .super_extra_leg_invalid_para_two',
        guestButton: '.guest_button_class',
        guestBadge: '.passenger_with_login_or_guest div',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.hideGuestBadges();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, hide } = selectors;

        Insider.dom(style).remove();

        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.hide } {
            display: none !important;   
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideGuestBadges = () => {
        const { guestTitle, guestButton, guestBadge } = selectors;
        const { hide } = classes;

        Insider.dom(guestTitle).addClass(hide);
        Insider.dom(guestBadge).not(guestButton).addClass(hide);
    };

    return self.init();
})({});
/* OPT-147050 END */
