var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

/* OPT-143237 START */
const config = {
    discountSymbol: '%',
    discountText: 'Off',
    closeButtonSrc: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/close-1701372648.png',
    addToCartText: 'Add To Cart',
    currencySymbol: '$'
};

const categoryList = [
    {
        name: 'Champagne',
        filter: 'Champagne',
        link: 'https://www.watsonswine.com/champagne-top-10'
    },
    {
        name: 'White Wine',
        filter: 'White-wine',
        link: 'https://www.watsonswine.com/white-wines-top10'
    },
    {
        name: 'Red Wine',
        filter: 'Red-wine',
        link: 'https://www.watsonswine.com/red-top10'
    },
    {
        name: 'Whiskies',
        filter: 'Whiskies',
        link: 'https://www.watsonswine.com/whiskies-top10'
    },
    {
        name: 'Sparkling',
        filter: 'Sparkling',
        link: 'https://www.watsonswine.com/sparkling-top10'
    },
];

const badgesConfig = [
    'https://image.useinsider.com/watsonswine/defaultImageLibrary/image%20%2815%29-1700740824.png',
    'https://image.useinsider.com/watsonswine/defaultImageLibrary/image%20%2816%29-1700740842.png',
    'https://image.useinsider.com/watsonswine/defaultImageLibrary/image%20%2817%29-1700740860.png'
];

let isFirstTimeInit = true;
let selectedCategory = 'Champagne';

const addBadgesToProducts = ($product, discount) => {
    const { badges, discountBadge, discountRate, discountText, rankingBadge } = templateConfig.classes;
    const { rankingBadge: rankingBadgeSelector, recommendationBody, badges: badgesSelector } = templateConfig.selectors;
    const { discountSymbol, discountText: discountTextConfig } = config;

    $product.find(badgesSelector).remove();

    $product.append(
        `<div class="${ badges }"> ${ discount ?
            `<div class="${ discountBadge }">
                <div class="${ discountRate }">${ discount }${ discountSymbol }</div>
                <div class="${ discountText }">${ discountTextConfig }</div>
            </div>` : '' }
        </div>`
    );

    Insider.dom(rankingBadgeSelector).remove();
    badgesConfig.forEach((badge, index) => {
        Insider.dom(`${ recommendationBody } li:eq(${ index }) ${ badgesSelector }`)
            .append(`<img class="${ rankingBadge }" src="${ badge }" >`);
    });
};

const addRatingsToProducts = ($product, ratings) => {
    const { productRatings, productRating, ratingName, ratingValue } = templateConfig.classes;
    let ratingHtml = `<div class="${ productRatings }">`;

    $product.find('.ins-product-ratings').remove();

    Insider.fns.keys(ratings).forEach((rating) => {
        ratingHtml +=
        `<div class="${ productRating }">
            <div class="${ ratingName }">${ rating }</div>
            <div class="${ ratingValue }">${ ratings[rating] }</div>
        </div>`;
    });

    ratingHtml += '</div>';

    $product.find('#ins-layout-block-wrapper-16401899775512').after(ratingHtml);
};

const addAddToCartButton = ($product) => {
    const { addToCartContainer, addToCartFirstTime } = templateConfig.classes;
    const { addToCartContainer: addToCartContainerSelector, priceWrapper,
        addToCartFirstTime: addToCartFirstTimeSelector, changeCartAmount: changeCartAmountSelector, cartAmountInput } =
        templateConfig.selectors;

    const addToCartButtonHtml =
    `<div class="${ addToCartContainer }">
        <div class="${ addToCartFirstTime }">
            <i class="icon icon-icon_font_plus"></i>
        </div>
    </div>`;

    $product.find(addToCartContainerSelector).remove();
    $product.find(priceWrapper).append(addToCartButtonHtml);

    const isProductExistsInCart = (Insider.storageAccessor.cartProductList().productList || [])
        .filter((product) => product.id === product['item_id']);

    const $addToCartFirstTime = $product.find(addToCartFirstTimeSelector);
    const $changeCartAmount = $product.find(changeCartAmountSelector);

    if (isProductExistsInCart.length) {
        $addToCartFirstTime.css('display', 'none', 'important');
        $changeCartAmount.css('display', 'flex', 'important');

        $product.find(cartAmountInput).val(isProductExistsInCart[0].quantity);
    } else {
        $changeCartAmount.css('display', 'none', 'important');
        $addToCartFirstTime.css('display', 'flex', 'important');
    }
}

