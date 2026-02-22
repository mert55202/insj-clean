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
        addToCartAll: mainWrapper + ' .ins-add-to-cart-all' /* OPT-99511 */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-99511 START */
    hooks: {
        prepareProducts: {
            before: function (data) {
                var shownGroupCodes = [];
                var newData = [];

                data.forEach(function (product) {
                    if (shownGroupCodes.indexOf(product.groupcode) === -1) {
                        shownGroupCodes.push(product.groupcode);
                        newData.push(product);
                    }
                });

                return newData;
            }
        },
        fillGeneralProductContent: {
            after: function (product) {
                var $price = this.global.itemContainer.find('.ins-product-price');
                var $discount = this.global.itemContainer.find('.ins-product-discount');

                var productAttributes = product.product_attributes || {};
                var reviewDatas = JSON.parse(productAttributes.stars_reviews || '{}');

                var originalPrice = '$' + product.original_price[Insider.systemRules.call('getCurrency')];
                var lastDiscountPrice = (productAttributes.has_club_currency && productAttributes.club_price_amount) ||
                    '$' + product.price[Insider.systemRules.call('getCurrency')];

                var badges = (productAttributes.badges || '');
                var badgeType = badges.toLowerCase();

                var prefixReg = '';
                var prefixClub = '';

                var alternativeUrl = productAttributes.product_alternative_url || ''; /* OPT-106488 */

                this.global.itemContainer.find('.overlay-wrapper').html('');

                $price.removeClass('ins-sale-original-price ins-vip-original-price');
                $discount.removeClass('ins-vip-class ins-sale-price ins-badge-price');

                if (badges) {
                    this.global.itemContainer.find('.overlay-wrapper').html(badges);

                    if (productAttributes.has_club_currency) {
                        prefixReg = 'Reg: ';

                        $price.addClass('ins-vip-original-price');
                        $discount.addClass('ins-vip-class');

                        prefixClub = '<div class="ins-vip-badge">CLUB</div>';
                    } else if (badgeType.indexOf('sale') > -1) {
                        prefixReg = 'Reg: ';

                        $discount.addClass('ins-sale-price');
                        $price.addClass('ins-sale-original-price');
                    }
                } else {
                    prefixReg = '';
                }

                $price.html('');
                $discount.html('');

                $price.html(prefixReg + originalPrice);
                $discount.html(prefixClub + lastDiscountPrice);

                this.global.itemContainer.find('.ins-full-stars').css('width',
                    (Number(reviewDatas.rate || 0) * 20) + '%');

                this.global.itemContainer.find('.ins-stars-count').text('(' + (reviewDatas.reviewCount || 0) + ')');

                this.global.itemContainer.find('.ins-product-link').attr('alternative-url', alternativeUrl); /* OPT-106488 */
            }
        },
        /* OPT-103276 START */
        generateTemplate: {
            self: function (endpoint) {
                endpoint = endpoint.replace('[' + Insider.systemRules.call('getCurrentProduct').id + ']', '[NO-PRODUCT]');

                !this.global.templateConfig.classes && this.hideByState(true);
                this.changeOverlayVisibility(false);

                Insider.request.get({
                    url: endpoint,
                    success: function (response) {
                        if (this.insufficientProductCount(response)) {
                            this.sendEndpointResultToSkeleton(true);

                            return false;
                        }

                        this.sendEndpointResultToSkeleton(false);
                        this.hideByState(false);
                        this.changeOverlayVisibility(true);

                        this.global.proxy.call(this, 'predictiveFeed', 'buildTemplateForProducts', response.data);
                    }.bind(this),
                    parse: true,
                });
            }
            /* OPT-103276 END */
        }
    }
    /* OPT-99511 END */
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
        Insider.dom(elements.productImageBox).height(eachItemWidth); /* OPT-99511 */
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

/* OPT-99511 START */
Insider.fns.onElementLoaded(templateConfig.selectors.addToCartAll, function () {
    Insider.dom(templateConfig.selectors.addToCartAll).addClass('sp-custom-' + camp.id);
}).listen();

Insider.eventManager.once('click.button:add-to-cart-all-' + camp.id, templateConfig.selectors.addToCartAll,
    function () {
        if (typeof Insider.__external.BundleConfiguration99511 === 'object') {
            (Insider.__external.BundleConfiguration99511 || []).forEach(function (productData, index) {
                setTimeout(function () {
                    Insider.systemRules.spAddToCart().addToBasket(0, '', {
                        product: productData.payload
                    });
                }, index === 2 ? index * 2000 : index * 1500);
            });
        } else {
            Insider.logger.log('Insider.__external.BundleConfiguration99511 is not a object');
        }
    });
/* OPT-99511 END */
