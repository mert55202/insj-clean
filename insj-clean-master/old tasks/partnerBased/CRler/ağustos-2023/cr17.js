var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

/* OPT-133026 START */
const loggedUserId = ((window.insider_object || {}).user || {}).uuid || '';
const eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';
const wishlistButtonSelector = '#product-image-button-add-to-wishlist-1689883084799';

const setWishlistButtonActive = () => {
    if (loggedUserId) {
        let isButtonsSet = false;

        Insider.__external.ajaxListener(function (url, response, method) {
            if (method === 'GET' && url.indexOf('?limit=') > -1 && !isButtonsSet) {
                const wishlistItems = [];
                const wishlistResults = Insider.fns.parse(response).results || [];

                wishlistResults.forEach((result) => {
                    wishlistItems.push(((result || {}).product || {}).pk || 0);
                });

                Insider.dom(wishlistButtonSelector).accessNodes((node) => {
                    const $currentElement = Insider.dom(node);

                    if (wishlistItems.includes(parseInt($currentElement.attr('ins-product-id')))) {
                        $currentElement.find('i').removeClass('far').addClass('fas');
                    }
                });

                isButtonsSet = true;
            }
        });

        Insider.systemRules.call('wishListActions').get();
    }
};

Insider.eventManager.once(`${ eventType }.add:to:wish:list:${ camp.id }`, wishlistButtonSelector, (event) => {
    if (loggedUserId) {
        const $clickedElement = Insider.dom(event.target);
        const wishlistIcon = $clickedElement.parent().find('i.ins-wishlist-icon');
        const currentProductId = $clickedElement.parent().attr('ins-product-id');

        if (wishlistIcon.hasClass('far')) {
            wishlistIcon.removeClass('far').addClass('fas');

            Insider.systemRules.wishListActions().add({
                product: {
                    id: currentProductId,
                }
            });
        } else if (wishlistIcon.hasClass('fas')) {
            wishlistIcon.removeClass('fas').addClass('far');

            Insider.systemRules.wishListActions().remove({
                product: {
                    id: currentProductId,
                }
            });
        }
    }
});
/* OPT-133026 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-body .ins-mobile-web-smart-recommender-box-item',
        productItem: mainWrapper + ' .ins-mobile-web-smart-recommender-box-item .ins-product-content',
        innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToWishlistWrapper: mainWrapper + ' .ins-add-to-wishlist, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        productImageIconButtonMouseEventTarget: mainWrapper + ' .ins-product-image-button .ins-mouse-event-target',
        dropdownContainer: mainWrapper + ' .ins-product-dropdown-container',
        productCardDesigner: mainWrapper + ' .ins-product-card-designer',
        productCardDesignerItem: mainWrapper + ' .ins-product-card-designer > .ins-mobile-web-smart-recommender-box-item',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
    },
    /* OPT-133026 START */
    hooks: {
        getEndpoint: {
            self() {
                const endpoint = this.getEndpoint();
                const lastCategories = Insider.storage.localStorage.get('insCustomAttributes').son_gezilen_kategoriler
                    || [];
                let filter = '&filter=';

                lastCategories.forEach((category) => {
                    filter += `([category][~][${ encodeURIComponent(category) }])|`;
                });

                return lastCategories.length !== 0 ? endpoint + filter.slice(0, -1) : endpoint;
            }
        },
        fillGeneralProductContent: {
            after(item) {
                const { currency, itemContainer } = this.global;
                const { discount, original_price, price } = item;
                const wishlistIconHtml = '<i class="far fa-heart ins-wishlist-icon"></i>';
                const cargoText = item.original_price['TRY'] > 499
                    ? 'KARGO BEDAVA<br>' : '499 TL VE ÜZERİ ÜCRETSİZ KARGO'; /* OPT-133026 */

                itemContainer.find('.ins-discount-price-percentage, .ins-original-price').remove();

                /* OPT-133026 START */
                itemContainer.find('.ins-wishlist-icon').remove();
                Insider.dom(wishlistButtonSelector).removeAttr('action-button-type');
                Insider.dom(wishlistButtonSelector).removeAttr('data-redirection-url');
                /* OPT-133026 START */

                if (discount[currency] !== 0) {
                    const discountPercentage = 100 - parseFloat(price[currency] * 100 / original_price[currency])
                        .toFixed();

                    setPriceHtml(discountPercentage, original_price, currency, itemContainer);
                } else {
                    itemContainer.find('.ins-discount-price-percentage, .ins-original-price').remove();
                }

                itemContainer.find('.ins-cargo-badge').html(cargoText);
                itemContainer.find('.ins-product-image-wishlist').append(wishlistIconHtml);
                itemContainer.find('.ins-product-image-wishlist img')
                    .addClass(templateConfig.classes.hideRecommenderClass);
            }
        }
    }
    /* OPT-133026 END */
};

/* OPT-133026 START */
const formatNumber = (number) => {
    const [integerPart, decimalPart = '00'] = number.toString().split('.');
    const formattedDecimalPart = decimalPart.padEnd(2, '0');
    const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return `${ formattedIntegerPart },${ formattedDecimalPart }`;
};
/* OPT-133026 END */

/* OPT-130088 START */
const setPriceHtml = (discountPercentage, original_price, currency, itemContainer) => {
    const discountPriceHtml =
    `<div class="ins-discount-price-container">
        <span class="ins-discount-price-percentage">%${ discountPercentage }</span>
        <div class="ins-discounted-price-wrapper">
            <span class="ins-original-price">${ formatNumber(original_price[currency]) } TL</span>
        </div>
    </div>`;

    itemContainer.find('.ins-product-price-container').append(discountPriceHtml);
    itemContainer.find('.ins-discount-price-container .ins-discounted-price-wrapper')
        .append(itemContainer.find('.ins-product-price'));
};
/* OPT-130088 END */

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'single-product',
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

        setWishlistButtonActive(); /* OPT-133026 */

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

















