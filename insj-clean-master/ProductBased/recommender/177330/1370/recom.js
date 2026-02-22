let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-web-smart-recommender-main-wrapper`;
const currency = Insider.systemRules.call('getCurrency'); /* OPT-136682 */
const productId = Insider.systemRules.call('getCurrentProduct').id; /* OPT-167121 */
let isDiscounted = false; /* OPT-170714 */

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: `${ mainWrapper } .ins-web-smart-recommender-body`,
        productWrapper: `${ mainWrapper } .ins-web-smart-recommender-box-item`,
        innerProductWrapper: `${ mainWrapper } .ins-web-smart-recommender-inner-box`,
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: `${ mainWrapper } .ins-add-to-cart-wrapper, ${ mainWrapper } .ins-clone-product-div-button`,
        addToCartContent: `${ mainWrapper } .ins-product-add-to-cart`,
        goToProductWrapper: `${ mainWrapper } .ins-go-to-product-button`,
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-91221 START */
    hooks: {
        /* OPT-167121 START */
        getEndpoint: {
            self: function () {
                let endpoint = this.getEndpoint();

                if (Insider.fns.has(endpoint, 'filter=()*')) {
                    endpoint = endpoint.replace('()*', '');
                }

                return endpoint;
            }
        },
        /* OPT-167121 END */
        generateTemplate: {
            self(endpoint) {
                this.changeOverlayVisibility(false);

                Insider.request.get({
                    url: endpoint,
                    success: function (response1) {
                        Insider.request.get({
                            url: `https://recommendationv2.api.useinsider.com/${ Insider.partner.partnerId }/${ Insider.systemRules.call('getLocale') }/product/details/${ String(productId) }?details=true`, /* OPT-149637 */
                            success: function (response2) {
                                const committedData = Insider.fns.assign(response2.data, response1.data);

                                if (this.insufficientProductCount(committedData)) {
                                    return false;
                                }

                                this.hideByState(false);
                                this.changeOverlayVisibility(true);

                                this.global.proxy
                                    .call(this, 'predictiveFeed', 'buildTemplateForProducts', committedData);
                            }.bind(this),
                            parse: true,
                        });
                    }.bind(this),
                    parse: true,
                });
            }
        },
        /* OPT-136682 START */
        fillGeneralProductContent: {
            after(product) {
                /* OPT-170714 START */
                const productContainer = this.global.itemContainer;
                const { ross_60_price_v2 } = product.product_attributes;
                /* OPT-170714 END */

                productContainer.find('.ins-info-text').text('');
                productContainer.find('.ins-card-icon').addClass('ins-hide-icon');

                /* OPT-170714 START */
                if (ross_60_price_v2) {
                    if (productContainer.find('.ins-product-discount-container').hasClass('ins-hide')) {
                        productContainer.find('.ins-product-discount-container').removeClass('ins-hide');
                        const currentCurrencyUnit = productContainer.find('.ins-product-price').text().trim().split(' ')[1];

                        productContainer.find('.ins-product-price').text(ross_60_price_v2.split(' ')[0] + currentCurrencyUnit);
                        isDiscounted = true;
                    }
                    /* OPT-170714 END */
                }/*else {
                    if (product.discount[currency] > 0) {
                        productContainer.find('.ins-info-text').text('Rossmann Card ile');
                        productContainer.find('.ins-card-icon').removeClass('ins-hide-icon');
                        productContainer.find('.ins-product-price').css('color', '#CC0000', 'important');
                    } else {
                        productContainer.find('.ins-product-price').css('color', '#000000', 'important');
                    }
                } OPT-177330 */
            }
        }
        /* OPT-136682 END */
    }
    /* OPT-91221 END */
};

const setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: `${ mainWrapper } .ins-web-smart-recommender-body-wrapper`,
            ul: `${ mainWrapper } .ins-web-smart-recommender-body`,
            arrowWrapper: `${ mainWrapper } .ins-slider-arrow-wrapper`,
            next: `${ mainWrapper } .ins-slider-next`,
            prev: `${ mainWrapper } .ins-slider-prev`,
            contentWrapper: `.ins-content-wrapper-${ camp.id }`,
            productImageBox: `${ mainWrapper } .ins-product-box .ins-image-box`,
            addToCartText: `${ mainWrapper } .add-to-cart-text`,
            addToCartIcon: `${ mainWrapper } .ins-add-to-cart-icon`,
            addToCart: `${ mainWrapper } .ins-add-product-to-cart-button`,
            productAttributesAndAddToCartWrapper: `${ mainWrapper } .wrap-product-attributes-and-add-to-cart`,
            innerProductWrapper: `${ mainWrapper } .ins-web-smart-recommender-inner-box`,
            productNameWrapper: `${ mainWrapper } .ins-product-name-container`,
            bundleProductBox: `${ mainWrapper } .ins-bundle-product-box` /* OPT-72576 */
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            isAddToCartWithImage: '#{{Add To Cart Button Image Checkbox}}' === 'true',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            isAddToCartTextButtonActive: '#{{Add to Cart Button Type}}' === 'text_button',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background'
        }
    };
};

