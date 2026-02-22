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
        /* OPT-179952 START */
        addToCartBadge: '.ins-add-to-cart-wrapper',
        goToProductWrapper: '.ins-go-to-product-wrapper',
        /* OPT-179952 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    }, /* OPT-90830 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                var $selectorsToModify = {
                    incentiveBadge: this.global.itemContainer.find('.ins-incentive-badge'),
                    productBrand: this.global.itemContainer.find('.ins-brand-info'),
                    productBanner: this.global.itemContainer.find('.ins-product-banner'),
                    productName: this.global.itemContainer.find('.ins-product-name'),
                    secondTierBrand: this.global.itemContainer.find('.ins-second-tier-brand'), /* OPT-111743 */
                };

                var productAttributes = {
                    incentiveBadge: (product.product_attributes || {}).discount_amount || '',
                    productBrand: (product.product_attributes || {}).brand_info || '',
                    productBanner: (product.product_attributes || {}).banner_overlay || '',
                    secondTierBrand: (product.product_attributes || {})['2nd_tier_brand'] || '', /* OPT-111743 */
                    gotVariant: product.product_attributes?.got_variant ?? false /* OPT-179952 */
                };

                var modifiedProductName = product.name.toUpperCase().replace(productAttributes.productBrand
                    .toUpperCase(), '').trim();

                $selectorsToModify.productName.text(modifiedProductName);
                $selectorsToModify.productBrand.text(productAttributes.productBrand);

                /* OPT-117015 START */
                if (!((Insider.utils.getDataFromDataLayer('email') || '').indexOf('@davidjones') > -1) &&
                    !(productAttributes.incentiveBadge.indexOf('STAFF') > -1) &&""
                    !(productAttributes.incentiveBadge.indexOf('SPECIAL OFFER') > -1)) {
                    $selectorsToModify.incentiveBadge.text(productAttributes.incentiveBadge);
                } else if ((Insider.utils.getDataFromDataLayer('email') || '').indexOf('@davidjones') > -1) {
                    $selectorsToModify.incentiveBadge.text(productAttributes.incentiveBadge);
                }
                /* OPT-117015 END */ 
                /* OPT-179952 START */
                const $itemContainer = this.global.itemContainer;

                const { addToCartBadge, goToProductWrapper } = templateConfig.selectors;
                const { hideRecommenderClass } = templateConfig.classes;

                if (productAttributes.gotVariant) {
                    $itemContainer.find(addToCartBadge).addClass(hideRecommenderClass);
                    $itemContainer.find(goToProductWrapper).removeClass(hideRecommenderClass);
                } else {
                    $itemContainer.find(goToProductWrapper).addClass(hideRecommenderClass);
                    $itemContainer.find(addToCartBadge).removeClass(hideRecommenderClass);
                }
                /* OPT-179952 END */

                $selectorsToModify.productBanner.html(productAttributes.productBanner);
                $selectorsToModify.secondTierBrand.html(productAttributes.secondTierBrand);
            }
        }
    } /* OPT-90830 END */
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
            windowItemCount: window.innerWidth < 1260 ? 3 : 4, /* OPT-185498 */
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

        /* OPT-90830 START */
        /*Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);*/
        Insider.dom(elements.productImageBox).height(eachItemWidth * 1.24); /* OPT-97648 */
        /* OPT-90830 END*/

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
    
    Insider.dom('#go-to-product-button-1508331698382').css('font-weight', '');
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

/* OPT-90830 START */
Insider.eventManager.once('click.listener:for:slider:buttons:' + camp.id, function (event) {
    Insider.dom('.ins-active-slider').removeClass('ins-active-slider');

    Insider.dom(event.target).hasClass('ins-slider-arrow-element') &&
        Insider.dom(event.target).addClass('ins-active-slider');
});
/* OPT-90830 END */

/* OPT-185498 START */
Insider.eventManager.once(`resize.change:window:item:count:${ camp.id }`, window, Insider.fns.debounce(() => {
    templateInit();
}, 100));
/* OPT-185498 END */


















