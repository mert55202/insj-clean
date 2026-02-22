var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
/* OPT-132044 START */
var currency = Insider.systemRules.call('getCurrency');
var brandNameConfig = {
    1690000055: '스파오',
    1690000132: '모던하우스',
    1690000120: '미쏘',
    1690000333: '클라비스',
    1690000158: '로엠',
    1690000438: '에블린',
    1690000063: '슈펜',
    1690000248: '후아유',
    1690000447: '애니바디',
    1690000205: '뉴발란스'
    
    
/*  The first Setting order 
    1690000055: '스파오',
    1690000132: '모던하우스',
    1690000120: '미쏘',
    1690000063: '슈펜',
    1690000333: '클라비스',
    1690000438: '에블린',
    1690000447: '애니바디',
    1690000158: '로엠',
    1690000248: '후아유',
    1690000205: '뉴발란스'*/
};

var selectedCategory = '1690000055';
/* OPT-132044 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-132044 START */
        selected: 'selected',
        productWrapper: 'ins-web-smart-recommender-box-item',
        /* OPT-132044 END */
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
        categoryListItem: mainWrapper + ' .ins-category-list-item', /* OPT-132044 */
        productPrice: '[data-price-type="sale_price"] .ins-product-price', /* OPT-134053 */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
    },
    /* OPT-132044 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                var productContainer = this.global.itemContainer;
                var discountRate = productContainer.find('.ins-badge-container.ins-product-image-badge').text().trim();
                var brandName = ((product.product_attributes || {}).brand_name || '');
                /* OPT-134053 START */
                var $productPrice = productContainer.find(templateConfig.selectors.productPrice);
                var currencySymbol = '원';
                var newPriceFormat = $productPrice.text().replace(currencySymbol, '').replace(' ', ''); /* QH-138470 */
                /* OPT-134053 END */

                const productUrl = (product.url || '').replace('#', ''); /* OPT-143437 */
                
                productContainer.find('.ins-product-brand, .ins-custom-discount-badge').remove();
                
                productContainer.find('#ins-wrap-block-16401899775513').css('display', 'block', 'important');

                if (discountRate > 0) {
                    var discountHTML = '<div class="ins-custom-discount-badge">' + discountRate + '%</div>';

                    productContainer.find(templateConfig.selectors.productPrice).after(discountHTML); /* OPT-134053 */
                }

                if (brandName) {
                    var brandHTML = '<div class="ins-product-brand">' + brandName + '</div>';

                    productContainer.find('#ins-wrap-block-16401899775512').before(brandHTML);
                }

                if ((product.price || {})[currency] === (product.original_price || {})[currency]) {
                    productContainer.find('#ins-wrap-block-16401899775513').css('display', 'none', 'important');
                }
                
                /* OPT-134053 START */
                $productPrice.text(newPriceFormat);
                $productPrice.append('<span>' + currencySymbol + '</span>');
                /* OPT-134053 END */
                
               productContainer.find('.ins-product-box.ins-element-link').attr('href', productUrl); /* OPT-143437 */
               productContainer.find('[id*="ins-dynamic-text-"]').attr('href', productUrl); /* OPT-147514 */
            }
        },
        getEndpoint: {
            self: function () {
                return this.getEndpoint() + '&filter=[product_attributes.brand_name][=][' +
                    brandNameConfig[selectedCategory] + ']';
            }
        }
    }
    /* OPT-132044 END */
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
            eachItemWidth: Number('#{{Card Width}}'),
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length / 3, /* OPT-132044 */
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

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width();
        var customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding)
                / (settings.eachItemWidth + settings.betweenItemMargin));
        var itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        var eachItemWidth = settings.isResponsiveMode
            ? (recommenderWrapperWidth - (2 * settings.padding) - ((itemCount - 1) * settings.betweenItemMargin))
                / itemCount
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
                    //Insider.dom(element).attr('style', 'display: none !important');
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

    /* OPT-132044 START */
    smartRecommenderSlider.setCategoryConfig = function () {
        Insider.dom(templateConfig.selectors.categoryListItem + '[data-category="' + selectedCategory + '"]')
            .addClass(templateConfig.classes.selected);

        Insider.eventManager.once('click.select:category:' + camp.id, templateConfig.selectors.categoryListItem,
            function (event) {
                var $target = Insider.dom(event.target).parent();

                if ($target.hasClass(templateConfig.classes.selected)) {
                    return false;
                }

                selectedCategory = $target.attr('data-category');

                Insider.dom(templateConfig.selectors.categoryListItem + '.' + templateConfig.classes.selected)
                    .removeClass(templateConfig.classes.selected);

                $target.addClass(templateConfig.classes.selected);

                Insider.eventManager.dispatch('framelessInited' + camp.id);
            });
    };
    /* OPT-132044 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();
        smartRecommenderSlider.setCategoryConfig(); /* OPT-132044 */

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

//Insider.dom('.ins-preview-wrapper-' + camp.id).addClass('ins-component'); /* OPT-116472 */

/* OPT-139874 START */
/* const selectors = {
    productInfo: `.ins-preview-wrapper-4727 #ins-wrap-layout-quadruple-16401899722640`,
    productTitle: '#ins-dynamic-text-1647932539333',
    productImage: '#ins-product-image-1647932527287',
    listItem: 'a.ins-category-list-item.ins-element-link'
};

setTimeout(() => {
    Insider.dom(selectors.productInfo).accessNodes((item) => {
        const productLink = Insider.dom(item).find(selectors.productImage).attr('href') || '';

        Insider.dom(item).find(selectors.productTitle).attr('href', productLink);
    });
    
    Insider.eventManager.once(`click.brand:click:4727`, selectors.listItem, (event) => {
        Insider.dom(event.target).find('div').click();
    });
}, 1000); OPT-147514 */
/* OPT-139874 END */









