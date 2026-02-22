var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-154614 START */
        vipBadge: 'ins-vip-badge',
        prefix: 'prefix',
        vipBadgeTop: 'ins-vip-badge-top',
        vipBadgeTopRight: 'ins-vip-badge-top-right',
        saleBadge: 'ins-sale-badge-top',
        vipPriceClass: 'ins-vip-price',
        show: 'ins-show',
        hide: 'ins-hide'
        /* OPT-154614 END */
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
        /* OPT-154614 START */
        priceContainer: '.ins-product-discount-container',
        productPrice: '.ins-product-price',
        discountPrice: '.ins-product-discount',
        badge: '.ins-badge-overlay'
        /* OPT-154614 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-154614 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { priceContainer, productPrice, discountPrice, badge } = templateConfig.selectors;
                const { vipBadge, prefix, vipBadgeTop,
                    vipBadgeTopRight, show, hide, saleBadge, vipPriceClass } = templateConfig.classes;

                const { itemContainer } = this.global;

                const $priceEl = itemContainer.find(productPrice);
                const $discountEl = itemContainer.find(discountPrice);
                const $badgeEl = itemContainer.find(badge);

                const productAttributes = product?.product_attributes ?? {};
                const reviewDatas = Insider.fns.parse(productAttributes.stars_reviews || '{}');
                const originalPrice = productAttributes?.original_price_amount;
                const vipPrice = productAttributes?.vip_price_amount;
                const salePrice = productAttributes?.sale_price_amount;
                const lastDiscountPrice = vipPrice ?? salePrice ?? $discountEl.text().replace(/\s/g, '');

                let prefixReg = '';
                let prefixBadge = '';
                let prefixBadgeTop = '';
                let saleBadgeTop = '';

                const htmlConfig = {
                    vipText: 'VIP',
                    saveText: 'Save',
                    saleText: 'Sale'
                };

                itemContainer.find('.ins-full-stars')
                    .css('width', (Number(reviewDatas.rate || 0) * 20) + '%');

                itemContainer.find('.ins-stars-count').text('(' + (reviewDatas.reviewCount || 0) + ')');

                if (productAttributes.has_vip_badge) {
                    const { vipText, saveText } = htmlConfig;

                    prefixReg = 'Reg: ';

                    prefixBadge =
                    `<div class=${ vipBadge }>
                        <span class=${ prefix }>
                            ${ vipText }
                        </span>
                    </div>`;

                    prefixBadgeTop =
                    `<div class=${ vipBadgeTop }>
                        <div class=${ vipBadgeTopRight }>
                            <span>${ vipText } ${ saveText }</span>
                        </div>
                    </div>`;

                    $priceEl.addClass(vipPriceClass);

                    $discountEl.css('text-decoration', 'none', 'important');

                    $discountEl.html(prefixReg + originalPrice);
                    $priceEl.html(prefixBadge + lastDiscountPrice);
                    $badgeEl.html(prefixBadgeTop);
                } else if (salePrice && (salePrice !== originalPrice)) {
                    prefixReg = 'Reg: ';

                    saleBadgeTop = `<div class=${ saleBadge }>${ htmlConfig.saleText }</div>`;

                    $discountEl.css('text-decoration', 'line-through', 'important');

                    $discountEl.html(prefixReg + originalPrice);
                    $priceEl.html(salePrice);
                    $badgeEl.html(saleBadgeTop);
                } else {
                    prefixReg = '';

                    $discountEl.closest(priceContainer).removeClass(show).addClass(hide);

                    $badgeEl.html('');
                    $priceEl.html(originalPrice);
                }
            }
        }
    }
    /* OPT-154614 END */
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
        Insider.dom(elements.productImageBox).height(eachItemWidth * 1);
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

    smartRecommenderSlider.checkArrowButtons = function () {
        var currentItem = Number(Insider.dom(elements.ul).attr('data-current'));
        var disableArrowClass = 'ins-disable-arrow';

        if (currentItem < settings.itemCount - settings.windowItemCount) {
            Insider.dom(elements.next).removeClass(disableArrowClass);
        } else if (!settings.isLoopActive) {
            Insider.dom(elements.next).addClass(disableArrowClass);
        }

        if (currentItem > 0) {
            Insider.dom(elements.prev).removeClass(disableArrowClass);
        } else if (!settings.isLoopActive) {
            Insider.dom(elements.prev).addClass(disableArrowClass);
        }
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









