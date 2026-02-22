/* OPT-153362 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 167 : 168;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const addToCartGoalId = isDesktop ? 12 : 13;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-preview-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        clubDiscount: `ins-club-discount-${ variationId }`,
        saleDiscount: `ins-sale-discount-${ variationId }`,
        flex: `ins-flex-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        saleBadge: '.badge-sale',
        clubBadge: '.pdp-right-panel-wrapper .price.price-vip',
        saleAppendLocation: '.price-now',
        clubAppendLocation: '.pdp-right-panel-wrapper .price.price-vip',
        pricingWrapper: '.pricing-wrapper',
        sizePicker: '.size-picker',
        addToCarButton: '.add-to-cart__button',
        originalPrice: '.price-standard .amount',
        vipPrice: '.price-vip .amount'
    });

    const { saleBadge, clubBadge } = selectors;

    const isSale = Insider.dom(saleBadge).length > 0;
    const isClub = Insider.dom(clubBadge).length > 0;

    self.init = () => {
        if (variationId && (isSale || isClub)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCampaign();
            }

            return true;
        }
    };

    self.buildCampaign = () => {
        self.reset();
        self.buildCSS();
        self.buildHtml();
        self.setEvents();
    };

    self.reset = () => {
        const { style, flex, wrapper } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
        Insider.dom(flex).removeClass(classes.flex);
    };

    self.buildCSS = () => {
        const { wrapper, saleDiscount, flex } = selectors;

        const customStyle =
        `${ wrapper } {
            width: 130px;
            font-family: "Myriad Pro Bold", sans-serif !important;
        }
        ${ saleDiscount } {
            box-sizing: border-box;
            color: ${ isSale ? 'rgb(203, 51, 59)' : 'rgb(0, 0, 0)' };
            display: inline;
            font-family: "Myriad Pro Bold", sans-serif !important;
            font-size:  28px;
            font-weight:  500;
            letter-spacing: 0.1px;
            line-height: 16px;
            margin-left: 8px;
        }
        ${ flex } {
            display: flex !important;
            align-items: baseline;
        }
        @media (max-width: 1119px) {
            ${ wrapper } {
                width: 100% !important;
                margin-top: 8px;
                margin-bottom: ${ isSale ? '24' : '8' }px;
            }
            ${ saleDiscount } {
                margin-left: 0px !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { saleDiscount, goal, flex, wrapper } = classes;
        const { clubAppendLocation, pricingWrapper, saleAppendLocation } = selectors;

        const discountBadge =
        `<div class="${ wrapper } ${ goal }">
            <h4 class="${ saleDiscount }">%${ self.calculateDiscount() } OFF</h4>
        </div>`;

        Insider.dom(isSale ? saleAppendLocation : clubAppendLocation).after(discountBadge);

        if (isDesktop) {
            Insider.dom(pricingWrapper).addClass(flex);
        }
    };

    self.calculateDiscount = () => {
        const { vipPrice, originalPrice: originalPriceSelector } = selectors;

        const originalPrice = Insider.dom(originalPriceSelector).text().replace(/\D/g, '');
        const price = Insider.dom(vipPrice).text().replace(/\D/g, '');

        return Math.round((originalPrice - price) /  originalPrice * 100);
    };

    self.setEvents = () => {
        const { addToCarButton, sizePicker } = selectors;

        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, addToCarButton, () => {
            Insider.utils.opt.sendCustomGoal(builderId, addToCartGoalId, true);
        });

        Insider.eventManager.once(`click.size.picker:${ variationId }`, sizePicker, () => {
            self.buildCampaign();
        });
    };

    return self.init();
})({});
/* OPT-153362 END */