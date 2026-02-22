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
    }, /* OPT-66896 START */
    hooks: {
        generateTemplate: {
            self: function (endpoint) {
                Insider.request.get({
                    url: endpoint,
                    success: function (response) {
                        if (response.total > 4) {
                            Insider.dom('.ins-preview-wrapper-' + camp.id)
                                .removeClass(templateConfig.classes.hideRecommenderClass);
                        } else {
                            Insider.dom('.ins-preview-wrapper-' + camp.id)
                                .addClass(templateConfig.classes.hideRecommenderClass);
                        }

                        this.global.proxy.call(this, 'predictiveFeed', 'buildTemplateForProducts', response.data);
                    }.bind(this),
                    parse: true,
                });
            }
        },
        fillGeneralProductContent: {
            after: function (item) {
                var selectors = {
                    productPrice: '.ins-product-price',
                    discountPrice: '.ins-product-discount', /* OPT-101714 */
                    productDiscount: '.ins-product-discount-container',
                    giftBadge: '.ins-gift-badge-container',
                    discountBadge: '.ins-discount-badge',
                    discountPercentage: '.ins-discount-percentage' /* OPT-137549 */
                };

                /* OPT-133938 START */
                var checkedBrands = [
                    'BE CREATIVE MAKE UP',
                    'ICI PARIS XL',
                    'INTIMACY',
                    'ONLY YOU',
                    'SCENTO',
                    'THE PERFUMIST',
                    'HARVEST 10.'
                ];
                /* OPT-133938 END */

                this.global.itemContainer.find('.ins-element-product-attribute[data-element-name="@product_label"]')
                    .text('').append(((item || {}).product_attributes || {}).product_label);

                if (item.discount[this.global.priceManager.currency] === 0) {
                    this.global.itemContainer.find(selectors.productPrice)
                        .attr('style', 'font-family: GothamBook,Arial,Helvetica,sans-serif !important; font-weight: 400 !important; color: #000 !important');
                    this.global.itemContainer.find(selectors.productDiscount)
                        .attr('style', 'display: block !important; visibility: hidden !important;');
                } else {
                    this.global.itemContainer
                        .find(selectors.productPrice + ',' + selectors.productDiscount).attr('style', '');
                }

                if (!((item || {}).product_attributes || {}).product_label) {
                    this.global.itemContainer.find('.ins-element-product-attribute[data-element-name="@product_label"]')
                        .attr('style', 'display: block !important; visibility: hidden !important; min-height: 25px !important;');
                } else {
                    this.global.itemContainer.find('.ins-element-product-attribute[data-element-name="@product_label"]')
                        .attr('style', 'text-align: center !important;');
                }

                if (((item || {}).product_attributes || {}).is_gift_added) {
                    this.global.itemContainer.find(selectors.giftBadge)
                        .removeClass(templateConfig.classes.hideRecommenderClass).css({
                            position: 'absolute',
                            display: 'block'
                        });
                    this.global.itemContainer.find(selectors.discountBadge)
                        .addClass(templateConfig.classes.hideRecommenderClass);
                } else {
                    this.global.itemContainer.find(selectors.discountBadge)
                        .removeClass(templateConfig.classes.hideRecommenderClass);
                    this.global.itemContainer.find(selectors.giftBadge)
                        .addClass(templateConfig.classes.hideRecommenderClass)
                        .attr('style', 'border-radius: 50% !important;');
                }

                this.global.itemContainer.find(selectors.productDiscount + ' .ins-element-content')
                    .css('text-decoration-line', 'line-through'); /* OPT-133398 */

                /* OPT-110137 START */
                if (checkedBrands.indexOf(item.product_attributes.brand_name) === -1) { /* OPT-133938 */
                    var advicedPriceText = 'Adviesprijs € ';
                    var priceText = advicedPriceText + item.original_price[this.global.currency].toFixed(2)
                        .toString().replace('.', ','); /* OPT-110651 */

                    this.global.itemContainer.find(selectors.discountPrice).text(priceText);

                    this.global.itemContainer.find('.ins-element-content').css('text-decoration-line', 'unset');

                    this.global.itemContainer.find(selectors.productDiscount).css('display', 'block', 'important');
                }

                this.global.itemContainer.find('.ins-product-price-wrapper').css('display', 'block', 'important');
                /* OPT-110137 END */

                /* OPT-137549 START */
                if (Number(this.global.itemContainer.find(selectors.discountPercentage).text()) === 8) {
                    this.global.itemContainer.find(selectors.discountBadge)
                        .addClass(templateConfig.classes.hideRecommenderClass);
                }
                /* OPT-137549 END */
            }
        }
    }
    /* OPT-66896 END */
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
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '28px', /* OPT-66896 */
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