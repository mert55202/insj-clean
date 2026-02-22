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
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-119593 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                const productAttributes = product.product_attributes || {};
                const rating = productAttributes.star_rating || 0;
                const reviewCounts = productAttributes.review_counts || 0;
                const secondPictureURL = productAttributes.second_image_url || product.img || '';
                const $price = this.global.itemContainer.find('.ins-product-price');
                const $discount = this.global.itemContainer.find('.ins-product-discount');
                const productCategories = product.category || [];

                const styleCategories = {
                    'O2 Motion Styles': 'https://cdn7.bigcommerce.com/s-w9ndtozuw7/product_images/uploaded_images/o2.png',
                    'Crystal Sole Styles': 'https://cdn7.bigcommerce.com/s-w9ndtozuw7/product_images/uploaded_images/sym2.png',
                    'Crystal Sole Work': 'https://cdn11.bigcommerce.com/s-w9ndtozuw7/product_images/uploaded_images/jm-crystal-sole-work.png'
                };

                const matchedCategory = productCategories.filter((value) => Object.keys(styleCategories).includes(value));
                const styleImageSrc = styleCategories[matchedCategory[0]] || '';

                $price.css('color', '#000000', 'important');

                if (product.discount['AUD'] !== 0) {
                    $price.css('color', '#e6194b', 'important');
                }

                this.global.itemContainer.find('.ins-product-review').remove();

                let starsHTML =
                `<div class="ins-product-review" href="">
                    <div class="bv_stars_component_container" aria-hidden="true">
                        <div class="bv_stars_button_container">
                            <span class="bv_stars_svg_no_wrap" aria-hidden="true">`;

                for (let i = 0; i < 5; i++) {
                    if (i < Math.floor(rating)) {
                        starsHTML +=
                        `<svg focusable="false" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 25 25"
                            style="width: 20px !important; height: 20px !important;">
                            <polygon points=""
                                style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_99.00_sjIwscqG8u&quot;) !important;">
                            </polygon>
                            <path
                                d="M24.8676481,9.0008973 C24.7082329,8.54565507 24.2825324,8.23189792 23.7931772,8.20897226 L16.1009423,8.20897226 L13.658963,0.793674161 C13.4850788,0.296529881 12.9965414,-0.0267985214 12.4623931,0.00174912135 L12.4623931,0.00174912135 C11.9394964,-0.00194214302 11.4747239,0.328465149 11.3146628,0.81767189 L8.87268352,8.23296999 L1.20486846,8.23296999 C0.689809989,8.22949161 0.230279943,8.55030885 0.0640800798,9.0294023 C-0.102119784,9.50849575 0.0623083246,10.0383495 0.472274662,10.3447701 L6.69932193,14.9763317 L4.25734261,22.4396253 C4.08483744,22.9295881 4.25922828,23.4727606 4.68662933,23.7767181 C5.11403038,24.0806756 5.69357086,24.0736812 6.11324689,23.7595003 L12.6333317,18.9599546 L19.1778362,23.7595003 C19.381674,23.9119158 19.6299003,23.9960316 19.8860103,23.9994776 C20.2758842,24.0048539 20.6439728,23.8232161 20.8724402,23.5127115 C21.1009077,23.202207 21.1610972,22.8017824 21.0337405,22.4396253 L18.5917612,14.9763317 L24.6967095,10.3207724 C25.0258477,9.95783882 25.0937839,9.43328063 24.8676481,9.0008973 Z"
                                style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_99.00_sjIwscqG8u&quot;) !important;">
                            </path>
                            <defs>
                                <linearGradient id="bv_inline_ratings_star_filled_${ i }_99.00_sjIwscqG8u" x1="99.99%" y1="0%" x2="100%"
                                    y2="0%">
                                    <stop offset="0%" style="stop-color: rgb(24, 55, 98); stop-opacity: 1;"></stop>
                                    <stop offset="1%" style="stop-color: rgb(229, 229, 229); stop-opacity: 1;"></stop>
                                </linearGradient>
                            </defs>
                        </svg>`
                    } else if (i === Math.floor(rating)) {
                        starsHTML +=
                        `<svg focusable="false" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 25 25"
                            style="width: 20px !important; height: 20px !important;">
                            <polygon points=""
                                style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_${ Math.floor((rating % 1) * 100) }.00_sjIwscqG8u&quot;) !important;">
                            </polygon>
                            <path
                                d="M24.8676481,9.0008973 C24.7082329,8.54565507 24.2825324,8.23189792 23.7931772,8.20897226 L16.1009423,8.20897226 L13.658963,0.793674161 C13.4850788,0.296529881 12.9965414,-0.0267985214 12.4623931,0.00174912135 L12.4623931,0.00174912135 C11.9394964,-0.00194214302 11.4747239,0.328465149 11.3146628,0.81767189 L8.87268352,8.23296999 L1.20486846,8.23296999 C0.689809989,8.22949161 0.230279943,8.55030885 0.0640800798,9.0294023 C-0.102119784,9.50849575 0.0623083246,10.0383495 0.472274662,10.3447701 L6.69932193,14.9763317 L4.25734261,22.4396253 C4.08483744,22.9295881 4.25922828,23.4727606 4.68662933,23.7767181 C5.11403038,24.0806756 5.69357086,24.0736812 6.11324689,23.7595003 L12.6333317,18.9599546 L19.1778362,23.7595003 C19.381674,23.9119158 19.6299003,23.9960316 19.8860103,23.9994776 C20.2758842,24.0048539 20.6439728,23.8232161 20.8724402,23.5127115 C21.1009077,23.202207 21.1610972,22.8017824 21.0337405,22.4396253 L18.5917612,14.9763317 L24.6967095,10.3207724 C25.0258477,9.95783882 25.0937839,9.43328063 24.8676481,9.0008973 Z"
                                style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_${ Math.floor((rating % 1) * 100) }.00_sjIwscqG8u&quot;) !important;">
                            </path>
                            <defs>
                                <linearGradient id="bv_inline_ratings_star_filled_${ i }_${ Math.floor((rating % 1) * 100) }.00_sjIwscqG8u" x1="${ Math.floor((rating % 1) * 100) }%" y1="0%" x2="100%"
                                    y2="0%">
                                    <stop offset="0%" style="stop-color: rgb(24, 55, 98); stop-opacity: 1;"></stop>
                                    <stop offset="1%" style="stop-color: rgb(229, 229, 229); stop-opacity: 1;"></stop>
                                </linearGradient>
                            </defs>
                        </svg>`;
                    } else if (i > Math.floor(rating)) {
                        starsHTML +=
                        `<svg focusable="false" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 25 25"
                            style="width: 20px !important; height: 20px !important;">
                            <polygon points=""
                                style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_00.00_sjIwscqG8u&quot;) !important;">
                            </polygon>
                            <path
                                d="M24.8676481,9.0008973 C24.7082329,8.54565507 24.2825324,8.23189792 23.7931772,8.20897226 L16.1009423,8.20897226 L13.658963,0.793674161 C13.4850788,0.296529881 12.9965414,-0.0267985214 12.4623931,0.00174912135 L12.4623931,0.00174912135 C11.9394964,-0.00194214302 11.4747239,0.328465149 11.3146628,0.81767189 L8.87268352,8.23296999 L1.20486846,8.23296999 C0.689809989,8.22949161 0.230279943,8.55030885 0.0640800798,9.0294023 C-0.102119784,9.50849575 0.0623083246,10.0383495 0.472274662,10.3447701 L6.69932193,14.9763317 L4.25734261,22.4396253 C4.08483744,22.9295881 4.25922828,23.4727606 4.68662933,23.7767181 C5.11403038,24.0806756 5.69357086,24.0736812 6.11324689,23.7595003 L12.6333317,18.9599546 L19.1778362,23.7595003 C19.381674,23.9119158 19.6299003,23.9960316 19.8860103,23.9994776 C20.2758842,24.0048539 20.6439728,23.8232161 20.8724402,23.5127115 C21.1009077,23.202207 21.1610972,22.8017824 21.0337405,22.4396253 L18.5917612,14.9763317 L24.6967095,10.3207724 C25.0258477,9.95783882 25.0937839,9.43328063 24.8676481,9.0008973 Z"
                                style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_00.00_sjIwscqG8u&quot;) !important;">
                            </path>
                            <defs>
                                <linearGradient id="bv_inline_ratings_star_filled_${ i }_00.00_sjIwscqG8u" x1="0.00%" y1="0%" x2="100%"
                                    y2="0%">
                                    <stop offset="0%" style="stop-color: rgb(24, 55, 98); stop-opacity: 1;"></stop>
                                    <stop offset="1%" style="stop-color: rgb(229, 229, 229); stop-opacity: 1;"></stop>
                                </linearGradient>
                            </defs>
                        </svg>`;
                    }
                }

                starsHTML +=
                            `</span>
                        </div>
                    </div>
                    <div class="ins-star-rating" aria-hidden="true">
                        <div class="bv_text">0.0</div>
                    </div>
                    <div class="ins-review-count" aria-hidden="true">
                        <div class="bv_text">(0)</div>
                    </div>
                </div>`;

                this.global.itemContainer.find('.ins-dynamic-wrap-area').prepend(starsHTML);
                this.global.itemContainer.find('.ins-star-rating > div').text(rating.toFixed(1));
                this.global.itemContainer.find('.ins-review-count').text(`(${ reviewCounts })`);
                this.global.itemContainer.find('.ins-second-image').attr('src', secondPictureURL);
                this.global.itemContainer.find('.ins-style-banner').attr('src', styleImageSrc);

                $price.text($price.text().replace(/\s/g, ''));
                $discount.text($discount.text().replace(/\s/g, ''));
            }
        }
    }
    /* OPT-119593 END */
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
        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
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

