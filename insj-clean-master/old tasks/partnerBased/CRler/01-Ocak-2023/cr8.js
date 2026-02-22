/* OPT-147881 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 4591 : 4592;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        join: `sp-custom-${ variationId }-1`,
        openedCouponCodeArea: `ins-opened-coupon-code-area-${ variationId }`,
    };

    const selectors = {
        partnerAddCouponButton: 'button[data-qa-cart_coupon_add_button="true"]',
        partnerCouponCodeArea: 'span[data-qa-cart_add_coupon]'
    };

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.partnerCouponCodeArea, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.openCouponArea();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { openedCouponCodeArea, join } = classes;

        const $couponAreaElement = Insider.dom(selectors.partnerCouponCodeArea).parent();

        $couponAreaElement.removeClass(openedCouponCodeArea).parent().removeClass(join);
    };

    self.openCouponArea = () => {
        const { openedCouponCodeArea, join } = classes;
        const { partnerAddCouponButton, partnerCouponCodeArea } = selectors;

        if (!Insider.dom(partnerAddCouponButton).exists()) {
            const $couponAreaElement = Insider.dom(partnerCouponCodeArea).parent();

            $couponAreaElement.addClass(openedCouponCodeArea).click();

            $couponAreaElement.parent().addClass(join);
        }

    };

    return self.init();
})({});
/* OPT-147881 END */