var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-159814 START */
        eachColorVariantContainer: 'ins-each-color-container color-variant',
        eachColor: 'ins-each-color tooltip-onetile',
        tooltipContent: 'tooltip-content',
        tooltipArrow: 'tooltip-arrow',
        /* OPT-159814 END */
        customHide: 'ins-custom-hide' /* OPT-160808 */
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
        /* OPT-159814 START */
        colorContainer: '.ins-product-color-container',
        starRating: '.ins-product-star-rating',
        productBrand: '.ins-product-brand',
        productLabel: '.ins-product-label',
        starReview: '.comp-star-rating a',
        saleBadge: '.ins-dynamic-text p',
        redirectContainer: '#layout-wrapper-1715858617339',
        productImageBox: '.ins-product-box',
        eachColorContainer: '.ins-each-color-container',
        imageArea: '.ins-image-area',
        /* OPT-159814 END */
        /* OPT-160808 START */
        imageBox: '.ins-product-box',
        selectOptionsButtonWrapper: '.ins-select-options-button-wrapper',
        selectOptionsButton: '.ins-select-options-button',
        addToCartButton: '.ins-adaptive-button-wrapper',
        bundleLabel: '.ins-bundle-label',
        addCartButton: '.ins-add-to-cart-button',
        imageContainer: '.ins-responsive-banner-image',
        generalContainer: '#ins-wrap-layout-double-16401899722640',
        /* OPT-160808 END */
         /* OPT-161695 START */
        addToCartButtonText: '.add-to-cart-text',
        partnerAddToCartButton: 'button:contains("Add to cart")',
        cartRemoveButton: '.cart-item-remove',
        plusIcon: '.qty-plus',
        minusIcon: '.qty-minus',
        cartQuantity: '.cart-quantity'
        /* OPT-161695 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-159814 START */
    hooks: {
        /* OPT-160808 START */
        getEndpoint: {
            self() {
                return `${ this.getEndpoint() }&groupProductsFields=price,original_price,discount,product_attributes&getGroupProducts=true`;
            },
        },
        /* OPT-160808 END */
        fillGeneralProductContent: {
            before(item) {
                const { itemContainer } = this.global;
                /* OPT-160808 START */
                const { discount, product_attributes, group_products, url } = item;
                const { star_rating, product_brand, product_label, product_color, product_label1 } = product_attributes;
                const { selectors: { colorContainer, starRating, productBrand, productLabel, starReview, saleBadge,
                    imageBox, selectOptionsButton, bundleLabel },
                    classes: { eachColorVariantContainer, eachColor, tooltipContent, tooltipArrow, customHide } } = templateConfig;
                /* OPT-160808 END*/
                let outerHtml = '';

                itemContainer.find(`${ colorContainer } > div`).remove();
                itemContainer.find(`${ starRating } > div`).remove();
                itemContainer.find(productBrand).text('');
                itemContainer.find(productLabel).attr('src', '');

                itemContainer.find(starRating).append(star_rating ?? '');
                itemContainer.find(productBrand).text(product_brand ?? '');
                itemContainer.find(productLabel).attr('src', product_label !== product_label1 ? product_label : ''); /* OPT-160808 */

                const parsedRating = itemContainer.find(starReview).text().replace(/[^0-9]/g, '');

                itemContainer.find(starReview).text(`(${ parsedRating })`);

                (product_color ?? []).forEach((color, index) => {
                    const colorArray = color?.split(',') ?? [];
                    const colorUrl = colorArray?.[1]; /* OPT-160808 */

                    if (index > 2) {
                        return;
                    }

                    if (colorUrl !== ' ') { /* OPT-160808 */
                        outerHtml +=
                        `<div class="${ eachColorVariantContainer }" image-data="${ colorUrl }"
                            style="background: url(${ colorUrl })">
                            <div class="${ eachColor }">
                                <div class="${ tooltipContent }">${ colorArray?.[0] ?? '' }</div>
                                <div class="${ tooltipArrow }"></div>
                            </div>
                        </div>`;
                    }
                });

                itemContainer.find(colorContainer).append(outerHtml);

                itemContainer.find(imageBox).attr('href', 'javascript:void(0);'); /* OPT-160808 */

                if (itemContainer.find(eachColorContainer).exists() && (product_color ?? []).length > 3) { /* OPT-160808 */
                    itemContainer.find(colorContainer).append(`<div>+${ product_color.length - 3 }</div>`);
                }

                if (discount?.['SGD'] > 0) {
                    itemContainer.find(saleBadge).css('display', 'flex');
                } else {
                    itemContainer.find(saleBadge).css('display', 'none');
                }

                /* OPT-160808 START */
                const $bundleLabel = itemContainer.find(bundleLabel);

                $bundleLabel.addClass(customHide);

                if (product_label1) {
                    $bundleLabel.removeClass(customHide).attr('src', product_label1);
                }

                itemContainer.find(selectOptionsButton).removeAttr('select-options');

                if (group_products.length > 1) {
                    const startIndex = url.indexOf('products/') + 'products/'.length;
                    const endIndex = url.indexOf('?', startIndex);
                    const popupText = endIndex === -1 ? url.substring(startIndex) : url.substring(startIndex, endIndex);  

                    itemContainer.find(selectOptionsButton).attr('select-options', popupText);
                }
                /* OPT-160808 END */
            },
        },
    }
    /* OPT-159814 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'ins-single-product',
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

    /* OPT-161695 START */
    checkCart();
    setEvent();
    /* OPT-161695 END */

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

