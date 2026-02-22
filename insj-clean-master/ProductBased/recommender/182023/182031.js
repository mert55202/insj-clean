var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

/* OPT-153508 START */
const activeDotClass = 'ins-active-dot';

const config = {
    loginButtonText: 'Login / Register',
    productButtonText: 'VIEW PRODUCT', /* OPT-157095 */
};

const selectors = {
    partnerAccountIcon: '.Header-Welcome',
    partnerLoginButton: '.MyAccountOverlay-SignInButton',
    partnerSuccessText: '.Notification_type_success .Notification-Text',
    productSex: '.ins-product-sex',
    maxThc: '.ins-product-max-thc',
    variety: '.ins-product-variety',
    type: '.ins-product-type',
    originalPrice: '.ins-product-price',
    salePrice: '.ins-product-sale-price div',
    buttonText: '.ins-product-page-link div',
    buttonLink: '.ins-product-page-link',
    badge: '.ins-product-attributes > div > div',
    loginText: '.ins-login-button > div',
    loginButton: '.ins-login-button',
    originalPriceParent: `${ mainWrapper } #price-1647933440274`,
    arrow: `${ mainWrapper } .ins-slider-arrow-element`,
    dot: `${ mainWrapper } .ins-slider-dots div`,
    activeDot: `.${ activeDotClass }`,
};

/* OPT-182031 START */
const currencies = {
    bg_BG: '€',
    nl_NL: '€',
    fr_FR: '€',
    de_DE: '€',
    es_ES: '€',
    it_IT: '€',
    en_IN: '€',
    en_US: '$',
    en_GB: '£',
    en_ZA: 'ZAR'
};
/* OPT-182031 END */

const getPriceText = (priceNumber) => {
    if (!Insider.fns.has(priceNumber, '.')) {
        priceNumber += '.00';
    }

    /* OPT-182031 START */
    const currencySymbol = currencies[Insider.systemRules.call('getLocale')];

    return `${ currencySymbol } ${ priceNumber }`;
    /* OPT-182031 END */
};
/* OPT-153508 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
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
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-153508 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { itemContainer } = this.global;
                const { loginButtonText, productButtonText } = config;
                const { productSex, maxThc, variety, type, originalPrice, salePrice, buttonText, loginText }
                    = selectors; /* OPT-157095 */
                const productAttributes = product.product_attributes ?? {};
                const { product_sex, product_max_thc_content, variety_v2, grow_type, pack_size } = productAttributes; /* OPT-157095 */
                const { original_price, price, product_type } = product;
                const currencyText = Insider.systemRules.call('getCurrency') || 'USD';

                itemContainer.find(productSex).text('').text(product_sex ?? '');
                itemContainer.find(maxThc).text('').text(product_max_thc_content ?? '');
                itemContainer.find(variety).text('').text(variety_v2 || grow_type || pack_size || ''); /* OPT-157095 */
                itemContainer.find(originalPrice).text('').text(getPriceText(original_price?.[currencyText]));
                itemContainer.find(salePrice).text('').text(getPriceText(price?.[currencyText]));
                itemContainer.find(loginText).text('').text(loginButtonText);
                itemContainer.find(buttonText).text('').text(productButtonText);

                if (original_price?.[currencyText] === price?.[currencyText]) {
                    itemContainer.find(originalPrice).hide();
                }

                /* OPT-157095 START */
                itemContainer.find(maxThc)
                    .css('display', (product_max_thc_content ? 'block' : 'none'), 'important');

                if (!(variety_v2 || grow_type || pack_size)) {
                    itemContainer.find(variety).css('display', 'none', 'important');
                }
                /* OPT-157095 END */

                if (!product_type) {
                    itemContainer.find(type).hide();
                }
            }
        }
    },
    /* OPT-153508 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'ins-single-product',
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
            productLink: `${ mainWrapper } .ins-product-page-link` /* OPT-157095 */
        },
        settings: {
            betweenItemMargin: Number('#{{Card Spacing}}'),
            eachItemWidth: Number('#{{Card Width}}'),
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
            padding: Number('#{{Padding}}'),
            numberOfRows: '1',
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            widgetSize: '#{{Widget Size}}',
            productCardDimensions: '#{{Product Dimensions}}',
            imageAreaHeight: '200px',
            productNameWidth: '100%',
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

    /* OPT-157095 START */
    smartRecommender.redirectProductPage = () => {
        Insider.eventManager.once(`click.redirect:product:page:${ camp.id }`, elements.productLink, (event) => {
            Insider.dom(event.target).closest('li').find('.ins-image-box').click();
        });
    };
    /* OPT-157095 END */

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width();
        var customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding) /
                (settings.eachItemWidth + settings.betweenItemMargin));
        var itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        var eachItemWidth = settings.isResponsiveMode
            ? (recommenderWrapperWidth - (2 * settings.padding) - ((itemCount - 1) * settings.betweenItemMargin)) /
                itemCount
            : settings.eachItemWidth;

        smartRecommenderSlider.setSetting('windowItemCount', itemCount);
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
        smartRecommender.redirectProductPage(); /* OPT-157095 */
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

/* OPT-153508 START */
const { arrow, dot, activeDot } = selectors;
const divideNumber = (Insider.dom(`${ mainWrapper } ul li`).length - 4) / Insider.dom(dot).length;

Insider.eventManager.once(`pointerup.arrow:${ camp.id }`, arrow, (event) => { /* OPT-157095 */
    if (event.isPrimary) {
        setTimeout(() => {
            const className = event.currentTarget.className;

            if (Insider.fns.has(className, 'arrow')) {
                const currentIndex = Insider.dom(templateConfig.selectors.recommendationBody).attr('data-current');

                Insider.dom(activeDot).removeClass(activeDotClass);
                Insider.dom(`${ dot }:eq(${ Math.floor(currentIndex / divideNumber) })`).addClass(activeDotClass);
            }
        }, 250);
    }
});
/* OPT-153508 END */













