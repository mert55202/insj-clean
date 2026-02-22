var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
/* OPT-96478 START */
var isOnMainPage = false;
var currentPartnerSelector = '';
/* OPT-96478 END */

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
    hooks: {
        /* OPT-97387 START */
        fillGeneralProductContent: {
            after: function (item) {
                var productAttributes = (item || {}).product_attributes || {};

                this.global.itemContainer.find('.ins-product-name').text(item.name.toLowerCase());
                this.global.itemContainer.find('.ins-short-description')
                    .text(productAttributes.short_description || '');
            }
        },
        /* OPT-97387 END */
        /* OPT-96478 START */
        fillPriceRelatedContent: {
            after: function (item) {
                var salePrice = this.priceManager.getSalePrice(item);
                var currency = Insider.systemRules.call('getCurrency');
                var $salePriceElement = this.global.itemContainer.find('.ins-product-price');
                var $discountPriceElement = this.global.itemContainer.find('.ins-product-discount');
        
                /* OPT-103565 START */
                var alternativeUnit = (item.product_attributes || {}).alternative_units || ''; /* OPT-111869 */
                var unitMapper = {
                    '': 'szt',
                    m2: 'm\xB2',
                };
                var modifiedCurrency = 'zł/' + (unitMapper[alternativeUnit] || alternativeUnit);
                /* OPT-103565 END */
        
                $salePriceElement.text(this.priceManager.getSalePriceText(salePrice)
                    .replace(currency, modifiedCurrency)); /* OPT-97836 */
        
                if (item.discount[currency]) {
                    $discountPriceElement.removeClass('ins-hide-class'); /* OPT-103565 */
                    $discountPriceElement.text(this.priceManager.getDiscountedPrice(item)
                        .replace(currency, modifiedCurrency)).show(); /* OPT-97836 */
                        
                        $salePriceElement.nodes[0].style.setProperty('color', 'red', 'important');
                } else {
                    $discountPriceElement.addClass('ins-hide-class'); /* OPT-103565 */
        
                    if ($salePriceElement.exists()) {
                        $salePriceElement.nodes[0].style.setProperty('color', '#05364c', 'important');
                    }
                }
            }
        },
        /* OPT-125120 START */
        getEndpoint: {
            self: function () {
                var recommenderEndpoint = this.getEndpoint();

                sendInfoToDataLayer(recommenderEndpoint);

                return this.getEndpoint();
            }
        }
        /* OPT-125120 END */
    }
    /* OPT-96478 END */
};

