/* OPT-164514 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 4157 : 4158;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isFirstVariation = Insider.campaign.getFirstVariationByBuilderId(builderId).vi === variationId;
    const goalIds = {
        addToCart: 809,
        clickVideo: 810
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        productVideo: isDesktop ? '.sm-product-gallery-thumb.video' : '.sm-gallery-mobile__actions',
        addToCarButton: '.add-to-cart__button',
    });

    self.init = () => {
        self.checkProductList();
    };

    self.checkProductList = () => {
        const requestData = {
            partnerName: Insider.partner.name,
            lists: {
                productList_OPT164514: [Insider.systemRules.getCurrentProduct().id]
            }
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/product-list/check',
            data: requestData,
            success(response) {
                if (response.success) {
                    if (response.data.productList_OPT164514.length > 0) {

                        if (!Insider.campaign.isControlGroup(variationId)) {
                            self.reset();
                            self.buildCSS();

                            if (isFirstVariation) {
                                self.buildHtml();

                            }
                        }
                        self.setEvents();

                        Insider.campaign.custom.show(variationId);
                    }
                }
            },
            error(error) {
                Insider.logger.log(`${ error } - variationId: ${ variationId }`);
            },
            parse: true
        });
    };

    self.reset = () => {
        const { style, hide } = selectors;

        Insider.dom(style).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const { hide } = selectors;

        const customStyle =
        `${ hide } {
            display: none !important;
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        Insider.dom(selectors.productVideo).addClass(classes.hide);
    };

    self.setEvents = () => {
        const { addToCarButton, productVideo } = selectors;

        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, addToCarButton, () => {
            Insider.utils.opt.sendCustomGoal(builderId, goalIds['addToCart'], true);
        });

        Insider.eventManager.once(`click.product:video:${ variationId }`, productVideo, () => {
            Insider.utils.opt.sendCustomGoal(builderId, goalIds['clickVideo'], true);
        });
    };

    return self.init();
})({});
/* OPT-164514 END */