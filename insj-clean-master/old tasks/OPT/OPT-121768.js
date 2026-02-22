/* OPT-121768 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 208 : 209;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let productQuantity = 0;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        header: `ins-header-${ variationId }`,
        dot: `ins-dot-${ variationId }`,
        title: `ins-title-${ variationId }`,
        quantityBar: `ins-quantity-bar-${ variationId }`,
        outerBar: `ins-outer-bar-${ variationId }`,
        innerBar: `ins-inner-bar-${ variationId }`,
    };
    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.getProductQuantity = () => {
        const productID = (Insider.systemRules.call('getCurrentProduct') || {}).id || -1;

        if (productID !== -1) {
            Insider.request.get({
                url: `https://recommendation.api.useinsider.com/10008299/en_IN/product/details/${ productID }?details=true&`,
                success(response) {
                    productQuantity = ((response.data || [])[0].product_attributes || {}).quantity || 0;

                    if (productQuantity > 0 && Insider.systemRules.call('getCurrentProduct').quantity > 0) {
                        self.init();
                    }
                },
                error(error) {
                    Insider.logger.log(error);
                },
                parse: true,
            });
        }
    };

    self.init = () => {
        if (!isControlGroup) {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { customWrapper, style } = selectors;

        Insider.dom(`${ customWrapper }, ${ style }`).remove();
    };

    self.setCSS = () => {
        const { customWrapper, header, dot, title, quantityBar, outerBar, innerBar } = selectors;
        const style =
        `${ customWrapper } {
            width: 100%;
            margin: 15px 0 0;
            padding-right: ${ isDesktop ? '0' : '15px' };
        }
        ${ header } {
            display: flex;
            align-items: center;
            margin-bottom: 12px;
        }
        ${ dot } {
            width: 10px;
            height: 10px;
            border-radius: 10px;
            background-color: #000000;
            margin-right: 10px;
        }
        ${ title } {
            font-family: BentonSans-Book;
            font-size: 20px;
            font-style: normal;
            font-weight: 300;
            color: #000000;
        }
        ${ quantityBar } {
            width: 100%;
            height: 25px;
        }
        ${ outerBar } {
            width: 100%;
            height: 100%;
            border: 1px solid #000000;
            border-radius: 15px;
            background-color: #ffffff;
            overflow: hidden;
        }
        ${ innerBar } {
            background-color: #F9E2E7;
            width: ${ self.adjustBarWidth() }%;
            height: 100%;
        }
        @media (orientation: landscape) {
            ${ customWrapper } {
                padding-right: 0;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.adjustBarWidth = () => {
        const percentage = (productQuantity / ((Math.floor(productQuantity / 100) + 1) * 100)) * 100;

        return percentage;
    };

    self.buildHTML = () => {
        const { customWrapper, header, dot, title, quantityBar, outerBar, innerBar } = classes;

        const HTML =
        `<div class="${ customWrapper }">
            <div class="${ header }">
                <span class="${ dot }"></span>
                <div class="${ title }">Only ${ productQuantity } Units Left</div>
            </div>
            <div class="${ quantityBar }">
                <div class="${ outerBar }">
                    <div class="${ innerBar }"></div>
                </div>
            </div>
        </div>`;

        Insider.dom('.vs-stock-msg').after(HTML);
    };

    variationId && Insider.systemRules.call('isOnProductPage') && self.getProductQuantity();
})({});

false;
/* OPT-121768 END */