// Override slider module for this template
const sliderInit = function (callback) {
    setSliderConfig();

    const { settings } = templateConfig.sliderConfig;
    const { elements } = templateConfig.sliderConfig;
    const smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        const recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width() - 100; /* ZEN-73429 */
        const windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        const eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        /* OPT-91221 START */
        Insider.dom(elements.productImageBox).height(eachItemWidth / 2.7);
        Insider.dom(elements.bundleProductBox).width(eachItemWidth * 1.05);
        /* OPT-91221 END */
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        /*    Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
         */
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', `width:${ settings.productNameWidth } !important`);
        }

        if (smartRecommenderSlider.isMultipleRow()) {
            Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
            Insider.dom(elements.arrowWrapper).remove();
            const maxVisibleProductCount = Math.floor(settings.windowItemCount) *
                smartRecommenderSlider.settings.numberOfRows;

            Insider.dom(templateConfig.selectors.productWrapper).each(function (index, element) {
                if (index >= maxVisibleProductCount) {
                    Insider.dom(element).attr('style', 'display: none !important');
                }
            });
        }

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.setAddToCartDimensions = function () {
        if (!settings.isAddToCartTextButtonActive) {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.textActive)
                .addClass(settings.iconActive);
        } else {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.iconActive)
                .addClass(settings.textActive);
        }

        if (settings.addToCartButtonHeight) {
            Insider.dom(elements.addToCart).height(settings.addToCartButtonHeight);
        }

        if (settings.addToCartButtonWidth) {
            Insider.dom(elements.addToCart).width(settings.addToCartButtonWidth);
        }

        if (settings.isAddToCartWithImage) {
            Insider.dom(elements.addToCart).addClass(settings.addToCartWithImageClass);
            Insider.dom(elements.addToCartText).parent().remove();
            Insider.dom(elements.addToCartIcon).remove();
        }
    };

    /* OPT-91221 START */
    smartRecommenderSlider.addToCartTrigger = function () {
        Insider.eventManager.once(`click.bundle:button:${ camp.id }`, `${ mainWrapper } .ins-bundle-button-container`,
            function () {
                Insider.dom(`${ mainWrapper } #button-1508331698331:first`).click();

                setTimeout(function () {
                    Insider.dom(`${ mainWrapper } #button-1508331698331:last`).click();
                }, 1000);

                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(886, 93, true); /* OPT-167121 */
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }
            });

        let bundlePrice = 0;
        /* OPT-133761 START */
        let originalBundlePrice = 0;

        Insider.dom(`${ mainWrapper } .ins-product-price`).accessNodes((element) => {
            originalBundlePrice += parseFloat(Insider.dom(element).text().replace(/\.|₺| /g, '').replace(',', '.'));
        });

        if (originalBundlePrice > 0) {
            Insider.dom(`${ mainWrapper } .ins-original-bundle-price`).text(`${ (originalBundlePrice || '').toFixed(2)
                .replace('.', ',') } TL`);
        }
        /* OPT-133761 END */

        Insider.dom(`${ mainWrapper } .ins-product-discount`).accessNodes(function (element) {
            bundlePrice += parseFloat(Insider.dom(element).text().replace(/\.|₺| /g, '').replace(',', '.'));
        });

        if (bundlePrice > 0) {
            Insider.dom('.ins-bundle-price').text(`${ (bundlePrice || '').toFixed(2).replace('.', ',') } TL`);
        }

        /* OPT-170714 START */
        if (isDiscounted) {
            Insider.dom('.ins-bundle-price').text(Insider.dom('.ins-original-bundle-price').text());
            Insider.dom('.ins-bundle-price').css('color', '#CC0000', 'important');
            Insider.dom('.ins-bundle-price-label:last').css('display', 'none', 'important');
        } else {
            /* OPT-136682 START */
            (bundlePrice === originalBundlePrice) &&
                Insider.dom('.ins-bundle-price-label:last').css('display', 'none', 'important');
            /* OPT-136682 END*/
        }
        /* OPT-170714 END */
    };
    /* OPT-91221 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();
        smartRecommenderSlider.addToCartTrigger();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    /* OPT-91221 START */
    camp.id !== 0 && !(Insider.dom(`.ins-preview-wrapper-${ camp.id } .ins-web-smart-recommender-box-item`) || {}).nodes[1] &&
        Insider.dom(`.ins-preview-wrapper-${ camp.id }`).addClass('ins-display-none');
    /* OPT-91221 END */

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig
};

const templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        src: `${ Insider.__external.EITRI_URL }ins-smart-recommender.js`,
        success: templateInit
    });
} else {
    templateInit();
}

Insider.eventManager.on(`framelessInited${ camp.id }`, templateInit);







