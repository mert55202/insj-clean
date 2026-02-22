/* OPT-138405 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 145 : 146;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-style-${ variationId }`,
        container: `ins-container-${ variationId }`,
        textContainer: `ins-text-container-${ variationId }`,
        productContainer: `ins-product-container-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        addToCart: `ins-add-to-cart-${ variationId }`,
        redProductButton: `ins-red-product-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#gift-options-cart',
    });

    const config = {
        text: 'Sportsgirl is proud to partner with headspace to raise funds for the headspace National Youth Mental Health Foundation. 50 cents from every purchase of our Sportsgirl reusable canvas tote bags will be donated directly to headspace.',
        redProduct: {
            image: 'https://www.sportsgirl.com.au/media/catalog/product/0/7/073368_600_01.jpg?optimize=low&bg-color=255,255,255&fit=bounds&height=1081&width=908&canvas=908:1081',
            id: '1156369_red',
            superAttributePayload: '[{"name":"super_attribute[93]","value":"3265"},{"name":"super_attribute[187]","value":"373"}]'
        },
        blueProduct: {
            image: 'https://www.sportsgirl.com.au/media/catalog/product/0/7/073368_016_01.jpg?optimize=low&bg-color=255,255,255&fit=bounds&height=1081&width=908&canvas=908:1081',
            id: '1156369_blue',
            superAttributePayload: '[{"name":"super_attribute[93]","value":"1291"},{"name":"super_attribute[187]","value":"373"}]'
        },
        addToCartText: 'ADD TO BAG'
    };

    self.init = () => {
        if (variationId && Insider.dom(selectors.appendLocation).exists()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvent();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, container } = selectors;

        Insider.dom(`${ style }, ${ container }`).remove();
    };

    self.buildCSS = () => {
        const { container, textContainer, productContainer, productImage, addToCart } = selectors;

        const customStyle =
        `${ container } {
            background-color: #c3c3c3;
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 54.5rem;
            margin-bottom: 20px;
        }
        ${ textContainer } {
            width: 83%;
            margin: 15px 0 7px 0;
            font-style: italic;
            text-align: center;
            color: black;
            font-size: 1.45rem;
            line-height: 1.4;
            font-family: 'Calibri Light', sans-serif;
        }
        ${ productContainer } {
            display: flex;
            justify-content: center;
            background: white;
            padding: 5px;
            gap: 5px;
            margin-bottom: 10px;
        }
        ${ productImage } {
            width: 170px;
        }
        ${ addToCart } {
            font-family: 'Fira Sans Condensed', Helvetica, Arial, sans-serif;
            background: black;
            color: white;
            font-weight: 500;
            text-align: center;
            padding: 5px;
            font-size: 1.2rem;
            cursor: pointer;
        }
        @media only screen and (max-width: 480px) {
            ${ container } {
                padding: 10px;
                width: 100%;
            }
            ${ productContainer } {
                margin-bottom: 5px;
            }
            ${ textContainer } {
                width: 100%;
                margin: 5px 0 7px 0;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { container, textContainer, productContainer, productImage, addToCart, redProductButton, goal } = classes;
        const { text, redProduct, blueProduct, addToCartText } = config;

        const recommendedProductsHTML =
        `<div class="${ container } ${ goal }">
            <div class="${ textContainer }">${ text }</div>
            <div class="${ productContainer }">
                <div>
                    <img src="${ redProduct.image }" class="${ productImage }">
                    <div class="${ addToCart } ${ redProductButton }">${ addToCartText }</div>
                </div>
                <div>
                    <img src="${ blueProduct.image }" class="${ productImage }">
                    <div class="${ addToCart }">${ addToCartText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).after(recommendedProductsHTML);
    };

    self.setEvent = () => {
        const { redProduct, blueProduct } = config;

        Insider.eventManager.once(`click.added:to:cart:${ variationId }`, selectors.addToCart, (event) => {
            if (Insider.dom(event.target).hasClass(classes.redProductButton)) {
                self.addToCart(redProduct);
            } else {
                self.addToCart(blueProduct);
            }
        });
    };

    self.addToCart = (payload) => {
        const { id, superAttributePayload } = payload;

        Insider.systemRules.call('spAddToCart').addToBasket(id, undefined, {
            product: {
                product_attributes: {
                    super_attribute_array: superAttributePayload
                }
            }
        });
    };

    return self.init();
})({});
/* OPT-138405 END */