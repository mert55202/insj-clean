var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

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
    /* OPT-133698 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (item) {
                const productAttributes = item.product_attributes || {};
                const reviewCount = productAttributes.review_count || 0;
                const reviewRating = productAttributes.review_rate || 0;
                const discountRate = (item.discount || {})[Insider.systemRules.call('getCurrency')] || 0;
                const $rating = this.global.itemContainer.find('.ins-product-rating');
                const $cart = this.global.itemContainer.find('.ins-layout-wrapper.ins-sortable-container');
                const $price = this.global.itemContainer.find('.ins-product-price');
                const $starWrapper = this.global.itemContainer.find('#ins-wrap-block-16927177517070'); /* QH-136615 */
                const splittedPrice = $price.text().split(' ');
                const flagAttributes = {
                    reco_tag_1: 'TV상품',
                    reco_tag_2: '청구할인',
                    reco_tag_3: '무료배송',
                    reco_tag_4: '무이자',
                };

                const priceHtml = `${Math.floor(discountRate) !== 0
                    ? `<div class="ins-discount-percent">${Math.floor(discountRate)}%</div>`
                    : ''}
                <strong>${splittedPrice[0]}</strong> 
                ${splittedPrice[1]}`;
                
                $price.html(priceHtml);
                
                /* OPT-137319 START */
                let reviewHtml = '';

                if (Number(reviewCount) > 0) {
                    reviewHtml =
                    `<div class="ins-review-container">
                        <div class="ins-review-icon"></div>
                        <span class="ins-review-rating">${ reviewRating }</span>
                        <span class="ins-review-count">(${ reviewCount })</span>
                    </div>`;

                    this.global.itemContainer.find('#wrap-rating-16927177517070').removeClass('ins-display-none');
                } else {
                    this.global.itemContainer.find('#wrap-rating-16927177517070').addClass('ins-display-none');
                }
                /* OPT-137319 END */

                $rating.html(reviewHtml);
                
                
                /* QH-136615 END */
                
                const flagWrapper = '<div class="ins-flag-wrapper"></div>';

                const flagHtml =
                    `<div class="ins-flag-container">
                    ${createFlagList(flagAttributes, productAttributes)}
                </div>`;

                this.global.itemContainer.find('.ins-flag-wrapper').remove();
                $cart.append(flagWrapper);
                this.global.itemContainer.find('.ins-flag-wrapper').html(flagHtml);
            }
        }
    }
};

const createFlagList = (flagAttributes, productAttributes) => {
    let flagList = '';
    const flagKeys = Object.keys(flagAttributes);
    let keyCount = 0;
    
    //OPAM
    flagKeys.forEach((key) => {
        if (keyCount < 2 && !!productAttributes[key]) {
            if (flagAttributes[key] == '무료배송') {
                flagList += `<div class="ins-flag-2 ins-flag-content">${flagAttributes[key]}</div>`;
            }
            else if (flagAttributes[key] == 'TV상품') {
                flagList += `<div class="ins-flag-0 ins-flag-content">${flagAttributes[key]}</div>`;
            }
            else {
                flagList += `<div class="ins-flag-1 ins-flag-content">${flagAttributes[key]}</div>`;
            }
            keyCount++;
        }
    });

    return flagList;
};
/* OPT-133698 END */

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
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width() - 36; /* OPT-133698 */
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

    /* OPT-133698 START */
    smartRecommenderSlider.slideTo = function () {
        Insider.dom(elements.ul).attr('data-current', 0);
        Insider.dom(elements.ul).css('transform', 'translateX(0px)');
    };
    /* OPT-133698 END */

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    /* OPT-133698 START */
    Insider.eventManager.once(`resize.ins:resize:${camp.id}`, window, Insider.fns.debounce(() => {
        smartRecommenderSlider.construct();
    }, 200));
    /* OPT-133698 END */

    /* OPT-135918 START
    Insider.eventManager.once(`click.on:redirect${ camp.id }`, '.ins-wrap-layout-quadruple.ins-layout-wrapper',
        (event) => {
            
            const productLink = (Insider.dom(event._originalTarget).find('.ins-product-box') || '').attr('href') || '';
            
            const app = window.app;
            
            if (productLink) {
                if (app == 'APP'){
                    //event.preventDefault();
                    //document.querySelector(".ins-product-box").removeAttribute('href');
                    appSchemExe.moveDepth('sub1', productLink);
                }
                else{
                    window.location.href = productLink;
                }
            }
        });
    OPT-135918 END */
    
    

    // OPAM
    /*Insider.eventManager.once(`click.on:redirect${camp.id}`, '.ins-wrap-layout-quadruple.ins-layout-wrapper',
        (event) => {

            const productLink = (Insider.dom(event._originalTarget).find('.ins-product-box') || '').attr('href') || '';
            const app = window.app;

            if (app === 'APP') {
                event.preventDefault();
                appSchemExe.moveDepth('sub1', productLink);    
            }
            else{
            if (productLink) {
                    if (app === 'APP') {
                        // Insider.dom(event._originalTarget).find('[id^=ins-product-image-].ins-product-box.ins-element-link').attr("href", "javascript:void(0);");
                        appSchemExe.moveDepth('sub1', productLink);
                    } else {
                        window.location.href = productLink;
                    }
                }
            }
        });*/
    
    // Last Try 
    $('.ins-product-content').click(function (event) {
        var link = $(this).find('.ins-element-link').attr('href');
        
        $(this).find('.ins-element-link').attr('href','javascript:void(0);');

        $(this).off('click').on('click',function (ev2) {
            if (window.app === 'APP') {
                appSchemExe.moveDepth('sub1', link);
            } else {
                window.location.href = link;
            }
        });

        if (window.app === 'APP') {
            appSchemExe.moveDepth('sub1', link);
        } else {
            window.location.href = link;
        }

    });

    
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

Insider.dom(`.ins-preview-wrapper-${camp.id} .ins-slider-arrow-element`).remove(); /* OPT-133698 */



















