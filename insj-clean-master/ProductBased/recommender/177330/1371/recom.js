var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

/* OPT-170714 START */
const currencyUnit = {
    TRY: 'TL'
}[Insider.systemRules.call('getCurrency')];
/* OPT-170714 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-170714 START */
        newPriceWrapper: 'ins-new-price-wrapper',
        integerPrice: 'ins-integer-price',
        decimalWrapper: 'ins-decimal-wrapper',
        decimalPrice: 'ins-decimal-price',
        priceCurrency: 'ins-price-currency',
        promotionArea: 'ins-promotion-area',
        priceWithNoRossmanCard: 'ins-custom-price-with-no-rossman-card',
        /* OPT-170714 END */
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
        loaderSelector: `${ mainWrapper } .ins-custom-loader`, /* OPT-138774 */
        specialPriceContainer: '.ins-special-price', /* OPT- 139836 */
        productPrice: '.ins-product-price', /* OPT-170714 */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
    },

    /* OPT-133423 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                /* OPT-170714 START */
                const $itemContainer = this.global.itemContainer;
                const { ross_60_price_v2 } = product.product_attributes;
                const { productPrice } = templateConfig.selectors;
                const { newPriceWrapper, integerPrice: integerPriceClass, decimalWrapper, priceWithNoRossmanCard,
                    decimalPrice: decimalPriceClass, priceCurrency, promotionArea } = templateConfig.classes;
                const $priceWrapper = $itemContainer.find(productPrice);
                /* OPT-170714 END */

                this.global.itemContainer.find('.ins-special-price-count').text((product.price['TRY']).toFixed(2));

                const wishlistURL = 'https://image.useinsider.com/rossmann/defaultImageLibrary/wishlist-1695052467.png';

                /* OPT-135901 START */
                let almanBadgeUrl = '';
                let rossmannBadgeUrl = '';
                const productMainId = ((product || {}).product_attributes || {}).product_main_id || '';

                if (product.product_attributes.rossmann_marka_badge) {
                     almanBadgeUrl = 'https://www.rossmann.com.tr/media/wysiwyg/alman-kalitesi_2.png';
                     rossmannBadgeUrl = 'https://www.rossmann.com.tr/media/wysiwyg/rossmann-marka_2.png';
                }

                this.global.itemContainer.find('.ins-custom-badge-alman').attr('src', almanBadgeUrl);
                this.global.itemContainer.find('.ins-custom-badge-rossmann').attr('src', rossmannBadgeUrl);
                this.global.itemContainer.find('.ins-custom-wishlist-image').attr('src', wishlistURL);
                this.global.itemContainer.find('.ins-custom-wishlist-button').attr('data-main-id', productMainId);
                this.global.itemContainer.find('.ins-custom-wishlist-button img').attr('data-main-id', productMainId);
                /* OPT-135901 END */
                
                /* OPT-139836 START */
                const { specialPriceContainer } = templateConfig.selectors;
                const discount = product.discount[Insider.systemRules.call('getCurrency')];

                this.global.itemContainer.find(specialPriceContainer).css('display', 'block');

                if (discount === 0) {
                    this.global.itemContainer.find(specialPriceContainer).css('display', 'none');
                }
                /* OPT-139836 END */

                /* OPT-141325 START */
                const price = (product.original_price['TRY'] || 0.0).toFixed(2);
                const integerPrice = price.split('.')[0];
                const decimalPrice = price.split('.')[1];
                const campaignPrice = (product.price['TRY'] || 0.0).toFixed(2);
                const campaignIntegerPrice = campaignPrice.split('.')[0];
                const campaignDecimalPrice = campaignPrice.split('.')[1];

                /* OPT-170714 START */
                if (ross_60_price_v2) {
                    const newCampaignPrice = parseFloat((ross_60_price_v2.split(' ')[0]).replace(',', '.')).toFixed(2)
                        .split('.');
                    const newCampaignIntegerPrice = newCampaignPrice[0];
                    const newCampaignDecimalPrice = newCampaignPrice[1] ?? '00';

                    const newPriceStructure =
                        `<div class="${ newPriceWrapper }">
                            <div class="${ integerPriceClass }">${ integerPrice },</div>
                            <div class="${ decimalWrapper }">
                                <div class="${ decimalPriceClass }">${ decimalPrice }</div>
                                <div class="${ priceCurrency }">${ currencyUnit }</div>
                            </div>
                        </div>
                        <div class="${ promotionArea }">
                            <div class="${ newPriceWrapper }">
                                <div class="${ integerPriceClass }">${ newCampaignIntegerPrice },</div>
                                <div class="${ decimalWrapper }">
                                    <div class="${ decimalPriceClass }">${ newCampaignDecimalPrice }</div>
                                    <div class="${ priceCurrency }">${ currencyUnit }</div>
                                </div>
                            </div>
                        </div>`;

                    $priceWrapper.addClass(priceWithNoRossmanCard);
                    $priceWrapper.html(newPriceStructure);
                    /* OPT-170714 END */
                } else if (price !== campaignPrice) {
                    const newPriceStructure = 
                    `<div class="ins-new-price-wrapper">
                        <div class="ins-integer-price">${ integerPrice },</div>
                        <div class="ins-decimal-wrapper">
                            <div class="ins-decimal-price">${ decimalPrice }</div>
                            <div class="ins-price-currency">TL</div>
                        </div>
                        <!-- <img class="ins-price-image" src="https://www.rossmann.com.tr/rossmann-card.svg">  OPT-177330 -->
                    </div>
                    <div class="ins-promotion-area">
                        <!-- <div class="ins-promotion-text">Rossman Card ile</div> OPT-177330 -->
                        <div class="ins-new-price-wrapper">
                            <div class="ins-integer-price">${ campaignIntegerPrice },</div>
                            <div class="ins-decimal-wrapper">
                                <div class="ins-decimal-price">${ campaignDecimalPrice }</div>
                                <div class="ins-price-currency">TL</div>
                            </div>
                        </div>
                    </div>`;

                    /* OPT-170714 START */
                    $priceWrapper.removeClass(priceWithNoRossmanCard);
                    $priceWrapper.html(newPriceStructure);
                    /* OPT-170714 END */
                }
                /* OPT-141325 END */
            }
        }
    }
    /* OPT-133423 END */
};

