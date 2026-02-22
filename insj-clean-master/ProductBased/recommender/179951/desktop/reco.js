var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
/* OPT-178881 START */
const addToCartImageUrl = 'https://image.useinsider.com/ozonebg/defaultImageLibrary/cart-1711320092.png';
const addedToCartImageUrl = 'https://image.useinsider.com/ozonebg/defaultImageLibrary/added-cart-1711320155.png';
const basketProducts = Insider.systemRules.call('getPaidProducts').map((product) => product.id);
/* OPT-178881 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-154720 START */
        hide: 'ins-hide',
        oldPrice: 'ins-old-price',
        precision: 'ins-precision',
        currencySymbol: 'ins-currency',
        priceLabel: 'ins-price-label',
        strikeThrough: 'ins-strike-through-price',
        /* OPT-154720 END */
        copyAddToCartImage: 'ins-custom-copy-add-to-cart-image', /* OPT-178881 */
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
        /* OPT-154720 START */
        originalPrice: '[data-element-name="Original Price"] .ins-product-price',
        discountPrice: '[data-element-name="Sale Price"] .ins-product-price',
        dynamicBadge: '.ins-element-dynamic-badge',
        /* OPT-154720 END */
        /* OPT-178881 START */
        addToCart: '.ins-add-to-cart-wrapper',
        buttonImage: '.action-button-icon',
        addToCartText: '.add-to-cart-text',
        /* OPT-178881 END */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-154720 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { originalPrice, discountPrice, dynamicBadge, addToCart,buttonImage } = templateConfig.selectors;
                const { hide, oldPrice, precision, currencySymbol: currencyClass, strikeThrough,
                    priceLabel: priceLabelClass, hideRecommenderClass, copyAddToCartImage } = templateConfig.classes;
                const { discount, omnibus_price, original_price, price, item_id } = product;

                const $itemContainer = this.global.itemContainer;
                const $originalPrice = $itemContainer.find(originalPrice);
                const $discountPrice = $itemContainer.find(discountPrice);
                const $badge = $itemContainer.find(dynamicBadge);
                const currencySymbol = 'лв.';
                const priceLabel = 'ПЦД:';
                const currency = Insider.systemRules.call('getCurrency');
                const $ratingStar = $itemContainer.find('.rating-svg-icon path');

                const setPriceHTML = (priceType) => {
                    const splitPrice = priceType[currency].toFixed(2).split('.');

                    const priceHTML =
                    `<span class="${ oldPrice }">
                        ${ splitPrice[0] }<span class="${ precision }">,${ splitPrice[1] }</span>
                        <span class="${ currencyClass }"> ${ currencySymbol }</span>
                    </span>`;

                    return priceHTML;
                };

                if (omnibus_price[currency] === 0 && discount[currency] > 0) {
                    $originalPrice.removeClass(hide);
                    $badge.removeClass(hide);
                    $originalPrice.text('').append(setPriceHTML(original_price));
                    $discountPrice.text('').append(setPriceHTML(price));
                    $itemContainer.find(`${ originalPrice } .${ oldPrice }`).addClass(strikeThrough);
                } else {
                    $originalPrice.addClass(hide);
                    $discountPrice.text('').append(setPriceHTML(price));
                }

                if (omnibus_price[currency] > 0) {
                    const priceLabelHTML = `<span class="${ priceLabelClass }">${ priceLabel } </span>`;

                    $originalPrice.removeClass(hide);
                    $badge.addClass(hide);
                    $originalPrice.text('').prepend(priceLabelHTML).append(setPriceHTML(original_price));
                    $discountPrice.text('').append(setPriceHTML(omnibus_price));
                }

                if ($ratingStar.attr('fill') === '#FFFFFF') {
                    $ratingStar.attr('stroke', '#CACACA').attr('stroke-width', 2);
                } else {
                    $ratingStar.attr('stroke', '#FF932F').attr('stroke-width', 2);
                }

                /* OPT-178881 START */
                const $addToCart = $itemContainer.find(addToCart).parent();
                const $addToCartImage = $addToCart.find(buttonImage).clone();

                $itemContainer.find(`.${ copyAddToCartImage }`).remove();
                $addToCart.removeClass(hideRecommenderClass);

                $addToCartImage.attr({
                    'src': addedToCartImageUrl,
                    'product-id': item_id
                }).addClass(copyAddToCartImage);

                if (Insider.fns.has(basketProducts, item_id)) {
                    $addToCart.addClass(hideRecommenderClass).after($addToCartImage);
                } else {
                    $addToCart.after($addToCartImage.addClass(hideRecommenderClass));
                }
                /* OPT-178881 END */
            }
        }
    }
    /* OPT-154720 END */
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
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width() - 40; /* OPT-154720 */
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

/* OPT-158377 START */
(() => {
    'use strict';

    const eventType = Insider.browser.isDesktop() ? 'click' : 'touchstart';
    const customSelector = {
        boxItem: '.ins-web-smart-recommender-box-item',
        productBox: '.ins-product-box',
    };

    const { boxItem, productBox } = customSelector;

    Insider.eventManager.once(`${ eventType }.recommender:product:${ camp.id }`, boxItem, (event) => {
        const $clickedElement = Insider.dom(event.target);
        const $clickedProductLinkElement = $clickedElement.parents(boxItem).find(productBox);

        if (!$clickedElement.hasClass('action-button-icon')) {
            $clickedProductLinkElement.click();
        }
    });
})({});
/* OPT-158377 END */
/* OPT-178881 START */
const {
    classes: { copyAddToCartImage, hideRecommenderClass },
    selectors: { addToCart, buttonImage, addToCartText }
} = templateConfig;

Insider.eventManager.once(`click.copy:add:to:cart:${ camp.id }`, `.${ copyAddToCartImage }`, (event) => {
    Insider.dom(event.currentTarget).attr('src', addToCartImageUrl);

    setTimeout(() => {
        window.location.href = 'https://www.ozone.bg/checkout/cart/';
    }, 1000);
});

Insider.eventManager.once(`click.manage:add:to:cart:button:${ camp.id }`, addToCart, (event) => {
    const $addToCartButton = Insider.dom(event.currentTarget);
    const $buttonImage = $addToCartButton.find(buttonImage);
    const clickedProductId = $addToCartButton.attr('ins-product-id');
    const $copyAddToCartButton = Insider.dom(`.${ copyAddToCartImage }[product-id="${ clickedProductId }"]`);
    const $addToCartButtonWrapper = $addToCartButton.parent();

    $buttonImage.attr('src', addedToCartImageUrl);

    $addToCartButtonWrapper.addClass(hideRecommenderClass);

    $copyAddToCartButton.removeClass(hideRecommenderClass);

    setTimeout(() => {
        if (!Insider.fns.has($addToCartButton.find(addToCartText).text(), 'Added')) {
            $buttonImage.attr('src', addToCartImageUrl);

            $addToCartButtonWrapper.removeClass(hideRecommenderClass);

            $copyAddToCartButton.addClass(hideRecommenderClass);
        }
    }, 1500);
});
/* OPT-178881 END */




