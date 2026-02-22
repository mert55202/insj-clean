var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

/* OPT-118579 START */
const badgeClasses = {
    badgeWrapper: 'ins-product-campaign-badge-wrapper',
    animationAvailable: 'ins-animation-available',
    badgeText: 'ins-product-campaign-badge-text',
};

const badgeSelectors = Object.keys(badgeClasses).reduce(function (createdSelector, key) {
    createdSelector[key] = `.${ badgeClasses[key] }`;

    return createdSelector;
}, {});
/* OPT-118579 END */

const templateConfig = {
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
        productImageBox: '.ins-image-box',
        productImageBoxHover: '.ins-image-box-hover',
        /* OPT-185669 START */
        product30Discount: '.ins-product-30-discount',
        product50Discount: '.ins-product-50-discount',
        /* OPT-185669 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-78007 START */
    hooks: {
        fillGeneralProductContent: {
            after: (item) => {
                var productAttributes = item.product_attributes || {};
                var $imageBox = this.global.itemContainer.find('.ins-image-box');
                var $imageBoxHover = this.global.itemContainer.find('.ins-image-box-hover');
                /* OPT-116563 START */
                const that = this;
                const badgeText = item.product_attributes.product_campaigns || '';

                that.global.itemContainer.removeClass(badgeClasses.animationAvailable)
                    .find(`.${ badgeClasses.badgeText }`).remove();

                if (badgeText.split('/').length > 2) {
                    that.global.itemContainer.addClass(badgeClasses.animationAvailable);
                }

                badgeText.split('/').forEach(function (campaignTexts, index) {
                    if (index < 2 && campaignTexts.length) {
                        const hideClass = index % 2 === 0 ? '' : 'ins-display-none';

                        const html =
                        `<div class="${ badgeClasses.badgeText } ${ hideClass }" data-index=${ index }">
                            ${ campaignTexts }
                        </div>`;

                        that.global.itemContainer.find(badgeSelectors.badgeWrapper).append(html);
                    }
                });
                /* OPT-116563 END */

                if (productAttributes.change_image_on_hover &&
                    item.image_url !== productAttributes.change_image_on_hover) {
                    $imageBoxHover
                        .css('background-image', 'url("' + (productAttributes.change_image_on_hover || '') + '")');
                    $imageBox.addClass('ins-available-hover');
                } else {
                    $imageBoxHover.attr('style', 'display: none !important');
                    $imageBox.removeClass('ins-available-hover');
                }
                /* OPT-185669 START */
                const $itemContainer = this.global.itemContainer;
                const { product30Discount, product50Discount } =  templateConfig.selectors;
                const originalPrice = item.original_price[Insider.systemRules.call('getCurrency')];

                $itemContainer.find(product30Discount)
                    .text(`%30 İndirimle : ${ (originalPrice * 0.7).toLocaleString('en-US') } TL`);
                $itemContainer.find(product50Discount)
                    .text(`2.'ye %50 ile : ${ (originalPrice * 0.5).toLocaleString('en-US') } TL`);
                /* OPT-185669 END */
            }
        },
        /* OPT-160000 START */
        getEndpoint: {
            self() {
                let whistlistProducts = Insider.storageAccessor.wishlistProducts();

                if (!camp.id) {
                    whistlistProducts = [
                        { id: '2010052622_82626' },
                        { id: '1010037671_79409' },
                        { id: '2010052546_81564' },
                        { id: '1010038118_82546' },
                    ];
                }

                const productFilter = whistlistProducts.reduce((accumulator, product, index, array) => (
                    accumulator += product.id + (array.length === index + 1 ? '' : ','), accumulator
                ), '');

                return this.getEndpoint().replace('1010037671_79409', productFilter);
            }
        },
        /* OPT-160000 END */
    }
    /* OPT-78007 END */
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
            productImageBoxHover: '.ins-image-box-hover', /* OPT-78007 */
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
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length / 2, /* OPT-116563 */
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
        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');

        /* OPT-78007 START */
        Insider.dom(elements.productImageBoxHover).height(settings.imageAreaHeight);
        Insider.dom(elements.productImageBoxHover).css('display', 'none');
        /* OPT-78007 END */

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

    /* OPT-78007 START */
    smartRecommenderSlider.setCustomEvents = function () {
        var imageBox = '.ins-image-box';
        var imageBoxHover = '.ins-image-box-hover';

        Insider.eventManager.once('mouseover.change:product:image:with:hover:' + camp.id,
            mainWrapper + ' .ins-web-smart-recommender-box-item', function () {
                var $element = Insider.dom(this);

                if (!Insider.__external['imageChangedOnHover'] &&
                    $element.find(imageBox).hasClass('ins-available-hover')) {
                    $element.find(imageBox).css('display', 'none');
                    $element.find(imageBoxHover).css('display', 'flex');

                    Insider.__external['imageChangedOnHover'] = true;
                }
            });

        Insider.eventManager.once('mouseout.change:product:image:with:original:' + camp.id,
            mainWrapper + ' .ins-web-smart-recommender-box-item', function () {
                var $element = Insider.dom(this);

                if (Insider.__external['imageChangedOnHover']) {
                    $element.find(imageBoxHover).css('display', 'none');
                    $element.find(imageBox).css('display', 'flex');

                    Insider.__external['imageChangedOnHover'] = false;
                }
            });
    };
    /* OPT-78007 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setCustomEvents(); /* OPT-78007 */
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
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js?migration=true',
        success: templateInit
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

/* OPT-118579 START */
setInterval(() => {
    Insider.dom(
        `.ins-preview-wrapper-${ camp.id } ${ badgeSelectors.animationAvailable } ${ badgeSelectors.badgeText }:even`)
        .toggleClass(templateConfig.classes.hideRecommenderClass);
    Insider.dom(
        `.ins-preview-wrapper-${ camp.id } ${ badgeSelectors.animationAvailable } ${ badgeSelectors.badgeText }:odd`)
        .toggleClass(templateConfig.classes.hideRecommenderClass);
}, 6000);
/* OPT-118579 END */









