/* OPT-138405 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 433 : 434; /* OPT-194014 */
    const otherCampaignBuilderId = isDesktop ? 406 : 407;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const otherCampaignVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(otherCampaignBuilderId);
    const classes = {
        style: `ins-style-${ variationId }`,
        container: `ins-container-${ variationId }`,
        textContainer: `ins-text-container-${ variationId }`,
        productContainer: `ins-product-container-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        addToCart: `ins-add-to-cart-${ variationId }`,
        otherCampaignContainer: `ins-container-${ otherCampaignVariationId }`,
        hideElement: `ins-hide-element-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        /* OPT-183557 START */
        productItem: `ins-product-${ variationId }`,
        sliderWrapper: `ins-slider-wrapper-${ variationId }`,
        sliderPrev: `ins-slider-prev-${ variationId }`,
        sliderNext: `ins-slider-next-${ variationId }`,
        /* OPT-183557 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#gift-options-cart',
    });

    const config = {
        /* OPT-194014 START */
        products: [
            {
                image: 'https://www.sussan.com.au/media/catalog/product/0/4/040296_436_01.jpg',
                id: '1_3915300049',
                url: 'https://www.sussan.com.au/tropical-paradise-silk-eye-mask',
                price: '9.95',
                productAttributes: {
                    productMainId: '1411068',
                    superAttributePayload: '[{"name":"super_attribute[93]","value":"2686"},{"name":"super_attribute[187]","value":"373"}]'
                }
            },
            {
                image: 'https://www.sussan.com.au/media/catalog/product/0/4/040204_106_01.jpg',
                id: '1_3929200049',
                url: 'https://www.sussan.com.au/snuggle-sock',
                price: '12.95',
                productAttributes: {
                    productMainId: '1423144',
                    superAttributePayload: '[{"name":"super_attribute[93]","value":"2125"},{"name":"super_attribute[187]","value":"5680"}]'
                }
            },
            {
                image: 'https://www.sussan.com.au/media/catalog/product/0/3/039916_656_01.jpg',
                id: '1_3919000063',
                url: 'https://www.sussan.com.au/fluffy-slipper-1-039916',
                price: '19.95',
                productAttributes: {
                    productMainId: '1415058',
                    superAttributePayload: '[{"name":"super_attribute[93]","value":"3622"},{"name":"super_attribute[187]","value":"180"}]'
                }
            },
            {
                image: 'https://www.sussan.com.au/media/catalog/product/0/4/041115_100_01_1.jpg',
                id: '1_3991500053',
                url: 'https://www.sussan.com.au/sussan-large-cotton-bag-1-041115',
                price: '2',
                productAttributes: {
                    productMainId: '1407507',
                    superAttributePayload: '[{"name":"super_attribute[93]","value":"3751"},{"name":"super_attribute[187]","value":"373"}]'
                }
            }
        ],
        headerText: 'Don\'t Forget the Finishing Touch',
        secondHeaderText: 'Pair your new PJs with the perfect slippers.',
        addToCartText: 'ADD TO BAG - ',
        categoryKeyWord: 'Sleepwear',
        addToCartGoalId: 64,
        /* OPT-194014 END */
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId]
            : variationId && Insider.dom(selectors.appendLocation).exists() && Insider.fns
                .has(Insider.fns.stringify(Insider.systemRules.call('getPaidProducts')), config.categoryKeyWord)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.hideOtherCampaign(); /* OPT-194014 */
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

    /* OPT-194014 START */
    self.hideOtherCampaign = () => {
        const { otherCampaignContainer } = selectors;

        Insider.fns.onElementLoaded(otherCampaignContainer, () => {
            Insider.dom(otherCampaignContainer).addClass(classes.hideElement);
        }).listen();
    };
    /* OPT-194014 END */

    self.buildCSS = () => {
        /* OPT-183557 START */
        const { container, textContainer, productContainer, productItem, productImage, addToCart,
            sliderWrapper, sliderNext, sliderPrev, hideElement } = selectors;

        const customStyle =
        `${ container } {
            padding: 12px;
            flex-direction: column;
            align-items: center;
            width: 100%;
            display: flex;
            margin-bottom: 20px;
            margin: 0 auto;
            position: relative; 
        }
        ${ textContainer } {
            text-align: center;
            color: #000000;
            line-height: 1.4;
            font-family: 'aktiv-grotesk';
            padding: 10px;
            font-weight: 400;
            max-width: 45%;
            font-size: 16px; 
        }
        ${ productContainer } {
            display: flex;
            gap: 5px;
            margin-bottom: 10px;
            padding: 5px;
        }
        ${ productImage } {
            width: 190px; /* OPT-155767 */
        }
        ${ sliderWrapper } {
            display: flex;
            transition: transform 0.3s ease-in-out;
            gap: 5px;
        }
        ${ sliderPrev }, ${ sliderNext } {
            color: black;
            background: none;
            border: none;
            font-size: 20px;
            font-weight: 200;
            cursor: pointer;
            position: absolute;
            z-index: 999;
            top: 50%;
            display:none;
        }
        ${ sliderPrev } {
            transform: translateX(-1450%);
        }
        ${ sliderNext } {
            transform: translateX(1450%);
        }
        ${ addToCart } {
            font-family: 'aktiv-grotesk';
            background: #847870;
            color: white;
            font-weight: 500;
            text-align: center;
            padding: 5px;
            font-size: 1.2rem;
            cursor: pointer;
        }
        ${ hideElement } {
            display: none !important;
        }
        @media only screen and (max-width: 768px) {
            ${ textContainer } {
                font-size: 12px;
                max-width: unset;
            }
            ${ productContainer } {
                transition: transform 0.3s ease-in-out;
                overflow: hidden;
                width: 305px;
                padding: 5px 0;
            }
            ${ productItem } {
                width: 190px; 
            }
            ${ productItem } {
                width: 150px;
                flex-shrink: 0;
            }
            ${ sliderPrev }, ${ sliderNext } {
                display:block;
            }
        }
        /* OPT-183557 END */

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
                max-width: unset; /* OPT-155767 */
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        /* OPT-183557 START */
        const { container, textContainer, productContainer,
            productItem, productImage, addToCart, sliderWrapper, sliderNext, sliderPrev, goal } = classes;
        const { products, headerText, addToCartText, secondHeaderText } = config; /* OPT-194014 */

        const productHTML = products.map((product, index) => {
            const { url, image, price } = product;
            const productsItems = `
            <div class="${ productItem }">
                <a href="${ url }">
                    <img src="${ image }" class="${ productImage }">
                </a>
                <div class="${ addToCart }" data-index="${ index }">
                    ${ addToCartText }$${ price }
                </div>
            </div>`;

            return productsItems;
        }).join('');

        const recommendedProductsHTML = `
        <div class="${ container } ${ goal }">
            <div class="${ textContainer }">
                <span>${ headerText }</span><br>
                <span>${ secondHeaderText }</span> <!-- OPT-194014 -->
            </div>
            <div class="${ sliderPrev }">&lt;</div>
            <div class="${ productContainer }">
                <div class="${ sliderWrapper }">
                    ${ productHTML }
                </div>
            </div>
            <div class="${ sliderNext }">&gt;</div>
        </div>`;
        /* OPT-183557 END */

        Insider.dom(selectors.appendLocation).after(recommendedProductsHTML);
    };

    self.setEvent = () => {
        /* OPT-183557 START */
        const { sliderNext, sliderPrev, addToCart } = selectors;
        const { products } = config;
        let currentSlide = 0;

        Insider.eventManager.once(`click.slider:${ variationId }`, `${ sliderPrev }, ${ sliderNext }`,
            ({ currentTarget }) => {
                const $currentTarget = Insider.dom(currentTarget);
                const productsLength = products.length;

                if ($currentTarget.is(sliderPrev)) {
                    currentSlide = currentSlide > 0 ? currentSlide - 1 : productsLength - 2;
                } else if ($currentTarget.is(sliderNext)) {
                    currentSlide = currentSlide < productsLength - 2 ? currentSlide + 1 : 0;
                }

                self.updateSlider(currentSlide);
            });

        Insider.eventManager.once(`resize.change:size:${ variationId }`, window, Insider.fns.debounce(() => {
            currentSlide = 0;

            self.updateSlider(currentSlide);
        }, 200));

        Insider.eventManager.once(`click.added:to:cart:${ variationId }`, addToCart, (event) => {
            const index = Insider.dom(event.target).attr('data-index');

            self.addToCart(products[index]);
        });
    };

    self.updateSlider = (currentSlide) => {
        const translateXValue = -(currentSlide * 155);

        Insider.dom(selectors.sliderWrapper).css('transform', `translateX(${ translateXValue }px)`);
    };
    /* OPT-183557 END */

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

        Insider.utils.opt.sendCustomGoal(builderId, config.addToCartGoalId, true); /* OPT-176682 */
    };

    return self.init();
})({});
/* OPT-138405 END */