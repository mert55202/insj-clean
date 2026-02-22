// Helpers - start
function formatPrice(options) {
    /**
     * @param {string} activeCurrency
     * @returns {object}
     */
    function getCurrencyRule (activeCurrency) {
        return (
            typeof camp.currencyFormatRules === 'string'
                ? Insider.fns.parse(camp.currencyFormatRules)
                : camp.currencyFormatRules
        )[activeCurrency];
    }

    var currency = options.currency || Insider.systemRules.call('getCurrency');
    var currencyRule = getCurrencyRule(currency) || {};
    var currencySymbol = options.currencySymbol || currencyRule.symbol;

    if (typeof currencyRule.decimalCount === 'string') {
        currencyRule.decimalCount = parseInt(currencyRule.decimalCount);
    }

    /**
     * @param {number} currentPrice
     * @param {number} floatingPrice
     * @returns {string}
     */
    function addDigitToSinglePrice(currentPrice, floatingPrice) {
        var decimalPrice = currentPrice.toString();

        if (decimalPrice.length === 1 && !floatingPrice && currencyRule.decimalCount === 2) {
            decimalPrice += currencyRule.decimalSeparator + '00';
        }

        return decimalPrice;
    }

    if (!currencyRule) {
        return addDigitToSinglePrice(options.price, 0) + ' ' + currency;
    }

    currencyRule.alignment = currencyRule.alignment.toString();
    var price = options.price.toString();
    var splittedPrice = price.toString().split('.');
    var floatingPrice = splittedPrice[1] || '';
    var basePrice = splittedPrice[0] || '';
    var formattedPrice = [];
    var percentile = 0;

    for (var i = (basePrice.length - 1); i >= 0; i--) {
        if (percentile > 0 && percentile % 3 === 0) {
            formattedPrice.push(currencyRule.thousandSeparator);
            percentile = 0;
        }
        formattedPrice.push(basePrice[i]);
        percentile++;
    }
    basePrice = formattedPrice.reverse().join('');

    if ((currencyRule.decimalCount === -1 && !floatingPrice) || !currencyRule.decimalCount) {
        return currencyRule.alignment === '1'
            ? addDigitToSinglePrice(basePrice, 0) + ' ' + currencySymbol
            : currencySymbol + ' ' + addDigitToSinglePrice(basePrice, 0);
    }

    floatingPrice = Number(basePrice.split(currencyRule.thousandSeparator).join('') + '.' + floatingPrice)
        .toFixed(currencyRule.decimalCount !== -1 ? currencyRule.decimalCount : 2)
        .split('.')[1] || '';

    if (currencyRule.alignment === '1') {
        return addDigitToSinglePrice(basePrice, floatingPrice) + currencyRule.decimalSeparator +
            floatingPrice + ' ' + currencySymbol;
    }

    return currencySymbol + ' ' + addDigitToSinglePrice(basePrice, floatingPrice) +
        currencyRule.decimalSeparator + floatingPrice;
}
function setAfterClickText(element) {
    var afterClickText = Insider.dom(element).parents('.ins-preview-wrapper')
        .find('[data-after-click-text]').attr('data-after-click-text') || '';

    Insider.dom('.ins-element-editable', element).find('div, span').text(afterClickText);
}
function commonHelper() {
    return {
        partnerSiteIsRTL: function () {
            return ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'ur_UR']
                .indexOf(Insider.systemRules.call('getLang')) > -1;
        }
    };
}
function initResponsiveCss() {
    var cssId = 'static-responsive';
    var cssFilePath = Insider.__external.STATIC_URL + 'css/responsive-layout.min.css';

    if (Insider.dom('#' + cssId).exists()) {
        return false;
    }

    Insider.dom('head').append(
        '<link id ="' + cssId + '" rel="stylesheet" ' + 'href="' + cssFilePath + '" type="text/css" />'
    );
}
// Helpers - end
var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
var templateConfig = {
    campaign: camp,
    classes: { 
        hideRecommenderClass: 'ins-display-none',
        /* OPT-170714 START */
        visibilityHidden: 'ins-visibility-hidden',
        visibilityVisible: 'ins-visibility-visible'
        /* OPT-170714 END */
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-body .ins-web-smart-recommender-box-item',
        productItem: mainWrapper + ' .ins-web-smart-recommender-box-item .ins-product-content',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToWishlistWrapper: mainWrapper + ' .ins-add-to-wishlist, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        productImageIconButtonMouseEventTarget: mainWrapper + ' .ins-product-image-button .ins-mouse-event-target',
        dropdownContainer: mainWrapper + ' .ins-product-dropdown-container',
        productCardDesigner: mainWrapper + ' .ins-product-card-designer',
        productCardDesignerItem: mainWrapper + ' .ins-product-card-designer > .ins-web-smart-recommender-box-item',
        loaderSelector: `${ mainWrapper } .ins-custom-loader`, /* OPT-138774 */
        /* OPT-139705 START */
        productPrice: '.ins-product-price',
        specialPriceContainer: '.ins-special-price',
        specialPrice: '.ins-special-price-count',
        /* OPT-139705 END */
        priceArea: '.ins-price-area' /* OPT-170714 */
    },
    settings: { badgeStatus: '#{{Discount Badge}}' === 'block', supportLayout: true },
    /* OPT-133423 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                debugger;
                this.global.itemContainer.find('.ins-special-price-count').text((product.price['TRY']).toFixed(2));

                const wishlistURL = 'https://image.useinsider.com/rossmann/defaultImageLibrary/wishlist-1695052467.png';

                /* OPT-135901 START */
                let almanBadgeUrl = '';
                let rossmannBadgeUrl = '';
                const productMainId = ((product || {}).product_attributes || {}).product_main_id || '';

                if (product.product_attributes.rossmann_marka_badge) {
                     almanBadgeUrl = 'https://www.rossmann.com.tr/media/wysiwyg/alman-kalitesi_2.png';
                     rossmannBadgeUrl = 'https://www.rossmann.com.tr/media/wysiwyg/rossmann-marka_2.png';
                }

                this.global.itemContainer.find('.ins-custom-badge-alman').attr('src', almanBadgeUrl);
                this.global.itemContainer.find('.ins-custom-badge-rossmann').attr('src', rossmannBadgeUrl);
                this.global.itemContainer.find('.ins-custom-wishlist-image').attr('src', wishlistURL);
                this.global.itemContainer.find('.ins-custom-wishlist-button').attr('data-main-id', productMainId);
                this.global.itemContainer.find('.ins-custom-wishlist-button img').attr('data-main-id', productMainId);
                /* OPT-135901 END */

                /* OPT-139705 START */
                /* OPT-170714 START */
                const $itemContainer = this.global.itemContainer;
                const { productPrice, specialPriceContainer, specialPrice, priceArea } = templateConfig.selectors;
                const { visibilityVisible, visibilityHidden } = templateConfig.classes;
                const { ross_60_price_v2 } = product.product_attributes;
                /* OPT-170714 END */

                $itemContainer.find(specialPriceContainer).css('display', 'block');

                /* OPT-170714 START */
                if (ross_60_price_v2) {
                    $itemContainer.find(specialPrice).text(ross_60_price_v2.split(' ')[0]);
                    $itemContainer.find(specialPriceContainer).addClass(visibilityHidden);
                    $itemContainer.find(priceArea).addClass(visibilityVisible);
                } else {
                    $itemContainer.find(specialPriceContainer).removeClass(visibilityHidden);
                    $itemContainer.find(priceArea).removeClass(visibilityVisible);

                    if ($itemContainer.find(productPrice).text().split(' ')[0].replace(',', '.') ===
                        $itemContainer.find(specialPrice).text()) {
                        $itemContainer.find(specialPriceContainer).css('display', 'none');
                    }
                } 
                /* OPT-139705 END */
            }
        }
    } 
    /* OPT-133423 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'single-product',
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
            productNameWrapper: mainWrapper + ' .ins-product-name-container',
        },
        settings: {
            betweenItemMargin: Number('#{{Card Spacing}}'),
            eachItemWidth: Number('#{{Card Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
            padding: Number('#{{Padding}}'),
            numberOfRows: '1',
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            widgetSize: '#{{Widget Size}}',
            productCardDimensions: '#{{Product Dimensions}}',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '200px',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background',
            supportLayout: true,
            feedSize: Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
        },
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
        var customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding)
                / (settings.eachItemWidth + settings.betweenItemMargin));
        var itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        var eachItemWidth = settings.isResponsiveMode
            ? (recommenderWrapperWidth / itemCount) - settings.betweenItemMargin - (settings.padding / itemCount)
            : settings.eachItemWidth;

        smartRecommenderSlider.setSetting('windowItemCount', customItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(templateConfig.selectors.productItem).width(eachItemWidth);

        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul)
            .width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount + 2 * settings.padding);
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
    setSliderConfig: setSliderConfig,
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
    initResponsiveCss();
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

/* OPT-135901 START */
Insider.fns.onElementLoaded('.ins-custom-wishlist-button', () => {
    Insider.eventManager.once(`click.add:wishlist:${ camp.id }`, '.ins-custom-wishlist-button', (event) => {
        const payload = {
            product: {
                product_attributes: {
                    product_main_id: Insider.dom(event.target).attr('data-main-id')
                }
            }
        };

        Insider.systemRules.call('wishListActions').add(payload);
    });
}).listen();
/* OPT-135901 END */

/* OPT-138774 START */
Insider.eventManager.once(`click.add:to:cart:${ camp.id }`, `${ mainWrapper } .ins-add-to-cart-button`, (event) => {
    Insider.__external.addToCartClicked138774 = true;

    Insider.dom(event.target).closest(templateConfig.selectors.productWrapper)
        .find(templateConfig.selectors.loaderSelector).css('display', 'block', 'important');
});

Insider.eventManager.once(`cart:amount:update.cart:listener:${ camp.id }`, () => {
    if (Insider.__external.addToCartClicked138774) {
        Insider.__external.addToCartClicked138774 = false;

        Insider.dom('.showcart').click();
        Insider.dom(templateConfig.selectors.loaderSelector).css('display', 'none', 'important');
    }
});
/* OPT-138774 END */

/* OPT-139650 START */
setTimeout(() => {
    window.scroll({
        top: 5,
        left: 0,
        behavior: 'smooth',
    });
}, 500);
/* OPT-139650 END */



