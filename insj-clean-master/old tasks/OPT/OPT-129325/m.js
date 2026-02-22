var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-110743 START */
    hooks: {
        /* fillGeneralProductContent: {
            after: function (product) {
                const currency = Insider.systemRules.call('getCurrency');
                const price = product.price[currency];
                const textAboveLimit = 'KARGO BEDAVA';
                const textUnderLimit = '349 TL VE ÜZERİ ÜCRETSİZ KARGO';

                this.global.itemContainer.find('.ins-cargo-info').text(price >= 349 ? textAboveLimit : textUnderLimit);
            }
        }, OPT-129325 */
        /* OPT-111542 START */
        prepareProducts: {
            after (products) {
                if (camp.id !== 0) {
                    Insider.systemRules.call('wishListActions').get(function () {
                        setTimeout(() => {
                            Insider.__external.WishListProductIds111542 = this.productIds;

                            Insider.dom(mainWrapper + ' .ins-add-to-cart-wrapper').accessNodes((node) => {
                                /* OPT-129325 START */
                                const $wishlistButton = Insider.dom(node)
                                    .parents('.ins-mobile-web-smart-recommender-box-item').find('.ins-wishlist-button');

                                if ((Insider.__external.WishListProductIds111542.includes(
                                    Number(Insider.dom(node).attr('ins-product-id') || '')))) {
                                    $wishlistButton.find('.ins-not-in-wishlist').addClass('ins-hide-element');
                                    $wishlistButton.find('.ins-in-wishlist').removeClass('ins-hide-element');
                                }
                                /* OPT-129325 END */
                            });
                        }, 1000);
                    });

                    Insider.eventManager.once(`click.add:to:wishlist:${ camp.id }`, '.ins-wishlist-button', (event) => {
                        const clickedProductId  = Insider.dom(event.target)
                            .parents('.ins-mobile-web-smart-recommender-box-item').find('.ins-add-to-cart-wrapper')
                            .attr('ins-product-id') || '';
                        const filteredProduct = products.filter((product) => product.item_id === clickedProductId);

                        if (!Insider.fns.isUndefined(Insider.__external.WishListProductIds111542)) {
                            const isProductInWishlist = Insider.__external.WishListProductIds111542
                                .includes(Number(clickedProductId));

                            Insider.systemRules.call('wishListActions')[isProductInWishlist ? 'remove' : 'add'](
                                { product: filteredProduct[0] }, () => {
                                    const $clickedElement = Insider.dom(event.target).parents('.ins-wishlist-button'); /* OPT-129325 */
                                    $clickedElement.fadeOut(400).fadeIn(400, () =>{
                                        /* OPT-129325 START */
                                        if ($clickedElement.find('.ins-in-wishlist').hasClass('ins-hide-element')) {
                                            $clickedElement.find('.ins-in-wishlist').removeClass('ins-hide-element');
                                            $clickedElement.find('.ins-not-in-wishlist').addClass('ins-hide-element');
                                        } else {
                                            $clickedElement.find('.ins-in-wishlist').addClass('ins-hide-element');
                                            $clickedElement.find('.ins-not-in-wishlist').removeClass('ins-hide-element');
                                        }
                                        /* OPT-129325 END */
                                    });

                                    Insider.systemRules.call('wishListActions').get(function () {
                                        setTimeout(() => {
                                            Insider.__external.WishListProductIds111542 = this.productIds;
                                        }, 1000);
                                    });
                                });
                        }
                    });
                }
            }
        }
        /* OPT-111542 END */
    }
    /* OPT-110743 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container'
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
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        /* OPT-110743 START */
        settings.windowItemCount = 2;

        if (window.innerWidth >= 768) {
            settings.windowItemCount = 3;
        }
        /* OPT-110743 END */

        var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(elements.productImageBox).height(eachItemWidth); 
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', 'width:' + settings.productNameWidth + ' !important');
        }

        return smartRecommenderSlider;
    };

    /* OPT-110743 START */
    smartRecommenderSlider.checkArrowButtons = function () {
        const currentItem = Number(Insider.dom(elements.ul).attr('data-current'));
        const disableArrowClass = 'ins-disable-arrow';
        const { itemCount, windowItemCount, isLoopActive } = settings;
        const { next, prev } = elements;

        if (currentItem < itemCount - windowItemCount) {
            Insider.dom(next).removeClass(disableArrowClass);
        } else if (!isLoopActive) {
            Insider.dom(next).addClass(disableArrowClass);
        }

        if (currentItem > 0) {
            Insider.dom(prev).removeClass(disableArrowClass);
        } else if (!isLoopActive) {
            Insider.dom(prev).addClass(disableArrowClass);
        }
    };
    /* OPT-110743 END */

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
    sliderInit: sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig: setSliderConfig
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();
    smartRecommender.init(templateConfig);
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

Insider.dom('.product-recommendation-container').addClass(templateConfig.classes.hideRecommenderClass); /* OPT-111542 */







