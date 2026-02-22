var smartRecommender;
/* OPT-69757 START */
var wrapperSelector = '.ins-preview-wrapper-' + camp.id;
var mainWrapper = wrapperSelector + ' .ins-mobile-web-smart-recommender-main-wrapper';

var getAllProductUrl = function (mostVisitedFilter) {
    switch (mostVisitedFilter) {
        case 'lcw_casual':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=30816';
        case 'lcwaikiki_casual':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=30816';
        case 'lcw_vision':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=30611&PageIndex=1';
        case 'lcwaikiki_vision':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=30611&PageIndex=1';
        case 'lcw_sports':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=31870';
        case 'lcwaikiki_sports':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=31870';
        case 'lcwaikiki_jeans':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=32600';
        case 'lcw_jeans':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=32600';
        case 'lcw_basics':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=31696';
        case 'lcwaikiki_basics':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=31696';
        case 'lcw_classic':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=30817';
        case 'lcwaikiki_classic':
            return 'https://www.lcwaikiki.com/tr-TR/TR/kategori/erkek/sort-ve-roller?LastFilter=m_1007&m_1007=30817';
        default:
            return 'https://www.lcwaikiki.com/tr-TR/TR/yeni-gelenler/erkek';

    }
};
/* OPT-69757 END */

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
        productAttributeWrapper: '.ins-product-attributes-container .ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
    },
    hooks: {
        /* OPT-69757 START */
        generateFilterQueryString: {
            before: function () {
                (this.feedSettings.filters || []).forEach(function (filter) {
                    if ((filter.attribute || {}).displayName) {
                        var mostVisitedFilter;

                        if (typeof Insider.__external.filterMostVisitedData === 'function') {
                            mostVisitedFilter =
                            Insider.__external.filterMostVisitedData(filter.attribute.displayName);

                            Insider.dom(wrapperSelector  + ' .ins-view-all').
                                attr('href', getAllProductUrl(mostVisitedFilter));
                        }

                        if (mostVisitedFilter) {
                            filter.value = encodeURIComponent(mostVisitedFilter);
                        } else {
                            filter.value = 'NONE';
                        }
                    }
                });

                (this.feedSettings || {}).filters = ((this.feedSettings || {}).filters || [])
                    .filter(function (filter) {
                        return filter.value !== 'NONE';
                    });
            }
        }
        /* OPT-69757 END */
    }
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
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart'

        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: (window.innerWidth > window.innerHeight) ?
                3.5 : (1.5 || Number('#{{Display Product Number}}')), /* OPT-69757 */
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
};

// Override slider module for this template
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        settings.windowItemCount = (window.innerWidth > window.innerHeight) ?
            3.5 : (1.5 || Number('#{{Display Product Number}}')); /* OPT-69757 */

        var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(elements.productImageBox).height((eachItemWidth * 1.33) || settings.imageAreaHeight);/* OPT-69757*/
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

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
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindMobileEvents(); /* OPT-69757 */
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    /* OPT-69757 START */
    if (typeof Insider.__external.addToWishlist54983 === 'function') {
        Insider.__external.addToWishlist54983(camp.id);
    }
    /* OPT-69757 END */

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
