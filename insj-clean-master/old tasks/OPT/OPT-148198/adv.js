var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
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
    /* OPT-131110 START */
    hooks: {
        /* OPT-143077 START */
        getEndpoint: {
            self: function () {
                const productIds = Insider.__external.productIdsByProductPage143077 || {};
                const currentCategory = Insider.systemRules.call('getCategories')[0] || '';
                const { size_attr, technologie } = Insider.getCustomProductAttributes() || {}; /* OPT-143050 */

                /* OPT-148198 START */
                const categoryProducts = productIds[Insider.systemRules.call('getProductCategories')?.
                    [0]?.toLowerCase()] ?? {};
                const desiredProducts = categoryProducts[Insider.systemRules.call('getCurrentProduct')?.
                    id]?.join(',') ?? '';
                /* OPT-148198 END */

                if (!Insider.fns.isEmptyString(desiredProducts)) {
                    return this.getEndpoint().replace('6131_5096', desiredProducts);
                } else {
                    /* OPT-143050 START */
                    const categoryFilter = Insider.fns.isEmptyString(currentCategory) ? '' :
                        `filter=([category][~][${ currentCategory }])`;
                    const technologyFilter = Insider.fns.isEmptyString(technologie) ? '' :
                        `filter=([product_attributes.technologie][=][${ technologie }])`;
                    const sizeFilter = Insider.fns.isEmptyString(size_attr) ? '' :
                        `filter=([product_attributes.size_attr][~][${ size_attr }])`;

                    const newEndpoint = this.getEndpoint().replace('manual-merchandising', 'user-based')
                        .replace('&productId=6131_5096&', `&size=5&userId=${ Insider.getUserId() }&`);

                    return `${ newEndpoint }&${ categoryFilter }&${ technologyFilter }&${ sizeFilter }`;
                    /* OPT-143050 END */
                }
            }
        },
        /* OPT-143077 END */
        fillGeneralProductContent: {
            after: function (item) {
                var itemProductAttributes = item.product_attributes || {};
                var deliverySecondPart = itemProductAttributes.delivery_second_part || '';
                var deliveryThirdPart = itemProductAttributes.delivery_third_part || '';
                var deliveryFourthPart = itemProductAttributes.delivery_fourth_part || '';
                var globalItemContainer = this.global.itemContainer;

                if (deliverySecondPart.length > 8) {
                    deliverySecondPart = (deliverySecondPart.split(' ') || [])[0];
                    deliveryThirdPart = '';
                    deliveryFourthPart = (deliverySecondPart.split(' ') || [])[1];
                }

                if (itemProductAttributes.sales) {
                    globalItemContainer.find('.ins-sale-icon img').
                        attr('src', itemProductAttributes.sales || '');

                } else {
                    globalItemContainer.find('.ins-sale-icon').append('<div></div>').css('min-heigth', '22px');
                }

                globalItemContainer.find('.ins-image-box img').
                    attr('src', itemProductAttributes.brand || '');
                globalItemContainer.find('.ins-product-name').
                    text(itemProductAttributes.product_name || '');
                globalItemContainer.find('.ins-product-dimensions').
                    text(itemProductAttributes.dimensions || '');
                globalItemContainer.find('.ins-product-detail-text').
                    text((itemProductAttributes.product_description_new || '').slice(0, 96) + '...');
                globalItemContainer.find('.ins-product-sticker-icon').
                    text(itemProductAttributes.product_sticker || 'Ferme');
                globalItemContainer.find('.ins-delivery-first-part').
                    text(itemProductAttributes.delivery_first_part || '');
                globalItemContainer.find('.ins-delivery-second-part').
                    text(deliverySecondPart);
                globalItemContainer.find('.ins-delivery-third-part').
                    text(deliveryThirdPart);
                globalItemContainer.find('.ins-delivery-fourth-part').
                    text(deliveryFourthPart);
            }
        },
        /* OPT-148198 START */
        generateTemplate: {
            self(endpoint) {
                const currency = Insider.systemRules.call('getCurrency');

                Insider.request.get({
                    url: endpoint,
                    success: function (response) {
                        if (this.insufficientProductCount(response)) {
                            this.hideByState(true);

                            return false;
                        }

                        this.hideByState(false);

                        response.data = response.data.sort((a, b) => {
                            return a.price[currency] - b.price[currency];
                        });

                        this.global.proxy.call(this, 'predictiveFeed', 'buildTemplateForProducts', response.data);
                    }.bind(this),
                    parse: true,
                });
            }
        }
        /* OPT-148198 END */
    }
    /* OPT-131110 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: mainWrapper + ' .ins-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container'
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
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '40px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '40px',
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
        },
    };
};

/* OPT-131110 START */
var setAddToCartButton = function () {
    var addToCartButtontext = '<span class="ins-add-to-chart-button-text-131110">Ajouter au panier</span>' +
    '<i class="icon icon-cart"></i>';

    Insider.dom(mainWrapper + ' .ins-add-to-cart-text-button').html(addToCartButtontext);
};
/* OPT-131110 END */

// Override slider module for this template
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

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
                .attr('style', 'width:' + settings.productNameWidth + ' !important');
        }

        if (smartRecommenderSlider.isMultipleRow()) {
            Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
            Insider.dom(elements.arrowWrapper).remove();
            var maxVisibleProductCount = Math.floor(settings.windowItemCount) *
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
        var isAddToCartButtonVisible = Insider.dom(elements.addToCart).visible().length > 0;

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
        smartRecommenderSlider.bindWebEvents();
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

    setAddToCartButton(); /* OPT-131110 */
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        charset: 'UTF-8',
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

/* OPT-131110 START */
Insider.eventManager.once('click.delivery:button:' + camp.id, mainWrapper + ' .ins-delivery-second-part', function () {
    Insider.dom( mainWrapper + '.panel-delivery-delay').addClass('open');
});
/* OPT-131110 END */









