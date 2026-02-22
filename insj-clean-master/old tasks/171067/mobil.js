/* sQuery('.container-fluid:eq(7)').hide() OPT-139961 */

let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-mobile-web-smart-recommender-main-wrapper`;

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: `${ mainWrapper } .ins-mobile-web-smart-recommender-body`,
        productWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-box-item`,
        innerProductWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-inner-box`,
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
        /* ZEN-94076 START */
    hooks: {
        /* OPT-171067 START */
        getEndpoint: {
            self() {
                const lastClickedProduct = Insider.storage.localStorage
                    .get(`ins-last-clicked-out-of-stock-product-${ camp.id }`);

                if (lastClickedProduct) {
                    const filters = [];
                    const { cats, gender, size } = lastClickedProduct;

                    if (cats) {
                        cats.forEach((cat) => {
                            filters.push(`([category][~][${ cat }])`);
                        });
                    }

                    if (gender) {
                        filters.push(`([gender][=][${ gender }])`);
                    }

                    if (size) {
                        filters.push(`([size][=][${ size }])`);
                    }

                    return `${ this.getEndpoint().replace('&filter=*([item_id][!=][])', '') }&productId=0&userId=${ Insider.getUserId() }&&filter=${ filters.join('*') }&`;
                }

                return this.getEndpoint();
            }
        },
        /* OPT-171067 END */
        fillGeneralProductContent: {
            after(product) {
                const $price = this.global.itemContainer.find('.ins-product-price');
                const $discount = this.global.itemContainer.find('.ins-product-discount');

                $price.text($price.text().replace(/\s/g, '').replace('.00', ''));
                $discount.text($discount.text().replace(/\s/g, '').replace('.00', ''));

                const productAttributes = product.product_attributes || {};
                const displayNoneClass = 'ins-display-none';

                /* OPT-140791 START */
                const variantId = productAttributes.variant__id || '';
                const sizes = productAttributes.sizes_product || [];

                let sizeHtml = '';

                sizes.forEach((size) => {
                    const { id, value, inStock } = JSON.parse(size);

                    sizeHtml += `<li class="ins-product-size" id=${ id } stock=${ inStock }>${ value }</li>`;
                });

                const elements = {
                    $brand: this.global.itemContainer.find('.ins-custom-brand'),
                    $productBox: this.global.itemContainer.find('.ins-custom-add-to-cart-button'),
                    $sizesList: this.global.itemContainer.find('.ins-product-size-list'),
                };

                elements.$sizesList.html(sizeHtml);
                elements.$productBox.attr('ins-variant-id', variantId);

                if (product.brand) {
                    elements.$brand.text(product.brand);
                    elements.$brand.removeClass(displayNoneClass);
                } else {
                    elements.$brand.addClass(displayNoneClass);
                }
                /* OPT-140791 END */
            }
        },
    }
    /* ZEN-94076 END */
};

const setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-body-wrapper`,
            ul: `${ mainWrapper } .ins-mobile-web-smart-recommender-body`,
            arrowWrapper: `${ mainWrapper } .ins-slider-arrow-wrapper`,
            next: `${ mainWrapper } .ins-slider-next`,
            prev: `${ mainWrapper } .ins-slider-prev`,
            contentWrapper: `.ins-content-wrapper-${ camp.id }`,
            productImageBox: `${ mainWrapper } .ins-product-box .ins-image-box`,
            addToCartText: `${ mainWrapper } .add-to-cart-text`,
            addToCartIcon: `${ mainWrapper } .ins-add-to-cart-icon`,
            addToCart: `${ mainWrapper } .ins-add-product-to-cart-button`,
            productAttributesAndAddToCartWrapper: `${ mainWrapper } .wrap-product-attributes-and-add-to-cart`,
            innerProductWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-inner-box`,
            productNameWrapper: `${ mainWrapper } .ins-product-name-container`
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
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
        const recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();

        /* OPT-14791 Start */
        let itemCount = 2.5;

        if (window.innerWidth > window.innerHeight) {
            if (window.innerWidth > 767) {
                itemCount = 4.5;
            } else if (window.innerWidth > 575) {
                itemCount = 3.5;
            }
        }

        settings.windowItemCount = itemCount;
        /* OPT-14791 End */
        const { windowItemCount } = settings;
        const eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', `width:${ settings.productNameWidth } !important`);
        }

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.setAddToCartDimensions = function () {
        const isAddToCartButtonVisible = Insider.dom(elements.addToCart).visible().length > 0;

        if (!settings.isAddToCartTextButtonActive && isAddToCartButtonVisible) {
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

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindMobileEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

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
        charset: 'UTF-8',
        src: `${ Insider.__external.EITRI_URL }ins-smart-recommender.js`,
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on(`framelessInited${ camp.id }`, templateInit);
Insider.__external.RecommenderAddToCart165818(Insider.campaign.getBuilderIdByVariationId(camp.id)); /* OPT-165818 */




