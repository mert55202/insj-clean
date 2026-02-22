/* OPT-141282 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1240 : 1241;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let cartAmount = Insider.systemRules.call('getTotalCartAmount');
    const addToCartGoalId = 22;
    let cartProductList = Insider.utils.cart.getCartProductStorage() || [];

    const productPayload = {
        id: '7046950_ea',
        name: 'Ovation%20Brut%20Cuvee%20750mL',
        price: 40,
        originalPrice: 40,
        img: 'https://www.firstchoiceliquor.com.au/-/media/images/products/generic_sparkling.ashx?h=520&productId=7046950_ea',
        url: 'https://www.firstchoiceliquor.com.au/sparkling/ovation-brut-cuvee-750ml_7046950?uom=ea#fromsearch=true',
        cats: [
            'Sparkling'
        ],
        quantity: 1
    };

    let promotionProductExists = cartProductList.some((product) => product.id === productPayload.id);

    const classes = {
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        title: `ins-title-${ variationId }`,
        productWrapper: `ins-product-wrapper-${ variationId }`,
        imageWrapper: `ins-image-wrapper-${ variationId }`,
        image: `ins-image-${ variationId }`,
        infoWrapper: `ins-info-wrapper-${ variationId }`,
        brand: `ins-brand-${ variationId }`,
        name: `ins-name-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        priceWrapper: `ins-price-wrapper-${ variationId }`,
        priceSymbol: `ins-price-symbol-${ variationId }`,
        priceAmount: `ins-price-amount-${ variationId }`,
        displayNone: `ins-display-none-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.open .cart-items:first'
    });

    const config = {
        titleText: 'ADD A CHIRSTMAS GIFT',
        brandText: 'Ovation',
        productName: 'Brut Cuvee 750mL',
        addToCartText: 'Add to cart',
        priceText: '40',
        imageLink: 'https://image.useinsider.com/firstchoiceliquor/defaultImageLibrary/product-1698858318.jpeg',
        productLink: 'https://www.firstchoiceliquor.com.au/sparkling/ovation-brut-cuvee-750ml_7046950?uom=ea#fromsearch=true',
    };

    self.init = () => {
        if (variationId && (Insider.systemRules.call('getTotalCartAmount') > 0 ||
            Insider.systemRules.call('getCartCount') > 0)) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId) && !promotionProductExists) {
                    self.reset();
                    self.buildCss();
                    self.buildHtml();
                }

                self.setEvents();

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { customWrapper, style } = selectors;

        Insider.dom(`${ customWrapper }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { customWrapper, title, productWrapper, imageWrapper, image, infoWrapper, brand, name, addToCartButton,
            priceWrapper, priceSymbol, priceAmount, displayNone } = selectors;

        const style =
        `${ customWrapper } {
            background: #ffffff;
        }
        ${ title } {
            text-align: center;
            background: #fbaa19;
            color: #333;
            display: block;
            font-family: MetricWeb-Bold,Verdana,Geneva,Tahoma,sans-serif;
            font-size: 13px;
            font-weight: 400;
            height: 20px;
            line-height: 20px;
            overflow: hidden;
            padding: 0 5px 0 10px;
            text-overflow: ellipsis;
            text-transform: uppercase;
            transition: all .2s ease-in-out;
            white-space: nowrap;
            z-index: 2;
        }
        ${ productWrapper } {
            display: flex;
            padding: 10px 9px 15px 9px;
        }
        ${ imageWrapper } {
            width: 90px;
            margin-right: 10px;
        }
        ${ image } {
            background-image: url(${ config.imageLink });
            background-position: 50%;
            background-repeat: no-repeat;
            background-size: contain;
            display: block;
            width: 100%;
            height: 100%;
        }
        ${ infoWrapper } {
            display: flex;
            flex-direction: column;
            flex-grow: 1;
            flex-shrink: 1;
        }
        ${ brand } {
            font-family: MetricWeb-Bold,Verdana,Geneva,Tahoma,sans-serif;
            font-size: 21px;
            color: #333333;
            line-height: 1;
        }
        ${ name } {
            color: #333333;
            font-size: 15px;
            font-weight: 400;
            line-height: 1;
            margin-bottom: 10px;
            font-family: MetricWeb-Regular,Verdana,Geneva,Tahoma,sans-serif;
        }
        ${ brand }:hover, ${ name }:hover {
            text-decoration: underline;
        }
        ${ addToCartButton } {
            display: flex;
            align-items: center;
            background: #fbaa19;
            border-radius: 4px;
            color: #333;
            cursor: pointer;
            font-family: MetricWeb-Bold,Verdana,Geneva,Tahoma,sans-serif;
            font-size: 16px;
            font-weight: 400;
            height: 40px;
            isolation: isolate;
            justify-content: center;
            line-height: 1;
            outline: none;
            padding: 0 20px;
            pointer-events: all;
            position: relative;
            text-align: center;
            width: fit-content;
            gap: 5px;
            transition: background-color .2s ease-in-out,border-color .2s ease-in-out,color .2s ease-in-out;
        }
        ${ isDesktop ? `
        ${ addToCartButton }:hover {
            background: #333;
            color: #fff;
        }
        ${ addToCartButton }:hover span {
            color: #fbaa19;
        }` : '' }
        ${ addToCartButton } span {
            font-size: 24px;
        }
        ${ priceWrapper } {
            display: flex;
            align-items: center;
        }
        ${ priceSymbol } {
            margin-top: -8px;
            font-size: 15px;
            display: inline-block;
            vertical-align: top;
            font-family: MetricWeb-Bold,Verdana,Geneva,Tahoma,sans-serif;
        }
        ${ priceAmount } {
            display: inline-block;
            vertical-align: top;
            font-family: MetricWeb-Bold,Verdana,Geneva,Tahoma,sans-serif;
            font-weight: 400;
            font-size: 26px;
        }
        ${ displayNone } {
            display: none !important;
        }
        @media screen and (min-width: 640px) {
            ${ imageWrapper } {
                width: 120px;
                height: 90px;
            }
            ${ priceAmount } {
                font-size: 30px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { customWrapper, title, productWrapper, imageWrapper, image, infoWrapper, brand, name,
            addToCartButton, priceWrapper, priceSymbol, priceAmount, join } = classes;

        const { titleText, brandText, productName, addToCartText, priceText, productLink } = config;

        const html =
        `<div class="${ customWrapper }">
            <div class="${ title }">${ titleText }</div>
            <div class="${ productWrapper }">
                <div class="${ imageWrapper }">
                    <a class="${ image }" href="${ productLink }"></a>
                </div>
                <div class="${ infoWrapper }">
                    <a href="${ productLink }" class="${ brand }">${ brandText }</a>
                    <a href="${ productLink }" class="${ name }">${ productName }</a>
                    <div class="${ addToCartButton } ${ join }">
                        <span class="icon brand-icon brand-icon-cart" aria-hidden="true" role="presentation"></span>
                        <div>${ addToCartText }</div>
                    </div>
                </div>
                <div class="${ priceWrapper }">
                    <span class="${ priceSymbol }">$</span>
                    <span class="${ priceAmount }">${ priceText }</span>
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).prepend(html);
    };

    self.setEvents = () => {
        const { addToCartButton } = selectors;
        const eventType = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventType }.add:to:cart:${ variationId }`, addToCartButton, () => {
            self.addProductToCart();
        });

        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
            const newAmount = Insider.systemRules.call('getTotalCartAmount');

            cartProductList = Insider.utils.cart.getCartProductStorage() || [];

            promotionProductExists = cartProductList.some((product) => product.id === productPayload.id);

            if (promotionProductExists) {
                self.reset();
            } else {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCss();
                    self.buildHtml();
                }

                Insider.campaign.custom.show(variationId);
            }

            if (newAmount > cartAmount) {
                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, addToCartGoalId, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }
            }

            cartAmount = newAmount;
        });
    };

    self.addProductToCart = () => {
        Insider.systemRules.call('spAddToCart').addToBasket(productPayload.id, false, { product: productPayload });
    };

    self.init();
})({});
/* OPT-141282 END */