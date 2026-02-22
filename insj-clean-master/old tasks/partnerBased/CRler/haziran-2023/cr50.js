var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        selectedCategory: 'ins-selected-category',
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
    /* OPT-69340 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                var name = product.name || '';
                var brand = product.product_attributes.brand_name || '';
                var search = (name.search(brand) + brand.length);
                var productBrand = name.slice(0, search);
                var productName = name.slice(search + 1);
                var normalPrice = product.product_attributes.normal_price || '';
                var todayPrice = product.product_attributes.price_today || '';
                var originalPrice = (product.original_price || {})['PLN'] || 0;
                var price = (product.price || {})['PLN'] || 0; /* OPT-82566 */
                var productSizes = JSON.parse(product.product_attributes.product_sizes) || [];
                var productSizeLength = productSizes.length || 0;
                var $productSize = this.global.itemContainer.find('.ins-product-size');
                var normalPriceNumber = parseFloat(normalPrice.replace(/\./g, '').replace(/,/g, '.')
                    .replace(/[^\d\.]/g, ''));
                var todayPriceNumber = parseFloat(todayPrice.replace(/\./g, '').replace(/,/g, '.')
                    .replace(/[^\d\.]/g, ''));

                this.global.itemContainer.find('.ins-image-box').attr('style', '');
                this.global.itemContainer.find('.ins-image-url')
                    .css('background-image', 'url("' + product.image_url + '")');

                $productSize.html('');

                if (productSizeLength !== 0) {
                    productSizes.splice(0, 4).forEach(function (item) {
                        $productSize.append('<div class="ins-product-size-name">' + item + '</div>');
                    });

                    if (productSizeLength > 4) {
                        $productSize.append('<div class="ins-product-size-more">' + 'Więcej' + '</div>');
                    }

                    this.global.itemContainer.find('.ins-image-hover-box').attr('style', 'display: none;');
                } else {
                    this.global.itemContainer.find('.ins-image-hover-box').attr('style', 'display: none !important;');
                }

                if (brand) {
                    this.global.itemContainer.find('.ins-product-brand').text(productBrand || '');
                    this.global.itemContainer.find('.ins-product-name').text(productName || '');
                } else {
                    this.global.itemContainer.find('.ins-product-brand').text(name || '');
                    this.global.itemContainer.find('.ins-product-name').text('');
                }

                if (todayPrice) {
                    this.global.itemContainer.find('.ins-price-today').attr('style', '');
                    this.global.itemContainer.find('.ins-price-today-text').text(todayPrice);
                    this.global.itemContainer.find('.ins-product-price').text(normalPrice)
                        .attr('style', 'text-decoration: line-through !important;');
                } else {
                    this.global.itemContainer.find('.ins-price-today').attr('style', 'display: none !important;');
                    this.global.itemContainer.find('.ins-product-price').attr('style', '');
                }

                if (todayPriceNumber === originalPrice) {
                    var discountedPrice = (normalPriceNumber - todayPriceNumber);
                    var discountedPercentage = parseInt(discountedPrice * 100 / normalPriceNumber, 10);

                    this.global.itemContainer.find('.ins-discount-percentage').text(discountedPercentage);
                    this.global.itemContainer.find('.ins-discount-badge')
                        .attr('style', 'display:flex !important; background-color: rgba(255, 255, 255, 0) !important;');
                }

                /* OPT-82556 START */
                if (price === originalPrice) {
                    this.global.itemContainer.find('.ins-product-price').attr('style', 'color: #2A2A2A !important');
                } else {
                    this.global.itemContainer.find('.ins-product-price').attr('style', 'color: #D10B10 !important');
                }
                /* OPT-82556 END */
            }
        },
        prepareProducts: { /* OPT-70622 */
            after: function () {
                setTimeout(function () {
                    if (typeof jQuery === 'function' && typeof jQuery(templateConfig.selectors
                        .smartRecommenderMainWrapper).slick === 'function') { /* OPT-126271 */
                        jQuery('.ins-web-smart-recommender-body').slick({
                            slidesToScroll: 4,
                            slidesToShow: 4,
                            touchThreshold: 10,
                            slide: 'li',
                            infinite: false,
                            loop: true,
                            autoplay: false,
                            arrows: true,
                            dots: false,
                            variableWidth: true,
                        });

                        Insider.dom('.ins-slider-arrow-element').addClass('ins-arrow-display-none');
                        Insider.dom('.ins-web-smart-recommender-body').addClass('ins-ul-fixed-size');
                    }
                }, 4100); /* OPT-70622 */
            }
        }
    }
    /* OPT-69340 END */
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
        Insider.dom(elements.productImageBox).height((eachItemWidth - 32)); /* OPT-69340 */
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
        /* OPT-69340 START*/
        setTimeout(function () {
            window.addEventListener('resize', function (event) {
                Insider.dom(mainWrapper + ' .slick-prev').trigger('click');
            });
        }, 3200);
        /* OPT-69340 END*/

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

/* OPT-69340 START */
Insider.fns.onElementLoaded(mainWrapper, function () {
    Insider.eventManager
        .off('click.ins:arrow:checker', mainWrapper + ' .ins-slider-prev, ' + mainWrapper + ' .ins-slider-next')
        .on('click.ins:arrow:checker', mainWrapper + ' .ins-slider-prev, ' + mainWrapper + ' .ins-slider-next',
            function (event) {
                var $previewWrapper = Insider.dom(event.target).parents('.ins-preview-wrapper');
                var $productUlBody = Insider.dom('.ins-web-smart-recommender-body', $previewWrapper);
                var $itemCount = Insider.dom(templateConfig.selectors.productWrapper).length;
                var $windowItemCount = Number('#{{Display Product Number}}');
                var $next = Insider.dom('.ins-slider-next', $previewWrapper);
                var $prev = Insider.dom('.ins-slider-prev', $previewWrapper);
                var halfOpacity = 'ins-half-opacity';
                var currentItem = Number($productUlBody.attr('data-current'));

                if (currentItem === ($itemCount - $windowItemCount)) {
                    $next.addClass(halfOpacity);
                } else {
                    $next.removeClass(halfOpacity);
                }

                if (currentItem > 0) {
                    $prev.removeClass(halfOpacity);
                } else {
                    $prev.addClass(halfOpacity);
                }
            });
}).listen();
/* OPT-69340 END */

