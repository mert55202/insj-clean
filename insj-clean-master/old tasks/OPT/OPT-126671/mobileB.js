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
    /* OPT-72576 START */
    /*hooks: {
        generateTemplate: {
            self: function (endpoint) {
                this.changeOverlayVisibility(false);

                var productId = Insider.systemRules.call('getCurrentProduct').id;

                Insider.request.get({
                    url: endpoint,
                    success: function (response1) {
                        Insider.request.get({
                            url: 'https://recommendation.api.useinsider.com/10003505/fr_FR/product/details/' +
                                productId + '?details=true',
                            success: function (response2) {

                                var committedData =
                                    Insider.fns.assign(response2.data, response1.data);

                                if (this.insufficientProductCount(committedData)) {
                                    return false;
                                }

                                this.hideByState(false);
                                this.changeOverlayVisibility(true);

                                this.global.proxy
                                    .call(this, 'predictiveFeed', 'buildTemplateForProducts', committedData);
                            }.bind(this),
                            parse: true,
                        });
                    }.bind(this),
                    parse: true,
                });
            }
        },
        /* OPT-101172 START *//*
        fillGeneralProductContent: {
            after: function (item) {
                if (item.discount.EUR !== 0) {
                    this.global.itemContainer.find('.ins-product-discount-container').hide();
                }
            }
        }
        /* OPT-101172 END */ 
    /*} OPT-126671 */
    /* OPT-72576 END */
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
            productNameWrapper: mainWrapper + ' .ins-product-name-container',
            bundleProductBox: mainWrapper + ' .ins-bundle-product-box', /* OPT-72576 */
            plusIcon: '.ins-plus-icon'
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
        var eachItemWidth = (recommenderWrapperWidth / /*windowItemCount*/3) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        /* OPT-72576 START */
        Insider.dom(elements.productImageBox).height(eachItemWidth / 1.3);
        Insider.dom(elements.bundleProductBox).width(eachItemWidth * 1.05);
        Insider.dom(elements.plusIcon).css('rigth', eachItemWidth + 'px');
        /* OPT-72576 END */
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
        smartRecommenderSlider.bindMobileEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    /* OPT-72576 START */
    Insider.eventManager
        .off('touchend.bundle:button:click' + camp.id, mainWrapper + ' .ins-bundle-button-container')
        .on('touchend.bundle:button:click' + camp.id, mainWrapper + ' .ins-bundle-button-container', function () {
            Insider.dom(mainWrapper + ' #button-1508331698331:first').click();
            setTimeout(function () {
                Insider.dom(mainWrapper + ' #button-1508331698331:last').click();

                /* OPT-126671 START */
                const timerStorageName = `ins-timer-time-${ camp.id }`;

                Insider.storage.localStorage.set({
                    name: timerStorageName,
                    value: Insider.dateHelper.addMinutes(30).getTime(),
                    expires: Insider.dateHelper.addMinutes(30).getTime()
                });
                /* OPT-126671 END */
            }, 500);
        });

    var bundlePrice = 0;

    Insider.dom(`${ mainWrapper } .ins-product-discount`).accessNodes(function (Element) { /* OPT-126671 */
        bundlePrice += parseFloat(Insider.dom(Element).text().replace(/[^0-9.$]/g, '').replace(',', '.'));
    });

    if (bundlePrice > 0) {
        Insider.dom('.ins-bundle-price').text('CHF ' + ((bundlePrice * 0.8) || '').toFixed(2).replace(',', '.')); /* OPT-126671 */
    }
    /* OPT-72576 END */

    /* OPT-126671 START */
    let header = 'Erhalten Sie einen Rabatt von 20% auf Ihre Routine';

    if (Insider.systemRules.call('getLang') === 'fr_FR') {
        header = 'Bénéficiez d’une remise de 20% sur votre routine complète';
    } else {
        header = 'Erhalten Sie einen Rabatt von 20% auf Ihre Routine';
    }

    Insider.dom(mainWrapper).find('.ins-bundle-header').text(header);
    /* OPT-126671 END */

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

/* OPT-126671 START */
const isDesktop = Insider.browser.isDesktop();
const eventType = isDesktop ? 'click' : 'touchend';

Insider.eventManager.once(`${ eventType }.preview:wrapper:${ camp.id }`, mainWrapper, () => {
    if (!(Insider.storage.localStorage.get(`sp-camp-${ camp.id }`) || {}).joined) {
        Insider.campaign.info.storeJoinLog(camp.id);
    }
});
/* OPT-126671 END */