/* OPT-159814 START */
const { redirectContainer, productImageBox, eachColorContainer, imageArea } = templateConfig.selectors;

Insider.eventManager.once(`click.redirect:product:page:${ camp.id }`, redirectContainer, (event) => {
    Insider.dom(event.currentTarget).siblings().find(productImageBox).click();
});

Insider.eventManager.once(`pointerup.change:image:${ camp.id }`, eachColorContainer, (event) => {
    const $currentTarget = Insider.dom(event.currentTarget);
    const getImage = $currentTarget?.attr('image-data').replace('x64', 'x1024');

    if (getImage !== ' ') {
        $currentTarget.parent().parent().find(imageArea).attr('src', getImage);
    }
});
/* OPT-159814 END */

/* OPT-160808 START */
const { selectOptionsButton, imageBox, selectOptionsButtonWrapper, addToCartButton, imageContainer,
    addCartButton, generalContainer } = templateConfig.selectors;
const { customHide } = templateConfig.classes;

Insider.dom(`.ins-preview-wrapper-${ camp.id } ${ imageBox }`).attr('href', 'javascript:void(0);');

Insider.eventManager.once(`click.select:options:${ camp.id }`, selectOptionsButton, (event) => {
    const $targetNode = Insider.dom(event.target);
    const redirectionLink = $targetNode.attr('select-options') ?? '';

    if (!Insider.storage.localStorage.get(`sp-camp-${ camp.id }`).joined) {
        Insider.campaign.info.storeJoinLog(camp.id);
    }

    document.dispatchEvent(new CustomEvent('openQuickview', { detail: { handle: redirectionLink }}));

    $targetNode.parent().addClass(customHide);
});

Insider.eventManager.once(`click.image:box:${ camp.id }`, imageContainer, (event) => {
    const $parentNode = Insider.dom(event.target).closest(generalContainer);
    const redirectionText =  $parentNode.find(selectOptionsButton).attr('select-options');

    if (redirectionText) {
        $parentNode.find(selectOptionsButtonWrapper).removeClass(customHide);
    } else {
        $parentNode.find(addToCartButton).removeClass(customHide);
    }
});

Insider.eventManager.once(`click.add:cart:button:${ camp.id }`, addCartButton, (event) => {

    Insider.dom(event.target).closest(addToCartButton).addClass(customHide);
});
/* OPT-160808 END */

/* OPT-161695 START */
const setEvent = () => {
    const { addToCartButtonText, partnerAddToCartButton, cartRemoveButton, plusIcon,
        minusIcon, cartQuantity } = templateConfig.selectors;

    Insider.eventManager.once(`click.update:cart:${ camp.id }`,
        `${ selectOptionsButton }, ${ addToCartButtonText }, ${ partnerAddToCartButton }, ${ cartRemoveButton }, ${ plusIcon }, ${ minusIcon }, ${ cartQuantity}`,
            () => {
            setTimeout(() => {
                checkCart();
            }, 3000);
        });
};

Insider.utils.opt.ajaxListener((url, response, method) => {
    if (method === 'GET' && url.indexOf('/cart.js') > -1) {
        setTimeout(() => {
            checkCart();
        }, 3000);
    }
});

const checkCart = () => {
    const { addToCartButtonText } = templateConfig.selectors;

    const cartItems = Insider.storage.localStorage.get('ins-cart-product-list')?.productList ?? [];
    const $mainWrapper = Insider.dom(mainWrapper);

    $mainWrapper.find(addToCartButtonText).text('Add To Cart');
    $mainWrapper.find(selectOptionsButton).text('Select Options');

    cartItems.forEach((product) => {
        const productElements = Insider.dom(`[data-product-id="${ product.id }"]`);

        productElements.each((index, element) => {
            const $element = Insider.dom(element);

            $element.find(selectOptionsButton).text('Added To Cart');
            $element.find(addToCartButtonText).text('Added To Cart');
        });
    });
};
/* OPT-161695 END */



