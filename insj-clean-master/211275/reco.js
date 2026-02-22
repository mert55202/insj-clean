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
    /* opt-62182 start */
    hooks: {
        manageDynamicAttributes: {
            self: function (item) {
                if (!this.global.isOnApi) {
                    return false;
                }

                var itemProductAttributes = item.product_attributes || {};

                this.global.itemContainer.find(this.global.selectors.productAttributeWrapper)
                    .each(function (index, selector) {
                        var elementAttrName = selector.getAttribute('data-element-name').replace('@', '');
                        var attrValue = itemProductAttributes[elementAttrName];

                        if (elementAttrName === 'rating') {
                            return;
                        }

                        Insider.dom(selector).find('.ins-dynamic-element-tag').text(attrValue);

                        if (
                            Insider.fns.isUndefined(attrValue) ||
                            Insider.fns.isEmptyString(attrValue) ||
                            Insider.fns.isNull(attrValue)
                        ) {
                            return selector.style.setProperty('display', 'none', 'important');
                        }

                        selector.style.setProperty('display', 'block', 'important');
                        Insider.dom(selector).closest('.ins-dynamic-text-area').addClass('ins-display-inline');
                    });

                return true;
            },
            after: function (item) {
                var currentCurrency = Insider.systemRules.call('getCurrency') || '';
                var itemProductAttributes = item.product_attributes || {};
                var currencySymbol = ((this.global.priceManager.currencyFormatRules || {})[currentCurrency] || {})
                    .symbol || '';
                var $savedPrice = this.global.itemContainer
                    .find('.ins-element-product-attribute[data-element-name="@saved_price"]');
                var $productRatingNumber = this.global.itemContainer
                    .find('.ins-element-product-attribute[data-element-name="@rating"]');
                var starRatingPercantage = Number(itemProductAttributes.rating) * 20;

                this.global.itemContainer.find('.wrap-product-attributes-and-add-to-cart')
                    .after($savedPrice);

                this.global.itemContainer
                    .find('.ins-element-product-attribute[data-element-name="@description"] .ins-dynamic-element-tag')
                    .text(itemProductAttributes.description + ' - ' + itemProductAttributes.perfume_size + 'ML');

                $savedPrice.find('.ins-dynamic-element-tag')
                    .text('Save ' + currencySymbol + itemProductAttributes.saved_price);

                this.global.itemContainer.find('.ins-element-product-attribute[data-element-name="@perfume_size"]')
                    .css('display', 'none');

                if (itemProductAttributes.rating === '') {
                    $productRatingNumber.nodes[0].style.setProperty('display', 'none', 'important');
                } else {
                    $productRatingNumber.nodes[0].style.setProperty('display', 'flex', 'important');
                    $productRatingNumber.find('.ins-filled-star').nodes[0].style
                        .setProperty('width', starRatingPercantage + '%', 'important');
                }

                if ((itemProductAttributes.saved_price || '').length === 0) {
                    $savedPrice.nodes[0].style.setProperty('display', 'none', 'important');
                } else {
                    $savedPrice.nodes[0].style.setProperty('display', 'block', 'important');
                }
                /* OPT-64291 START */
                item.image_url = item.image_url.replace('https', 'http');
                
                if (typeof Insider.__external.getMobileOperatingSystem === 'function' &&
                Insider.__external.getMobileOperatingSystem() === 'iOS') {
                    item.image_url = item.image_url.replace('httpss', 'https');
                    item.image_url = item.image_url.replace('http', 'https');
                }

                this.global.itemContainer.find('.ins-image-box').css('background-image', 'url("' + item.image_url + '")');
                /* OPT-64291 END */

                /* OPT-132143 START */
                if (item.price[currentCurrency] === item.original_price[currentCurrency]) {
                    this.global.itemContainer.find('[data-element-name="@saved_price"]').css('opacity', 0);
                } else {
                    this.global.itemContainer.find('[data-element-name="@saved_price"]').css('opacity', 1);
                }
                /* OPT-132143 END */
            }
        },
        fillPriceRelatedContent: {
            after: function (item) {
                var currentCurrency = Insider.systemRules.call('getCurrency') || '';
                var price = (item.original_price || {})[currentCurrency] || 0;
                var $productPrice = this.global.itemContainer.find('.ins-product-price');
                var priceText = $productPrice.text().replace(' ', '');
                var discountedPrice = (item.price || {})[currentCurrency] || 0;
                var $productDiscount = this.global.itemContainer.find('.ins-product-discount');

                if (price !== discountedPrice) {
                    var discountedPriceText = 'RRP ' + $productDiscount.text().replace(' ', '');

                    $productPrice.text('ONLY ' + priceText);

                    $productDiscount.text(discountedPriceText);
                    $productDiscount.nodes[0].style.setProperty('display', 'block', 'important');
                } else {
                    $productPrice.text(priceText);

                    $productDiscount.nodes[0].style.setProperty('display', 'none', 'important');
                }
            }
        }
    }
    /* opt-62182 end */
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
        smartRecommenderSlider.bindMobileEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };
Insider.dom('.personalized-component.personalized-component--standalone.js-personalized-component.js-product-tile-container.product_carousel__wrapper').remove();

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
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js?migration=true',
        success: templateInit
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);
























































































