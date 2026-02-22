/* OPT-130096 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 619 : 620;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = {
        productPageButton: 'button.add-to-cart',
        categoryPageButton: 'button.add-to-cart-global',
        addToCartPopUp: '.quick-view-dialog',
    };

    self.init = () => {
        if (variationId) {
            if (!isControlGroup) {
                self.listenAddToCart();
            }

            self.addGoalClasses();

            Insider.campaign.custom.show(variationId);
        }
    };

    self.listenAddToCart = () => {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener((url, response, method) => {
                if (method === 'POST' && url.indexOf('/Cart-AddProduct') > -1) {
                    window.location.href = 'https://www.aldoshoes.in/cart';
                }
            });
        } else {
            Insider.logger.log('ajaxListener is not a function');
        }
    };

    self.addGoalClasses = () => {
        if (Insider.systemRules.call('isOnProductPage')) {
            Insider.dom(selectors.productPageButton).addClass(classes.goal);
        } else if (Insider.systemRules.call('isOnCategoryPage')) {
            self.listenAddToCartPopUp();
        }
    };

    self.listenAddToCartPopUp = () => {
        const { addToCartPopUp, categoryPageButton } = selectors;

        Insider.fns.onElementLoaded(addToCartPopUp, Insider.fns.debounce(() => {
            Insider.dom(categoryPageButton).addClass(classes.goal);

            self.listenAddToCartPopUp();
        }, 400)).listen();
    };

    self.init();
})({});

false;
/* OPT-130096 END */