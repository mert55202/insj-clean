var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    /* OPT-131619 START */
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    /* OPT-131619 END */
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-box-item',
        productAttributeWrapper: '.ins-product-attributes-container .ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'none'
    },
    /* OPT-139419 START */
    hooks: {
        getEndpoint: {
            self: function () {
                var currentProduct = Insider.systemRules.call('getCurrentProduct');

                return 'https://recommendation.api.useinsider.com/' + Insider.partner.partnerId + '/' +
                    Insider.systemRules.call('getLang') + '/substitute/product/' + (currentProduct.id || 0) +
                    '?categoryList=[' + '\'' + (currentProduct.cats || []).join('\', \'') + '\'' +
                    ']&details=true&size=15&currency=' +  Insider.systemRules.call('getCurrency') +
                    '&filter=[item_id][!=][' + (currentProduct.id || 0) + ']&userId=' + (Insider.getUserId() || 0) + '&hp=1&';
            }
        },
    }
    /* OPT-139419 END */
};

// Override slider module for this template
var sliderInit = function (callback) {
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
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart'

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
    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();
    var isArabic = false; /* OPT-43080 */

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
            Insider.dom(elements.productAttributesAndAddToCartWrapper)
                .removeClass(settings.textActive)
                .addClass(settings.iconActive);
        } else {
            Insider.dom(elements.productAttributesAndAddToCartWrapper)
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
        /* OPT-43080 Start */
        if (camp.id !== 0) {
            smartRecommenderSlider.applyProductName();
            smartRecommenderSlider.applyLoaderClasses();

            Insider.dom(elements.addToCart).removeAttr('style');

            setTimeout(function () {
                isArabic = Insider.dom('.ins-preview-wrapper-' + camp.id).hasClass('ins-arabic');

                Insider.dom(templateConfig.selectors.productWrapper).accessNodes(function (productElement) {
                    var $product = Insider.dom(productElement);

                    smartRecommenderSlider.changeAlignment($product);
                    smartRecommenderSlider.showAttributes($product);
                    smartRecommenderSlider.showPrices($product);
                });

                smartRecommenderSlider.setEvents();
            }, 500);
        }
        /* OPT-43080 End */

        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    /* OPT-43080 Start */
    smartRecommenderSlider.applyProductName = function () {
        var $recommenderHeader = Insider.dom('.ins-web-smart-recommender-header .ins-element-text .ins-bold');

        $recommenderHeader.text($recommenderHeader.text().replace('[product_name]',
            decodeURIComponent(Insider.systemRules.call('getCurrentProduct').name) || '[product_name]'));
    };

    smartRecommenderSlider.applyLoaderClasses = function () {
        var loaderClass = 'ins-button-loader';

        Insider.dom(mainWrapper + ' .' + loaderClass).addClass(loaderClass + '-' + camp.id).removeClass(loaderClass);
    };

    smartRecommenderSlider.changeAlignment = function ($product) {
        $product.find('.ins-description-box').after($product.find('.ins-add-to-cart-wrapper'));
        $product.find('.ins-product-name-container').after($product.find('.ins-product-attributes-container'));
    };

    smartRecommenderSlider.showAttributes = function ($product) {
        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'new_lowest_price_badge',
            selector: '.ins-product-name-container',
            action: 'before'
        });

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'new_product_desc',
            selector: '.ins-product-name-container',
            action: 'after'
        });

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'second_image',
            loaded: function ($attribute) {
                $product.find('.ins-second-image').css('background-image', 'url(' + $attribute.text() + ')');
            }
        });

        /* OPT-98657 START */
        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'star_rating',
            loaded: function ($attribute) {
                var starCount = Number($attribute.text());
                var starHtmls = {
                    full: '<svg focusable="false" viewBox="0 0 24 24" class="pip-svg-icon pip-ratings-bar__star pip-ratings-bar__star--filled" aria-hidden="true"><path d="m12.0025 4 2.8593 4.9091 5.5524 1.2024-3.7852 4.2363L17.2012 20l-5.1987-2.2909L6.8038 20l.5723-5.6522-3.7853-4.2363 5.5524-1.2024L12.0025 4z"></path></svg>',
                    half: '<svg focusable="false" viewBox="0 0 24 24" class="pip-svg-icon pip-ratings-bar__star pip-ratings-bar__star--half" aria-hidden="true"><path d="m17.1991 20-5.1987-2.2909V4l2.8593 4.9091 5.5524 1.2024-3.7853 4.2363L17.1991 20z" fill="#DFDFDF"></path><path d="m6.8009 20 5.1987-2.2909V4L9.1403 8.9091l-5.5524 1.2024 3.7853 4.2363L6.8008 20z"></path></svg>',
                    empty: '<svg focusable="false" viewBox="0 0 24 24" class="pip-svg-icon pip-ratings-bar__star pip-ratings-bar__star--empty" aria-hidden="true"><path d="m12.0025 4 2.8593 4.9091 5.5524 1.2024-3.7852 4.2363L17.2012 20l-5.1987-2.2909L6.8038 20l.5723-5.6522-3.7853-4.2363 5.5524-1.2024L12.0025 4z"></path></svg>'
                };

                var starRating = '';

                for (var starNumber = 0; starNumber < 5; starNumber++) {
                    if (starCount > 1) {
                        starRating += starHtmls['full'];
                    } else if (starCount > 0) {
                        starRating += starHtmls['half'];
                    } else {
                        starRating += starHtmls['empty'];
                    }

                    starCount -= 1;
                }

                $product.find('.ins-product-price-container')
                    .after('<div class="pip-ratings-bar ins-stars">' + starRating + '</div>');
            }
        });

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'review_count',
            loaded: function ($attribute) {
                $product.find('.ins-stars')
                    .append('<div class="pip-average-rating__details ins-reviews">' + $attribute.text() + '</div>');
            }
        });

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'product_description',
            selector: '.ins-product-name-container',
            action: 'after'
        });
        /* OPT-98657 END */
    };

    smartRecommenderSlider.showPrices = function ($product) {
        var $price = $product.find('.ins-product-price');

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'discounted_new_lowest_price',
            loaded: function ($attribute) {
                if (isArabic) {
                    $attribute.text($attribute.text().split(' ').reverse().join(' '));
                }

                $product.find('.ins-product-price-container').before($attribute);
            }
        });

        smartRecommenderSlider.changePriceDisplay({
            $price: $price
        });

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'pack_price',
            loaded: function ($attribute) {
                smartRecommenderSlider.changePriceDisplay({
                    $price: $price,
                    priceText: $attribute.text()
                });
            }
        });

        smartRecommenderSlider.placeAttribute({
            $product: $product,
            name: 'highlighted_price',
            loaded: function ($attribute) {
                smartRecommenderSlider.changePriceDisplay({
                    $price: $price,
                    priceText: $attribute.text(),
                    highlighted: true
                });
            }
        });
    };

    smartRecommenderSlider.placeAttribute = function (attributeSettings) {
        var $attribute = attributeSettings.$product.find(
            templateConfig.selectors.productAttributeWrapper + '[data-element-name="@' + attributeSettings.name +
            '"]:not(:contains(@' + attributeSettings.name + '))'
        );

        Insider.fns.onElementLoaded($attribute, function () {
            if ($attribute.text().trim() !== '') {
                if (!attributeSettings.selector || !attributeSettings.action) {
                    return attributeSettings.loaded($attribute);
                }

                attributeSettings.$product.find(attributeSettings.selector)[attributeSettings.action]($attribute);

                $attribute.show();
            }
        }).listen();
    };

    smartRecommenderSlider.changePriceDisplay = function (priceSettings) {
        var priceText = priceSettings.priceText || priceSettings.$price.text();

        if (isArabic) {
            priceText = priceText.replace('Dhs', 'درهم');
        }

        var parts = priceText.split('/');
        var leftParts = parts[0].split(' ');

        priceSettings.$price.html((
            '<span class="' + (isArabic ? 'ins-price-text' : 'ins-upper-text') +
            '">' + leftParts[isArabic ? 1 : 0].trim() + '</span> ' +
            '<span class="' + (isArabic ? 'ins-upper-text' : 'ins-price-text') +
            '">' + (leftParts[isArabic ? 0 : 1] || '').trim() + '</span> ' +
            (parts.length === 2 ? '<span class="ins-lower-text">/ ' + parts[1].trim() + '</span>' : '')
        ).trim());

        if (priceSettings.highlighted) {
            priceSettings.$price.addClass('ins-highlighted-price');
        }
    };

    smartRecommenderSlider.setEvents = function () {
        Insider.eventManager.once('click.add:to:cart:' + camp.id, templateConfig.selectors.addToCartWrapper,
            function () {
                var $addToCartButton = Insider.dom(this);

                $addToCartButton.addClass('ins-loading');

                setTimeout(function () {
                    $addToCartButton.removeClass('ins-loading').addClass('ins-added');

                    setTimeout(function () {
                        $addToCartButton.removeClass('ins-added');
                    }, 1500);
                }, 1500);
            });
    };
    /* OPT-43080 End */

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit: sliderInit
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


