/* OPT-138405 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    /* OPT-182894 START */
    const builderId = isDesktop ? 433 : 434;
    const otherCampaignBuilderId = isDesktop ? 377 : 378;
    /* OPT-182894 END */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const otherCampaignVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(otherCampaignBuilderId);

    const classes = {
        style: `ins-style-${ variationId }`,
        container: `ins-container-${ variationId }`,
        textContainer: `ins-text-container-${ variationId }`,
        productContainer: `ins-product-container-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        addToCart: `ins-add-to-cart-${ variationId }`,
        firstProductButton: `ins-first-product-button-${ variationId }`, /* OPT-176682 */
        goal: `sp-custom-${ variationId }-1`,
        /* OPT-182894 START */
        otherCampaignContainer: `ins-container-${ otherCampaignVariationId }`,
        hideElement: `ins-hide-element-${ variationId }`,
        /* OPT-182894 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#gift-options-cart',
    });

    const config = {
        /* OPT-176682 START */
        /* OPT-182894 START */
        firstLine: 'Don\'t Forget the Finishing Touch!',
        secondLine: 'Pair your new PJs with the perfect slippers.',
        firstProduct: {
            image: 'https://www.sussan.com.au/media/catalog/product/0/4/040480_400_01.jpg',
            id: '1_3936700063',
            url: 'https://www.sussan.com.au/floral-terry-slipper',
            productAttributes: {
                productMainId: '1430686',
                superAttributePayload: '[{"name":"super_attribute[93]","value":"1291"},{"name":"super_attribute[187]","value":"180"}]'
            }
        },
        secondProduct: {
            image: 'https://www.sussan.com.au/media/catalog/product/0/4/040567_729_01.jpg',
            id: '1_3940500063',
            url: 'https://www.sussan.com.au/butter-pom-pom-slipper',
            productAttributes: {
                productMainId: '1435779',
                superAttributePayload: '[{"name":"super_attribute[93]","value":"2914"},{"name":"super_attribute[187]","value":"180"}]'
            }
        },
        addToCartGoalId: 64,
        categoryKeyWord: 'Sleepwear',
        /* OPT-182894 END */
        addToCartText: 'ADD TO BAG - $24.95'
        /* OPT-176682 END */
    };

    self.init = () => {
        /* OPT-182894 START */
        if (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId]
            : variationId && Insider.dom(selectors.appendLocation).exists() && Insider.fns
                .has(Insider.fns.stringify(Insider.systemRules.call('getPaidProducts')), config.categoryKeyWord)) {
            /* OPT-182894 END */
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.hideOtherCampaign();
                self.buildCSS();
                self.buildHTML();
                self.setEvent();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, container, hideElement } = selectors;

        Insider.dom(`${ style }, ${ container }`).remove();

        Insider.dom(hideElement).removeClass(classes.hideElement);
    };

    self.hideOtherCampaign = () => {
        const { otherCampaignContainer } = selectors;

        Insider.fns.onElementLoaded(otherCampaignContainer, () => {
            Insider.dom(otherCampaignContainer).addClass(classes.hideElement);
        }).listen();
    };

    self.buildCSS = () => {
        const { container, textContainer, productContainer, productImage, addToCart, hideElement } = selectors;

        const customStyle =
        `${ container } {
            /* OPT-155767 START */
            padding: 12px;
            justify-content: space-between;
            flex-direction: row;
            align-items: flex-start;
            /* OPT-155767 END */
            width: 100%;
            display: flex;
            margin-bottom: 20px;
            margin: 0 auto;
        }
        ${ textContainer } {
            text-align: center;
            color: black;
            line-height: 1.4;
            /* OPT-176682 START */
            font-family: 'aktiv-grotesk';
            padding: 10px;
            /* OPT-176682 END */
            /* OPT-155767 START */
            font-weight: 400;
            display: flex;
            max-width: 45%;
            font-size: ${ isDesktop ? '13px' : '12px' };
            flex-direction: column;
            /* OPT-155767 END */
            margin: auto; /* OPT-182894 */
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
            width: 190px; /* OPT-155767 */
        }
        ${ addToCart } {
            font-family: 'aktiv-grotesk'; /* OPT-176682 */
            background: #847870;
            color: white;
            font-weight: 500;
            text-align: center;
            padding: 5px;
            font-size: 1.2rem;
            cursor: pointer;
        }
        /* OPT-182894 START */
        ${ hideElement } {
            display: none !important;
        }
        /* OPT-182894 END */
        @media only screen and (max-width: 480px) {
            ${ container } {
                padding: 10px;
                width: 100%;
                flex-direction: column; /* OPT-155767 */
            }
            ${ productContainer } {
                margin-bottom: 5px;
            }
            ${ textContainer } {
                width: 100%;
                margin: 5px 0 7px 0;
                max-width: unset; /* OPT-155767 */
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        /* OPT-176682 START */
        const { container, textContainer, productContainer, productImage, addToCart, firstProductButton, goal }
            = classes;
        const { firstLine, secondLine, firstProduct, secondProduct, addToCartText } = config;
        /* OPT-176682 END */

        /* OPT-155767 START */
        const recommendedProductsHTML =
        `<div class="${ container } ${ goal }">
            <div class="${ textContainer }">
                <span>${ firstLine }</span>
                <br>
                <span>${ secondLine }</span>
            </div>
            <div class="${ productContainer }">
                <div>
                    <!-- OPT-176682 START -->
                    <a href="${ firstProduct.url }">
                        <img src="${ firstProduct.image }" class="${ productImage }">
                    </a>
                    <div class="${ addToCart } ${ firstProductButton }">${ addToCartText }</div>
                    <!-- OPT-176682 END -->
                </div>
                <div>
                    <!-- OPT-176682 START -->
                    <a href="${ secondProduct.url }">
                        <img src="${ secondProduct.image }" class="${ productImage }">
                    </a>
                    <!-- OPT-176682 END -->
                    <div class="${ addToCart }">${ addToCartText }</div>
                </div>
            </div>
        </div>`;
        /* OPT-155767 END */

        Insider.dom(selectors.appendLocation).after(recommendedProductsHTML);
    };

    self.setEvent = () => {
        const { firstProduct, secondProduct } = config; /* OPT-176682 */

        Insider.eventManager.once(`click.added:to:cart:${ variationId }`, selectors.addToCart, (event) => {
            /* OPT-176682 START */
            if (Insider.dom(event.target).hasClass(classes.firstProductButton)) {
                self.addToCart(firstProduct);
            } else {
                self.addToCart(secondProduct);
            }
            /* OPT-176682 END */
        });
    };

    self.addToCart = (payload) => {
        /* OPT-176682 START */
        const { id, productAttributes } = payload;
        const { productMainId, superAttributePayload } = productAttributes;
        /* OPT-176682 END */

        Insider.systemRules.call('spAddToCart').addToBasket(id, undefined, {
            product: {
                product_attributes: {
                    product_main_id: productMainId, /* OPT-176682 */
                    super_attribute_array: superAttributePayload
                }
            }
        });

        Insider.utils.opt.sendCustomGoal(builderId, config.addToCartGoalId, true); /* OPT-182894 */
    };

    return self.init();
})({});
/* OPT-138405 END */