const getCategoryInformation = (value) => categoryList.find((category) => category.filter === selectedCategory)[value];
/* OPT-143237 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-143237 START */
        badges: 'ins-badges',
        discountBadge: 'ins-custom-discount-badge',
        discountRate: 'ins-discount-rate',
        discountText: 'ins-discount-text',
        rankingBadge: 'ins-ranking-badge',
        productRatings: 'ins-product-ratings',
        productRating: 'ins-rating',
        ratingName: 'ins-rating-name',
        ratingValue: 'ins-rating-value',
        addToCartContainer: 'ins-add-to-cart-container',
        addToCartFirstTime: 'ins-add-first-time',
        changeCartAmount: 'ins-change-cart-amount',
        decreaseCartAmount: 'ins-cart-amount-decrease',
        cartAmountInput: 'ins-cart-amount-input',
        increaseCartAmount: 'ins-cart-amount-increase',
        viewAllButton: 'ins-view-all-button',
        categoryTabs: 'ins-category-tabs',
        categoryTab: 'ins-category-tab',
        activeTab: 'ins-active-tab',
        loadingDiv: 'ins-loading-div',
        addToCartOverlay: 'ins-add-to-cart-overlay',
        addToCartPopup: 'ins-add-to-cart-popup',
        closePopupButton: 'ins-close-popup-button',
        innerBox: 'ins-inner-box',
        productNameText: 'ins-product-name-text',
        addToCartBox: 'ins-add-to-cart-box',
        addToCartButton: 'ins-add-to-cart-button',
        categoryWrapper: 'ins-category-wrapper',
        popupActive: 'ins-add-to-cart-popup-active',
        partnerIcon: 'icon'
        /* OPT-143237 END */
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
        /* OPT-143237 START */
        wrapper: `.ins-preview-wrapper-${ camp.id }`,
        badges: '.ins-badges',
        imageContainer: '#ins-layout-block-wrapper-16401899775511',
        productPrice: '#ins-wrap-block-170136730976700undefined .ins-product-price',
        addToCartContainer: '.ins-add-to-cart-container',
        addToCartFirstTime: '.ins-add-first-time',
        changeCartAmount: '.ins-change-cart-amount',
        decreaseCartAmount: '.ins-cart-amount-decrease',
        cartAmountInput: '.ins-cart-amount-input',
        increaseCartAmount: '.ins-cart-amount-increase',
        priceWrapper: '#ins-wrap-block-170136730976700undefined',
        viewAllButton: '.ins-view-all-button',
        categoryTabs: '.ins-category-tabs',
        categoryTab: '.ins-category-tab',
        header: '.ins-mobile-web-smart-recommender-header',
        popup: '.pop-up',
        loadingDiv: '.ins-loading-div',
        closePopupButton: '.ins-close-popup-button',
        addToCartButton: '.ins-add-to-cart-button',
        addToCartOverlay: '.ins-add-to-cart-overlay',
        addToCartPopup: '.ins-add-to-cart-popup',
        rankingBadge: '.ins-ranking-badge'
        /* OPT-143237 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
    },
    /* OPT-143237 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const productAttributes = product.product_attributes || {};
                const ratings = Insider.fns.parse(productAttributes.product_rating || '') || {};
                const priceColor = productAttributes.price_color || '';
                const $product = this.global.itemContainer;

                const { productPrice } = templateConfig.selectors;

                const discount = product.discount['HKD'] && Math.floor(product.discount['HKD'] || 0);

                addBadgesToProducts($product, discount);
                addRatingsToProducts($product, ratings);
                addAddToCartButton($product);

                $product.find('.ins-product-price')
                    .prepend(`<span class="ins-currency-symbol">${ config.currencySymbol }</span>`);

                priceColor && $product.find(productPrice).css('color', priceColor, 'important');
            }
        },
        getEndpoint: {
            self() {
                selectedCategory = getCategoryInformation('filter');

                return `${ this.getEndpoint() }&filter=[category][~][${ selectedCategory }]`;
            }
        }
    }
    /* OPT-143237 END */
};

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
        settings.windowItemCount = window.innerWidth > window.innerHeight ? 4 : 2; /* OPT-143237 */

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

    /* OPT-143237 START */
    smartRecommenderSlider.setAddToCartEvents = () => {
        const { decreaseCartAmount, increaseCartAmount, addToCartFirstTime, cartAmountInput, popup, loadingDiv,
            viewAllButton, addToCartOverlay, closePopupButton, addToCartButton, categoryTabs } =
                templateConfig.selectors;

        const {closePopupButton: closePopupButtonClass, addToCartOverlay: addToCartOverlayClass, hideRecommenderClass }
            = templateConfig.classes;

            let firstX;

        Insider.eventManager.once(`touchend.close:popup:${ camp.id }`, `${ addToCartOverlay }, ${ closePopupButton }`,
            (event) => {
                const $target = Insider.dom(event.target);

                if($target.hasClass(closePopupButtonClass) || $target.hasClass(addToCartOverlayClass)) {
                    Insider.dom(addToCartOverlay).remove();
                }
                
            });
    
        Insider.eventManager.once(`touchend.add:to:cart:${ camp.id }`, `${ decreaseCartAmount }, ${ increaseCartAmount }`,
        (event) => {
            const $target = Insider.dom(event.currentTarget);
            const $addToCartInput = $target.siblings(cartAmountInput);
            const prevValue = Number($addToCartInput.text());
            const isIncreased = $target.hasClass('ins-cart-amount-increase');
            const newValue =  isIncreased ? prevValue + 1 : prevValue - 1;

            if (newValue < 1) {
                newValue = 1;
            }

            $addToCartInput.text(newValue);

            smartRecommenderSlider.sendJoinGoal();
        });

        Insider.eventManager.once(`touchend.add:to:cart:button:${ camp.id }`, addToCartButton, (event) => {
            const $target = Insider.dom(event.currentTarget);
            const $addToCartInput =  $target.closest(addToCartOverlay).find(cartAmountInput);
            const productId = $target.attr('data-product-id');
            const newValue = Number($addToCartInput.text().trim());

            Insider.dom(loadingDiv).css('display', 'block', 'important');

            Insider.dom(popup).removeClass(hideRecommenderClass);

            Insider.systemRules.call('spAddToCart')
                .addToBasket(productId, null, { product: { id: productId, quantity: newValue }});

            smartRecommenderSlider.sendJoinGoal();
        });

        Insider.eventManager.once(`cart:amount:update.cart:update:${ camp.id }`, () => {
            Insider.dom(addToCartOverlay).remove();

            Insider.dom(loadingDiv).css('display', 'none', 'important');
        });

        Insider.eventManager.once(`touchend.add:to:cart:first:${ camp.id }`, addToCartFirstTime, (event) => {
            const $addButton = Insider.dom(event.currentTarget);
            const productId = $addButton.parents('[data-product-id]').attr('data-product-id');
            const productName = $addButton.parents('[data-product-id]')
                .find('#ins-dynamic-text-1647932539333 .ins-dynamic-text').text().trim();

            smartRecommenderSlider.setAddToCartBoxPopup(productId, productName);
            smartRecommenderSlider.sendJoinGoal();
        });

        Insider.eventManager.once(`touchend.view:all:button:${ camp.id }`, viewAllButton, () => {
            smartRecommenderSlider.sendJoinGoal();
        });

        Insider.eventManager.once(`touchstart.category:slider:${ camp.id }`, categoryTabs, (event) => {
            firstX = event.touches[0].clientX;
            let currentTransform = smartRecommenderSlider.getTransform();
            
            Insider.eventManager.once(`touchmove.category:slider:${ camp.id }`, window, (event2) => {
                smartRecommenderSlider.setInstantTransform(currentTransform + event2.touches[0].clientX - firstX);
            });

            Insider.eventManager.once(`touchend.category:slider:${ camp.id }`, window, () => {
                Insider.eventManager.off(`touchmove.category:slider:${ camp.id }`, window);
                Insider.eventManager.off(`touchend.category:slider:${ camp.id }`, window);
            });
        });
    };

    smartRecommenderSlider.sendJoinGoal = () => {
        if (!(Insider.storage.localStorage.get(`sp-camp-${ camp.id }`) || {}).joined) {
            Insider.campaign.info.storeJoinLog(camp.id);
        }
    }

    smartRecommenderSlider.setAddToCartBoxPopup = (productId, productName) => {
        const { decreaseCartAmount, changeCartAmount, cartAmountInput, increaseCartAmount, addToCartOverlay,
            addToCartPopup, innerBox, productNameText, addToCartBox, addToCartButton, closePopupButton, popupActive,
            partnerIcon } = templateConfig.classes;

        const addToCartAmountHtml=
        `<div class="${ addToCartOverlay }">
            <div class="${ addToCartPopup }">
                <img class="${ closePopupButton }" src="${ config.closeButtonSrc }">
                <div class="${ innerBox }">
                    <div class="${ productNameText }">${ productName }</div>
                    <div class="${ changeCartAmount }">
                        <i class="${ decreaseCartAmount } ${ partnerIcon } expand icon-icon_font_minus"></i>
                        <div class="${ cartAmountInput }">1</div>
                        <i class="${ increaseCartAmount } ${ partnerIcon } icon-icon_font_plus"></i>
                    </div>
                </div>
                <div class="${ addToCartBox }">
                    <div class="${ addToCartButton }" data-product-id="${ productId }">${ config.addToCartText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(addToCartAmountHtml);

        setTimeout(() => {
            Insider.dom(templateConfig.selectors.addToCartPopup).addClass(popupActive);
        }, 50);
    }

    smartRecommenderSlider.getTransform = () => Number(Insider.dom(templateConfig.selectors.categoryTabs).css('transform').substring(
        Insider.dom(templateConfig.selectors.categoryTabs).css('transform').indexOf('(') + 1,
        Insider.dom(templateConfig.selectors.categoryTabs).css('transform').lastIndexOf(')')
    ).split(',')[4] || 0);

    smartRecommenderSlider.setInstantTransform = (amount) => {
        const { categoryTabs, wrapper } = templateConfig.selectors;

        const $categoryTabs = Insider.dom(categoryTabs);

        if ((-amount <= $categoryTabs.width() - Insider.dom(wrapper).width()) && amount <= 0) {
            $categoryTabs.css('transform', `translateX(${ amount }px)`);
        }
    };

    smartRecommenderSlider.setCategoryChanger = () => {
        const { categoryTab, categoryTabs, activeTab, categoryWrapper } = templateConfig.classes;
        const { categoryTabs: categoryTabsSelector, header } = templateConfig.selectors;

        let categoryTabHtml = `<div class="${ categoryWrapper }"><div class="${ categoryTabs }">`;

        categoryList.forEach((category) => {
            categoryTabHtml +=
            `<div data-category="${ category.filter }" class="${ categoryTab }">${ category.name }</div>`;
        });

        categoryTabHtml += '</div></div>';

        !Insider.dom(categoryTabsSelector).exists() && Insider.dom('.ins-mobile-web-smart-recommender-body-wrapper')
            .prepend(categoryTabHtml);
        
        Insider.dom(`[data-category="${ selectedCategory }"]`).addClass(activeTab);
    }

    smartRecommenderSlider.addViewAllButton = () => {
        const buttonHtml =
        `<a href="${ getCategoryInformation('link') }" class="${ templateConfig.classes.viewAllButton }">View All</a>`;

        !Insider.dom(templateConfig.classes.viewAllButton).exists() &&
            Insider.dom(`${ mainWrapper } .ins-mobile-web-smart-recommender-box-item:last`).html(buttonHtml);
    }

    smartRecommenderSlider.setCategoryConfig = () => {
        const { activeTab } = templateConfig.classes;
        const { categoryTab } = templateConfig.selectors;

        let startCoordinates = '';

        Insider.eventManager.once(`touchstart.slide:item:${ camp.id }`, categoryTab, (event) => {
            startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
        });

        Insider.eventManager.once(`touchend.slide:item:${ camp.id }`, categoryTab, (event) => {
            const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

            if (startCoordinates === endCoordinates) {
                const $target = Insider.dom(event.currentTarget);

                if ($target.hasClass(activeTab)) {
                    return false;
                }

                selectedCategory = $target.attr('data-category');

                Insider.dom(categoryTab).removeClass(activeTab);

                $target.addClass(activeTab);

                Insider.eventManager.dispatch(`framelessInited${ camp.id }`);
            }
        });
    };

    smartRecommenderSlider.addAddingToCartAnimation = () => {
        const { loadingDiv } = templateConfig.classes;
        const animationHtml =
        `<div class="${ loadingDiv }">
            <img src="https://image.useinsider.com/watsonswine/defaultImageLibrary/wine-page-loading-1701271666.gif" style="margin-top: -36px;">
        </div>`;

        Insider.dom(templateConfig.selectors.loadingDiv).remove();
        Insider.dom(mainWrapper).append(animationHtml);
    }
    /* OPT-143237 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        isFirstTimeInit && smartRecommenderSlider.bindMobileEvents(); /* OPT-143237 */
        smartRecommenderSlider.checkRtlStatus();

        /* OPT-143237 START */
        smartRecommenderSlider.setAddToCartEvents();
        smartRecommenderSlider.setCategoryChanger();
        smartRecommenderSlider.addViewAllButton();
        smartRecommenderSlider.setCategoryConfig();
        smartRecommenderSlider.addAddingToCartAnimation();

        isFirstTimeInit = false;
        /* OPT-143237 END */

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