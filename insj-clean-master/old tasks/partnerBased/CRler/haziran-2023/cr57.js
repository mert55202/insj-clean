/* OPT-125707 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 91 : 90;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const productLinks = {
        productOne: 'https://happynest.vn/shop/SMS4ECI14E/may-rua-bat-bosch-sms4eci14e.html',
        productTwo: 'https://happynest.vn/shop/PXX675DC1E/bep-tu-bosch-pxx675dc1e-serie-8.html',
        productThree: 'https://happynest.vn/shop/ULTTYMKL/may-bat-muoi-thong-minh-ultty-mkl.html',
    };

    const goalIds = {
        addToCartGoalId: 103,
        productOnePageView: 104,
        productTwoPageView: 105,
        productThreePageView: 106,
    };

    const selectors = {
        partnerAddButton: '.btn.btn--blueWhite',
        partnerPurchaseButton: '.btn.btn--blue',
    };

    self.init = () => {
        const { productOne, productTwo, productThree } = productLinks;
        const storageControl = Insider.storage.localStorage.get(`sp-camp-${ variationId }`);
        const { productOnePageView, productTwoPageView, productThreePageView } = goalIds;

        if (variationId && storageControl) {
            if (Insider.fns.hasParameter(productOne)) {
                self.sendGoal(productOnePageView);

                self.setEvents();
            } else if (Insider.fns.hasParameter(productTwo)) {
                self.sendGoal(productTwoPageView);

                self.setEvents();
            } else if (Insider.fns.hasParameter(productThree)) {
                self.sendGoal(productThreePageView);

                self.setEvents();
            }
        }
    };

    self.sendGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.setEvents = () => {
        const { partnerAddButton, partnerPurchaseButton } = selectors;
        const eventName = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(`${ eventName }.products:add:to:cart`,
            `${ partnerAddButton }, ${ partnerPurchaseButton }`, () => {
                if (Insider.storage.localStorage.get(`sp-camp-${ variationId }`)) {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, goalIds.addToCartGoalId, true);
                    } else {
                        Insider.logger.log('sendCustomGoal is not a function');
                    }
                }
            });
    };

    self.init();
})({});

true;
/* OPT-125707 END */

Insider.dom(templateConfig.selectors.smartRecommenderMainWrapper + ' .btn').css('overflow', 'visible', 'important'); /* OPT-125281 */