/* OPT-125120 START */
var sendInfoToDataLayer = function (recommenderEndpoint) {
    var recommenderData = [];
    var currency = Insider.systemRules.call('getCurrency');

    var sendWholeRecommenderInfo = function () {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (method === 'GET' && url.indexOf(recommenderEndpoint) > -1) {
                    var data = Insider.fns.parse(response).data;
                    var items = [];

                    recommenderData = data;
                    sendClickedItemInfo();

                    data.forEach(function (element, index) {
                        items.push({
                            item_id: element.item_id,
                            item_name: element.name,
                            discount: element.discount[currency] || 'N/A',
                            item_brand: element.brand || 'N/A',
                            item_category: element.category[0] || '',
                            item_category2: element.category[1] || '',
                            item_category3: element.category[2] || '',
                            item_list_name: getPageType() + ' /' +
                                Insider.dom(mainWrapper + ' .ins-web-smart-recommender-header').text().trim(),
                            index: index + 1,
                            item_variant: 'N/A',
                            price: element.price[currency],
                            is_promotion: element.discount[currency] === 0 ? 0 : 1,
                            package_capacity: element.product_attributes.unit_pricing_measure.trim(),
                            unit_price: (element.price[currency]
                                / Number(element.product_attributes.unit_pricing_measure.trim()
                                    .replace('ct', '').replace('sqm', ''))).toFixed(2)
                        });
                    });

                    var index = window.dataLayer.findIndex(function (item) {
                        return item.event === 'view_item_list';
                    });

                    if (index === -1) {
                        window.dataLayer.push({
                            event: 'view_item_list',
                            ecommerce: {
                                items: items
                            }
                        });
                    } else {
                        window.dataLayer[index] = {
                            event: 'view_item_list',
                            ecommerce: {
                                items: items
                            }
                        };
                    }
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function' + camp.id);
        }
    };

    var sendClickedItemInfo = function () {
        var eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';

        Insider.eventManager.once(eventType + '.sr:product:' + camp.id, mainWrapper + ' li', function (event) {
            var $clickedProduct = Insider.dom(event.target);
            var productName = ($clickedProduct.parents('li').find('.ins-product-name').nodes[0] || {})
                .textContent || '';

            var clickedItem = recommenderData.filter(function (element) {
                return element.name.toLowerCase() === productName; /* OPT-127345 */
            });

            clickedItem = clickedItem[0];
            console.log(clickedItem);
            var items = [
                {
                    item_id: clickedItem.item_id,
                    item_name: clickedItem.name,
                    discount: clickedItem.discount[currency] || 'N/A',
                    item_brand: clickedItem.brand || 'N/A',
                    item_category: clickedItem.category[0] || '',
                    item_category2: clickedItem.category[1] || '',
                    item_category3: clickedItem.category[2] || '',
                    item_list_name: getPageType() + ' /' +
                        Insider.dom(mainWrapper + ' .ins-web-smart-recommender-header').text().trim(),
                    index: recommenderData.indexOf(clickedItem) + 1,
                    item_variant: 'N/A',
                    price: clickedItem.price[currency],
                    is_promotion: clickedItem.discount[currency] === 0 ? 0 : 1,
                    package_capacity: clickedItem.product_attributes.unit_pricing_measure.trim(),
                    unit_price: (clickedItem.price[currency]
                        / Number( clickedItem.product_attributes.unit_pricing_measure.trim()
                            .replace('ct', '').replace('sqm', ''))).toFixed(2)
                }
            ];

            var index = window.dataLayer.findIndex(function (item) {
                return item.event === 'select_item';
            });

            if (index === -1) {
                window.dataLayer.push({
                    event: 'select_item',
                    ecommerce: {
                        items: items
                    }
                });
            } else {
                window.dataLayer[index] = {
                    event: 'select_item',
                    ecommerce: {
                        items: items
                    }
                };
            }
        });
    };

    var getPageType = function () {
        var pageType = '';
        var pageTypes = {
            isOnProductPage: 'Product',
            isOnMainPage: 'Home',
            isOnCartPage: 'Cart',
            isOnCategoryPage: 'Category',
            isOnAfterPaymentPage: 'After Payment Page'
        };

        Object.keys(pageTypes).forEach(function (key) {
            if (Insider.systemRules.call(key)) {
                pageType = pageTypes[key];
            }
        });

        return pageType;
    };

    sendWholeRecommenderInfo();
};
/* OPT-125120 END */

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

/* OPT-96478 START */
var setEvents = function () {
    currentPartnerSelector = '.product__listings__tabs .v-window';

    Insider.fns.onElementLoaded(currentPartnerSelector, function ($partnerSelector) {
        $partnerSelector.addClass('ins-display-none-' + camp.id);
    }).listen();
};
/* OPT-96478 END */

// Override slider module for this template
var sliderInit = function (callback) {
    setSliderConfig();
    setEvents(); /* OPT-96478 */

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        // settings.windowItemCount = window.innerWidth < 1360 ? 3 : 4; /* OPT-96478 */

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

Insider.dom('.ins-preview-wrapper-' + camp.id + ' .ins-product-attribute-wrapper').show();

Insider.dom('.ins-preview-wrapper-' + camp.id + ' .ins-percentage-icon').text(''); /* ZEN-96489 */



