let smartRecommender;
const mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

/* OPT-143237 START */
const config = {
    discountSymbol: '%',
    discountText: 'Off',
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

    $product.find(templateConfig.selectors.imageContainer).append(ratingHtml);
};

const addAddToCartButton = ($product) => {
    const { addToCartContainer, addToCartFirstTime, changeCartAmount, decreaseCartAmount, cartAmountInput,
        increaseCartAmount, partnerIcon } = templateConfig.classes;
    const { addToCartContainer: addToCartContainerSelector, priceWrapper,
        addToCartFirstTime: addToCartFirstTimeSelector, changeCartAmount: changeCartAmountSelector } =
        templateConfig.selectors;

    const addToCartHtml =
    `<div class="${ addToCartContainer }">
        <div class="${ addToCartFirstTime }">
            <i class="${ partnerIcon } icon-icon_font_plus"></i>
        </div>
        <div class="${ changeCartAmount }">
            <i class="${ decreaseCartAmount } ${ partnerIcon } expand icon-icon_font_minus"></i>
            <input class="${ cartAmountInput }" type="number">
            <i class="${ increaseCartAmount } ${ partnerIcon } icon-icon_font_plus"></i>
        </div>
    </div>`;

    $product.find(addToCartContainerSelector).remove();
    $product.find(priceWrapper).append(addToCartHtml);

    const isProductExistsInCart = (Insider.storageAccessor.cartProductList().productList || [])
        .filter((product) => product.id === product['item_id']);

    const $addToCartFirstTime = $product.find(addToCartFirstTimeSelector);
    const $changeCartAmount = $product.find(changeCartAmountSelector);

    if (isProductExistsInCart.length) {
        $addToCartFirstTime.css('display', 'none', 'important');
        $changeCartAmount.css('display', 'flex', 'important');

        $product.find('.ins-cart-amount-input').val(isProductExistsInCart[0].quantity);
    } else {
        $changeCartAmount.css('display', 'none', 'important');
        $addToCartFirstTime.css('display', 'flex', 'important');
    }
};

const getCategoryInformation = (value) => categoryList.find((category) => category.filter === selectedCategory)[value];
/* OPT-143237 END */