if (Insider.systemRules.call('isUserLoggedIn')) {
    Insider.utils.getDataFromDataLayer('bt') !== 'emp' &&
        ((Insider.utils.getDataFromDataLayer('user') || {}).custom || {}).participationLevel !== 'Employee';
}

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

        Insider.dom(elements.productImageBox).height(eachItemWidth*1.25); /* OPT-142315 */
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

/* OPT-135901 START */
Insider.eventManager.once(`click.add:wishlist:${ camp.id }`, '.ins-custom-wishlist-button', (event) => {
    const payload = {
        product: {
            product_attributes: {
                product_main_id: Insider.dom(event.target).attr('data-main-id')
            }
        }
    };

    Insider.systemRules.call('wishListActions').add(payload);
});
/* OPT-135901 END */

/* OPT-138774 START */
Insider.eventManager.once(`click.add:to:cart:${ camp.id }`, `${ mainWrapper } .ins-add-to-cart-button`, (event) => {
    Insider.__external.addToCartClicked138774 = true;

    Insider.dom(event.target).closest(templateConfig.selectors.productWrapper)
        .find(templateConfig.selectors.loaderSelector).css('display', 'block', 'important');
});

Insider.eventManager.once(`cart:amount:update.cart:listener:${ camp.id }`, () => {
    if (Insider.__external.addToCartClicked138774) {
        Insider.__external.addToCartClicked138774 = false;

        Insider.dom('.showcart').click();
        Insider.dom(templateConfig.selectors.loaderSelector).css('display', 'none', 'important');
    }
});
/* OPT-138774 END */