const templateConfig = {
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
        partnerIcon: 'icon'
        /* OPT-143237 END */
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
        /* OPT-143237 START */
        badges: '.ins-badges',
        imageContainer: '#ins-layout-block-wrapper-16401899775511',
        productPrice: '#price-17007368009790 .ins-product-price',
        addToCartContainer: '.ins-add-to-cart-container',
        addToCartFirstTime: '.ins-add-first-time',
        changeCartAmount: '.ins-change-cart-amount',
        decreaseCartAmount: '.ins-cart-amount-decrease',
        cartAmountInput: '.ins-cart-amount-input',
        increaseCartAmount: '.ins-cart-amount-increase',
        priceWrapper: '#ins-wrap-block-1700736800979000',
        viewAllButton: '.ins-view-all-button',
        categoryTabs: '.ins-category-tabs',
        categoryTab: '.ins-category-tab',
        header: '.ins-web-smart-recommender-header',
        popup: '.pop-up',
        loadingDiv: '.ins-loading-div',
        rankingBadge: '.ins-ranking-badge'
        /* OPT-143237 END */
    },
    settings: {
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

    /* OPT-143237 START */
    smartRecommenderSlider.setAddToCartEvents = () => {
        const { decreaseCartAmount, increaseCartAmount, addToCartFirstTime, cartAmountInput, popup, loadingDiv, viewAllButton } = templateConfig.selectors;
        let interval;
    
        Insider.eventManager.once(`click.add:to:cart:${ camp.id }`, `${ decreaseCartAmount }, ${ increaseCartAmount }`,
        (event) => {
            const $addToCartInput = Insider.dom(event.currentTarget).siblings(cartAmountInput);
            const prevValue = Number($addToCartInput.val());
            const isIncreased = Insider.dom(event.currentTarget).hasClass('ins-cart-amount-increase');
            const productId = $addToCartInput.parents('[data-product-id]').attr('data-product-id');
            const isProductExistsInCart = (Insider.storageAccessor.cartProductList().productList || [])
                .filter((prod) => prod.id === productId).length;
            const newValue =  isIncreased ? prevValue + 1 : prevValue - 1;
    
            $addToCartInput.val(newValue);
    
            clearInterval(interval);
    
            interval = setInterval(() => {
                Insider.dom(loadingDiv).css('display', 'block', 'important');

                Insider.dom(popup).removeClass(templateConfig.classes.hideRecommenderClass);
    
                if (!isProductExistsInCart) {
                    Insider.systemRules.call('spAddToCart').addToBasket(productId, null, { product: { id: productId }});
    
                    setTimeout(() => {
                        
                        smartRecommenderSlider.updateTheCart(productId, newValue);
                    }, 500);
                } else {
                    smartRecommenderSlider.updateTheCart(productId, newValue);
                }
    
                clearInterval(interval);
            }, 2000);

            smartRecommenderSlider.sendJoinGoal();
        });

        Insider.eventManager.once(`cart:amount:update.cart:update:${ camp.id }`, () => {
            smartRecommenderSlider.checkCartProducts();

            Insider.dom(loadingDiv).css('display', 'none', 'important');
        });

        Insider.eventManager.once(`click.add:to:cart:first:${ camp.id }`, addToCartFirstTime, (event) => {
            const $addButton = Insider.dom(event.currentTarget);
            const productId = $addButton.parents('[data-product-id]').attr('data-product-id');

            Insider.dom(loadingDiv).css('display', 'block', 'important');

            Insider.systemRules.call('spAddToCart').addToBasket(productId, null, { product: { id: productId }});

            Insider.dom(event.currentTarget).siblings(cartAmountInput);

            smartRecommenderSlider.sendJoinGoal();
        });

        Insider.eventManager.once(`click.view:all:button:${ camp.id }`, viewAllButton, () => {
            smartRecommenderSlider.sendJoinGoal();
        });
    };

    smartRecommenderSlider.sendJoinGoal = () => {
        if (!(Insider.storage.localStorage.get(`sp-camp-${ camp.id }`) || {}).joined) {
            Insider.campaign.info.storeJoinLog(camp.id);
        }
    }

    smartRecommenderSlider.setCategoryChanger = () => {
        const { categoryTab, categoryTabs, activeTab } = templateConfig.classes;
        const selectors = templateConfig.selectors;

        let categoryTabHtml = `<div class="${ categoryTabs }">`;

        categoryList.forEach((category) => {
            categoryTabHtml +=
            `<div data-category="${ category.filter }" class="${ categoryTab }">${ category.name }</div>`;
        });

        categoryTabHtml += '</div>';
        
        Insider.dom(selectors.categoryTab).remove();
        Insider.dom(selectors.header).after(categoryTabHtml);

        Insider.dom(`[data-category="${ selectedCategory }"]`).addClass(activeTab);

    }

    smartRecommenderSlider.addViewAllButton = () => {
        const buttonHtml =
        `<a href="${ getCategoryInformation('link') }" class="${ templateConfig.classes.viewAllButton }">View All</a>`;

        Insider.dom(templateConfig.selectors.viewAllButton).remove();

        Insider.dom(`${ mainWrapper } .ins-web-smart-recommender-body-wrapper`).append(buttonHtml);
    }

    smartRecommenderSlider.setCategoryConfig = () => {
        const { activeTab } = templateConfig.classes;
        const { categoryTab } = templateConfig.selectors;

        Insider.eventManager.once(`click.select:category:${ camp.id }`, categoryTab, (event) => {
            const $target = Insider.dom(event.currentTarget);

            if ($target.hasClass(activeTab)) {
                return false;
            }

            selectedCategory = $target.attr('data-category');

            Insider.dom(categoryTab).removeClass(activeTab);

            $target.addClass(activeTab);

            Insider.eventManager.dispatch(`framelessInited${ camp.id }`);
        });
    };

    smartRecommenderSlider.updateTheCart = (productId, quantity) => {
        Insider.request.post({
            url: '/revampedCart/revampedCart/update',
            headers: {
                'Accept': 'text/html, */*; q=0.01',
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'x-requested-with': 'XMLHttpRequest'
            },
            data: {
                productCodePost: productId,
                entryNumber: 0,
                qty: quantity,
                storeNumber: '',
                removeFromMiniCart: true,
                CSRFToken: Insider.dom('[name="CSRFToken"]:first').val() || ''
            },
            success(addResponse) {
                if (Insider.systemRules.call('isOnCartPage')) {
                    window.location.reload();
                } else {
                    const data = addResponse.response;
    
                    window.$('#myBasket').empty().html(window.$('<div>').html(data).find('#myBasket').html());
                    window.$('#my-cart-icon').empty().html(window.$('<a>').html(data).find('#my-cart-icon').html());
                    window.$('.myBasket.fr').trigger('mouseenter');
    
                    setTimeout(() => {
                        window.$('.myBasket.fr').trigger('mouseleave');
                    }, 3e3);
    
                    if (Insider.fns.hasParameter('/checkout/single/summary')) {
                        setTimeout(() => {
                            window.location.reload();
                        }, 1500);
                    }
                }
            }
        });
    };

    smartRecommenderSlider.checkCartProducts = () => {
        const { addToCartFirstTime, changeCartAmount, cartAmountInput, popup } = templateConfig.selectors;

        const cartProducts = Insider.utils.cart.getCartProductStorage();

        cartProducts.forEach((product) => {
            const $product = Insider.dom(`${ mainWrapper } [data-product-id="${ product.id }"]`);

            const $addToCartFirstTime = $product.find(addToCartFirstTime);
            const $changeCartAmount = $product.find(changeCartAmount);

            if ($product.exists()) {
                $addToCartFirstTime.css('display', 'none', 'important');
                $changeCartAmount.css('display', 'flex', 'important');

                $product.find(cartAmountInput).val(product.quantity);
            } else {
                $addToCartFirstTime.css('display', 'block', 'important');
                $changeCartAmount.css('display', 'none', 'important');
            }
        })
    }

    smartRecommenderSlider.addAddingToCartAnimation = () => {
        const { loadingDiv } = templateConfig.classes;
        const animationHtml =
        `<div class="${ loadingDiv }">
            <img src="https://image.useinsider.com/watsonswine/defaultImageLibrary/wine-page-loading-1701271666.gif" style="margin-top: -36px;">
        </div>`;

        Insider.dom(`${ mainWrapper } .ins-web-smart-recommender-body-wrapper`).append(animationHtml);
    }
    /* OPT-143237 END */


    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();

        /* OPT-143237 START */
        smartRecommenderSlider.setAddToCartEvents();
        smartRecommenderSlider.setCategoryChanger();
        smartRecommenderSlider.addViewAllButton();
        smartRecommenderSlider.setCategoryConfig();
        smartRecommenderSlider.checkCartProducts();
        smartRecommenderSlider.addAddingToCartAnimation();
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