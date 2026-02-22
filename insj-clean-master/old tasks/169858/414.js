// Helpers - start
function formatPrice(options) {
    /**
     * @param {string} activeCurrency
     * @returns {object}
     */
    function getCurrencyRule (activeCurrency) {
        return (
            typeof camp.currencyFormatRules === 'string'
                ? Insider.fns.parse(camp.currencyFormatRules)
                : camp.currencyFormatRules
        )[activeCurrency];
    }

    var currency = options.currency || Insider.systemRules.call('getCurrency');
    var currencyRule = getCurrencyRule(currency) || {};
    var currencySymbol = options.currencySymbol || currencyRule.symbol;

    if (typeof currencyRule.decimalCount === 'string') {
        currencyRule.decimalCount = parseInt(currencyRule.decimalCount);
    }

    /**
     * @param {number} currentPrice
     * @param {number} floatingPrice
     * @returns {string}
     */
    function addDigitToSinglePrice(currentPrice, floatingPrice) {
        var decimalPrice = currentPrice.toString();

        if (decimalPrice.length === 1 && !floatingPrice && currencyRule.decimalCount === 2) {
            decimalPrice += currencyRule.decimalSeparator + '00';
        }

        return decimalPrice;
    }

    if (!currencyRule) {
        return addDigitToSinglePrice(options.price, 0) + ' ' + currency;
    }

    currencyRule.alignment = currencyRule.alignment.toString();
    var price = options.price.toString();
    var splittedPrice = price.toString().split('.');
    var floatingPrice = splittedPrice[1] || '';
    var basePrice = splittedPrice[0] || '';
    var formattedPrice = [];
    var percentile = 0;

    for (var i = (basePrice.length - 1); i >= 0; i--) {
        if (percentile > 0 && percentile % 3 === 0) {
            formattedPrice.push(currencyRule.thousandSeparator);
            percentile = 0;
        }
        formattedPrice.push(basePrice[i]);
        percentile++;
    }
    basePrice = formattedPrice.reverse().join('');

    if ((currencyRule.decimalCount === -1 && !floatingPrice) || !currencyRule.decimalCount) {
        return currencyRule.alignment === '1'
            ? addDigitToSinglePrice(basePrice, 0) + ' ' + currencySymbol
            : currencySymbol + ' ' + addDigitToSinglePrice(basePrice, 0);
    }

    floatingPrice = Number(basePrice.split(currencyRule.thousandSeparator).join('') + '.' + floatingPrice)
        .toFixed(currencyRule.decimalCount !== -1 ? currencyRule.decimalCount : 2)
        .split('.')[1] || '';

    if (currencyRule.alignment === '1') {
        return addDigitToSinglePrice(basePrice, floatingPrice) + currencyRule.decimalSeparator +
            floatingPrice + ' ' + currencySymbol;
    }

    return currencySymbol + ' ' + addDigitToSinglePrice(basePrice, floatingPrice) +
        currencyRule.decimalSeparator + floatingPrice;
}
function setAfterClickText(element) {
    var afterClickText = Insider.dom(element).parents('.ins-preview-wrapper')
        .find('[data-after-click-text]').attr('data-after-click-text') || '';

    Insider.dom('.ins-element-editable', element).find('div, span').text(afterClickText);
}
function setAfterClickColor(element) {
    var targetElement = Insider.dom(element).closest('[data-after-click-color]');

    if (!targetElement.exists()) {
        targetElement = Insider.dom(element).find('[data-after-click-color]');
    }

    targetElement.css('background-color', targetElement.attr('data-after-click-color'));
}
// Helpers - end
var currency = Insider.systemRules.call('getCurrency', '');
var currencyRule = camp.currencyFormatRules[currency] || {};
var leftToRightEmbeddingUnicode = '\u202A';
var embeddingDelimiterUnicode = '\u202C';
var embeddedCurrencySymbol = leftToRightEmbeddingUnicode + currencyRule.symbol + embeddingDelimiterUnicode;
var elementConfig = {
    productDiscount: '.ins-product-discount',
    editableAfterClickText: '.ins-editable-after-click-text',
    mainWrapper: '.ins-preview-wrapper-' + camp.id + ' .ins-versus-main-wrapper',
    miniViewContainer: '.ins-mini-view-container',
    miniViewSliderContainer: '.ins-mini-view-products-inner ul',
    miniViewSliderItem: '.ins-mini-view-products-inner li',
    miniViewPrevArrow: '.ins-mini-view-top-arrow',
    miniViewNextArrow: '.ins-mini-view-bottom-arrow',
    detailedViewContainer: '.ins-detailed-view-container',
    detailedViewSliderContainer: '.ins-versus-detailed-view-slider-container ul',
    detailedViewSliderItem: '.ins-versus-detailed-view-slider-container ul li',
    detailedProductInnerWrapper: '.detailed-product-inner-wrapper',
    detailedProduct: '.detailed-product',
    detailedViewPrevArrow: '.detailed-view-slider-left-arrow',
    detailedViewNextArrow: '.detailed-view-slider-right-arrow',
    sliderActiveClass: 'ins-versus-active-slide',
    extendButton: '.ins-versus-extend-button',
    passiveArrowClass: 'ins-versus-passive-arrow',
    minimizeButtonWrapper: '.ins-versus-minimize-button-wrapper',
    productCloseButton: '.ins-versus-product-close-button',
    versusCloseButton: '.ins-versus-close-button-session',
    addToCartWrapper: '.ins-versus-add-to-cart',
    previewWrapper: '.ins-preview-wrapper-' + camp.id,
    positionRight: 'ins-pos-middle-right',
    /* OPT-169321 START */
    emptyHolder: 'ins-empty-holder',
    elementLink: '.ins-versus-product-details>a.ins-element-link',
    /* OPT-169321 END */
};

var rightToLeftLangList = [
    'ar_AE',
    'ar_AR',
    'ar_EG',
    'ar_ME',
    'ar_SA',
    'fa_FA',
    'ur_UR'
];

var dummyImagePathPrefix = '//image.useinsider.com/default/action-builder/';

var getMiniViewSliderElement = function () {
    return {
        slideItem: elementConfig.miniViewSliderItem,
        sliderList: elementConfig.miniViewSliderContainer,
        activeSlide: '.ins-versus-active-slide',
        activeSlideClass: elementConfig.sliderActiveClass,
        allSliderArrows: '.ins-mini-view-arrow',
        prevSliderArrows: elementConfig.miniViewPrevArrow,
        nextSliderArrows: elementConfig.miniViewNextArrow
    }
};

var getDetailedViewSliderElements = function () {
    return {
        sliderList: elementConfig.detailedViewSliderContainer,
        slideItem: elementConfig.detailedViewSliderItem,
        activeSlide: '.ins-versus-active-slide',
        activeSlideClass: elementConfig.sliderActiveClass,
        allSliderArrows: '.detailed-view-arrows',
        prevSliderArrows: elementConfig.detailedViewPrevArrow,
        nextSliderArrows: elementConfig.detailedViewNextArrow
    };
};

var generateDummyProducts = function () {
    var dummyProductsList = [];

    for (var i = 0; i < #{{Product Limit}}; i++) {
        dummyProductsList.push({
            id: Insider.dateHelper.getTime(),
            name: 'Green Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-green-tshirt.png',
            url: 'javascript:void(0)',
            price: '15.00',
            originalPrice: '20.00'
        });
    }

    return dummyProductsList;
};

var sliderElements = getMiniViewSliderElement();

var dummyProducts = generateDummyProducts();

var products = [];

var versusSlider = {
    moveSliderCount: 3,
    activeSliderGroup: 'mini',
    setSliderSettings: function (slideType) {
        this.setActiveSliderElements(slideType);
        this.activeSliderGroup = slideType;
    },
    /**
     * set all slider elements here to manage all slider groups
     * @param sliderType
     */
    setActiveSliderElements: function (sliderType) {
        sliderElements = sliderType === 'mini' ? getMiniViewSliderElement() : getDetailedViewSliderElements();
    },
    getSlideLength: function () {
        return Insider.dom(elementConfig.detailedViewSliderItem).length;
    },
    /**
     * move slider according to slider type
     * horizontal | vertical
     * @param index
     */

    isRightToLeftLanguage : function () {
        return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) < 0 ? -1 : 1;
    },

    moveSlider: function (index) {
        var sizePerSlideItem = Insider.dom(sliderElements.slideItem + ':first').outerHeight();
        var htmlDirection = this.isRightToLeftLanguage();
        var animateCss = 'translateY(' + (sizePerSlideItem * index * -1) + 'px' + ')';

        if (this.activeSliderGroup === 'detailed') {
            sizePerSlideItem = Insider.dom(sliderElements.slideItem + ':first').outerWidth();
            animateCss = 'translateX(' + (sizePerSlideItem * index * htmlDirection) + 'px' + ')';
        }

        Insider.dom(sliderElements.sliderList).css({
            'transform': animateCss,
            '-webkit-transform': animateCss,
            '-moz-transform': animateCss,
            '-ms-transform': animateCss,
            '-o-transform': animateCss
        });
    },
    goToSlide: function (index) {
        if (index >= this.getSlideLength() || index < 0) {
            return false;
        }

        this.moveSlider(index);
        this.setActiveSlideClasses(index);
    },
    getCurrentSlideIndex: function () {
        return Insider.dom(sliderElements.activeSlide, sliderElements.sliderList).index();
    },
    getNextSlideIndex: function (direction, slideType) {
        this.setSliderSettings(slideType);

        var additional = (direction === 'next' ? 1 : -1) * this.moveSliderCount;

        return Insider.dom(sliderElements.activeSlide, sliderElements.sliderList).index() + additional;
    },
    setActiveSlideClasses: function (index) {
        Insider.dom(sliderElements.slideItem).removeClass(sliderElements.activeSlideClass);
        Insider.dom(sliderElements.slideItem).eq(index).addClass(sliderElements.activeSlideClass);

        this.setActiveArrowClasses(index);
    },
    setActiveArrowClasses: function (index) {
        Insider.dom(sliderElements.allSliderArrows).removeClass(elementConfig.passiveArrowClass);

        if (index < this.moveSliderCount) { // previous page has not product
            Insider.dom(sliderElements.prevSliderArrows).addClass(elementConfig.passiveArrowClass);
        }

        if (index + this.moveSliderCount >= this.getSlideLength()) { // next page has not product
            Insider.dom(sliderElements.nextSliderArrows).addClass(elementConfig.passiveArrowClass);
        }
    },
    setDefaultActiveClasses: function () {
        Insider.dom(elementConfig.miniViewSliderItem).removeClass(elementConfig.sliderActiveClass);
        Insider.dom(elementConfig.detailedViewSliderItem).removeClass(elementConfig.sliderActiveClass);

        Insider.dom(elementConfig.miniViewSliderItem + ':first').addClass(elementConfig.sliderActiveClass);
        Insider.dom(elementConfig.detailedViewSliderItem + ':first').addClass(elementConfig.sliderActiveClass);
    }
};

var resetVersus = function () {
    Insider.dom(elementConfig.detailedViewSliderItem).remove();
    Insider.dom(elementConfig.miniViewSliderItem).remove();
};

var getOriginalPrice = function (product) {
    var price = parseFloat(product.price);
    var originalPrice = parseFloat(product.originalPrice);

    return (originalPrice && originalPrice > price) ? formatPrice({
            price: getConvertedPrice(product.originalPrice, product.exchange),
            currency: currency,
            currencySymbol: embeddedCurrencySymbol,
        }) : '';
};

var getOriginalPriceVisibility = function (product) {
    if ('#{{Discount Price}}' === 'none' || !getOriginalPrice(product)) {
        return 'none';
    }

    return 'block';
};

/**
 * @param {number} price
 * @param {string} exchange
 * @returns {number}
 */
var getConvertedPrice = function (price, exchange) {
    if (!exchange) {
        return price;
    }

    var from = exchange.match(/from (\w+)/).pop();
    var to = exchange.match(/to (\w+)/).pop();
    var mainPrice = Insider.currencyService.getConvertedPrice(from, to, price);

    return Insider.currencyService.getConvertedPrice(Insider.currencyService.to, currency, mainPrice);
};

var isUrlUrlEncoded = function (url) {
    return url.indexOf('%3A%2F%2') !== -1
};

var getMiniViewItemHtml = function (product) {
    if (isUrlUrlEncoded(product.url)) {
        product.url = decodeURIComponent(product.url);
    }

    return '<li>' +
        '<div class="product-container">' +
        '<a href="' + product.url + '" class="ins-element-link">' +
        '<img src=' + product.img + '>' +
        '</a>' +
        '</div>' +
        '</li>';
};

var dynamicReplacement = function (productHtml, product, addToCartButtonId) {
    var itemContainer = Insider.dom(productHtml);

    if (isUrlUrlEncoded(product.url)) {
        product.url = decodeURIComponent(product.url);
    }

    itemContainer.find('.detailed-product-inner-wrapper').attr('ins-product-id', product.id);
    itemContainer.find('.ins-versus-add-to-cart').attr('ins-product-id', product.id);
    itemContainer.find('.ins-versus-product-close-button').attr('data-product-id', product.id);
    itemContainer.find('.detailed-product-inner-wrapper > a').attr('href', product.url);
    itemContainer.find('.ins-versus-product-details > a').attr('href', product.url);
    itemContainer.find('.ins-versus-product-image').css('background-image', 'url("' + product.img + '")');
    itemContainer.find('.ins-versus-product-name .ins-product-name').text(decodeURIComponent(product.name));
    itemContainer.find('.ins-versus-product-price .ins-product-price').text(formatPrice({
        price: getConvertedPrice(product.price, product.exchange) || '',
        currency: currency,
        currencySymbol: embeddedCurrencySymbol,
    }));
    itemContainer.find('.ins-versus-product-old-price .ins-product-discount').text(getOriginalPrice(product));
    itemContainer.find('.ins-versus-product-old-price').css('display', getOriginalPriceVisibility(product));

    if ('#{{Add To Cart Button Image Checkbox}}' === 'true') {
        itemContainer.find(elementConfig.addToCartWrapper).addClass('ins-add-to-cart-button-with-image');
    }

    if (camp.id !== 0) {
        itemContainer.html(itemContainer.html().replace(/1508331698324/g, addToCartButtonId.toString()));
    }

    /* OPT-169321 START */
    const {price, originalPrice} = product;
    const {emptyHolder, elementLink} = elementConfig;

    if (price === originalPrice) {
        itemContainer.find(elementLink).append(`<div class="${ emptyHolder }"></div>`);
    }
    /* OPT-169321 END */

    return itemContainer.getNode(0).outerHTML;
};

var generateHtml = function (versusData) {
    var productHtml = (Insider.dom(elementConfig.detailedViewSliderItem + ':first')
        .clone()
        .getNode(0) || {}).outerHTML || '';
    var addToCartButtonId = 1508331698324;

    resetVersus();

    versusData.forEach(function (product) {
        Insider.dom(elementConfig.miniViewSliderContainer).append(getMiniViewItemHtml(product));
        Insider.dom(elementConfig.detailedViewSliderContainer).append(dynamicReplacement(productHtml, product, addToCartButtonId));

        addToCartButtonId++;
    });

    versusSlider.setDefaultActiveClasses();
};

/**
 * According to placement option set versus position
 * @param {object} direction
 * @returns {void}
 */
var setVersusPosition = function (direction) {
    var positionPrefix = 'ins-versus-';
    var position = Insider.dom(elementConfig.previewWrapper).hasClass(elementConfig.positionRight) ? 'right' : 'left';

    if (camp.id !== 0) {
        position = typeof camp.locationConfig.gridConfig.xDirection !== 'undefined'
            ? positionPrefix + camp.locationConfig.gridConfig.xDirection
            : positionPrefix + 'right';
    } else {
        position = positionPrefix + ((direction || {}).detail || position);
    }

    Insider.dom(elementConfig.mainWrapper)
        .removeClass(positionPrefix + 'right ' + positionPrefix + 'left')
        .addClass(position);

    setAnimationClass();
};

/**
 * Animation classes should set after locate its place to prevent flicker effect
 */
var setAnimationClass = function () {
    setTimeout(function () {
        Insider.dom(elementConfig.detailedViewContainer).addClass('detailed-view-animation');
    }, 1000)
};

var initVersus = function () {
    if (Insider.browser.name === 'IE') {
        Insider.dom(selectors.productDiscount).addClass('ins-product-discount-line-through');
    }

    if (createVersusContent()) {
        initVersusEvents();
        versusSlider.setActiveSlideClasses(0);
        minimizeVersus();

        if (rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1) {
            Insider.dom(elementConfig.detailedViewContainer)
                .attr('style','direction: rtl !important;');
        }
    }
};

var createVersusContent = function () {
    setVersusPosition();

    if (camp.id === 0) { // in panel
        generateHtml(dummyProducts);
    } else {
        products = Insider.campaign.versus.getVisitedProducts().slice(-1 * #{{Product Limit}}).reverse();

        if (products.length > 0) {
            generateHtml(products);
        } else {
            Insider.dom(elementConfig.mainWrapper).hide();
        }
    }

    return true;
};

var extendVersus = function () {
    versusSlider.setActiveSliderElements('detail');
    versusSlider.setActiveArrowClasses(versusSlider.getCurrentSlideIndex());
    Insider.dom(elementConfig.extendButton).hide();
    Insider.dom(elementConfig.miniViewContainer).removeClass('active');

    setTimeout(function () {
        Insider.dom(elementConfig.miniViewContainer).hide();
        Insider.dom(elementConfig.detailedViewContainer).addClass('active');
    }, 500);
};

var minimizeVersus = function () {
    var miniViewContainer = Insider.dom(elementConfig.miniViewContainer);

    versusSlider.setActiveSliderElements('mini');
    versusSlider.setActiveArrowClasses(0);

    miniViewContainer
        .find('ul')
        .css('transform', 'translateY(0)')
        .children('li')
        .removeClass(elementConfig.sliderActiveClass)
        .first()
        .addClass(elementConfig.sliderActiveClass);

    Insider.dom(elementConfig.detailedViewContainer).removeClass('active');
    miniViewContainer.show(700, function () {
        Insider.dom(elementConfig.extendButton).show();
        miniViewContainer.addClass('active');
    });
};

var removeSliderElement = function (element) {
    var element = Insider.dom(element);
    Insider.campaign.versus.deleteProductFromVisitedList(element.attr('data-product-id'));
    element.closest(elementConfig.detailedProduct).remove();

    // if active slider item deleted set next one as active
    if (!Insider.dom(elementConfig.detailedViewSliderItem).hasClass(elementConfig.sliderActiveClass)) {
        versusSlider.setActiveSlideClasses(versusSlider.getCurrentSlideIndex())
    } else {
        versusSlider.setActiveArrowClasses(versusSlider.getCurrentSlideIndex());
    }
};

/**
 * When user delete any product reset mini view versus slider
 * @param currentIndex
 */
var manageMiniViewSlider = function (currentIndex) {
    Insider.dom(elementConfig.miniViewSliderItem).eq(currentIndex).remove();

    // if active slider item deleted set next one as active
    if (!Insider.dom(elementConfig.miniViewSliderItem).hasClass(elementConfig.sliderActiveClass)) {
        Insider.dom(elementConfig.miniViewSliderItem).eq(currentIndex).addClass(elementConfig.sliderActiveClass);
    }
};

var initVersusEvents = function () {
    // minimize versus
    Insider.eventManager
        .off('click.insVersusMinimize', elementConfig.minimizeButtonWrapper)
        .on('click.insVersusMinimize', elementConfig.minimizeButtonWrapper, function () {
            minimizeVersus();
        });

    // extend versus
    Insider.eventManager
        .off('click.insVersusExtend', elementConfig.extendButton)
        .on('click.insVersusExtend', elementConfig.extendButton, function () {
            extendVersus();
        });

    // mini view slider events
    Insider.eventManager
        .off('click.insVersusButtonUp', elementConfig.miniViewPrevArrow)
        .on('click.insVersusButtonUp', elementConfig.miniViewPrevArrow, function () {
            versusSlider.goToSlide(versusSlider.getNextSlideIndex('prev', 'mini'));
        });

    Insider.eventManager
        .off('click.insVersusButtonDown', elementConfig.miniViewNextArrow)
        .on('click.insVersusButtonDown', elementConfig.miniViewNextArrow, function () {
            versusSlider.goToSlide(versusSlider.getNextSlideIndex('next', 'mini'));
        });

    // detailed view slider events
    Insider.eventManager
        .off('click.insVersusButtonLeft', elementConfig.detailedViewPrevArrow)
        .on('click.insVersusButtonLeft', elementConfig.detailedViewPrevArrow, function () {
            versusSlider.goToSlide(versusSlider.getNextSlideIndex('prev', 'detailed'));
        });

    Insider.eventManager
        .off('click.insVersusButtonRight', elementConfig.detailedViewNextArrow)
        .on('click.insVersusButtonRight', elementConfig.detailedViewNextArrow, function () {
            versusSlider.goToSlide(versusSlider.getNextSlideIndex('next', 'detailed'));
        });
};
if (camp.id !== 0) { // in api
    Insider.eventManager
        .off('click.productCloseButton', elementConfig.productCloseButton)
        .on('click.productCloseButton', elementConfig.productCloseButton, function (element) {
            var productId = Insider.dom(element.currentTarget)
                .closest(elementConfig.detailedProductInnerWrapper)
                .attr('ins-product-id');
            var currentIndex = Insider.dom(elementConfig.detailedProductInnerWrapper + '[ins-product-id="' + productId + '"')
                .closest('li')
                .index();

            if (
                currentIndex % versusSlider.moveSliderCount === 0 &&
                Insider.dom(elementConfig.detailedProduct + ':last ' + elementConfig.detailedProductInnerWrapper)
                    .attr('ins-product-id') === productId
            ) {
                removeSliderElement(element.currentTarget);
                versusSlider.goToSlide(currentIndex - versusSlider.moveSliderCount)
            } else {
                /* OPT-169858 START */
                if (Insider.dom(element.currentTarget).closest('li').hasClass('ins-versus-active-slide') &&
                    Insider.dom(`.detailed-product:eq(${ currentIndex + 1 })`).length > 0) {
                        Insider.dom(`.detailed-product:eq(${ currentIndex + 1 })`).closest('li').addClass('ins-versus-active-slide')
                    }
                /* OPT-169858 END */

                removeSliderElement(element.currentTarget);
            }

            if (versusSlider.getSlideLength() < 1) {
                Insider.dom(elementConfig.mainWrapper).hide();
            } else {
                manageMiniViewSlider(currentIndex);
            }
        }
    );

    // Add to cart
    var _selector = elementConfig.mainWrapper + ' ' + elementConfig.addToCartWrapper;

    Insider.eventManager
        .off('click.versusAddToCart', _selector).on('click.versusAddToCart', _selector, function () {
            var productId = Insider.dom(this).attr('ins-product-id') || '';
            var product = products.filter(function (currentProduct) {
                return currentProduct.id === productId;
            })[0];

            Insider.systemRules.call('spAddToCart').addToBasket(productId, undefined, { product: product });

            setAfterClickColor(this);
            setAfterClickText(this);
    });
} else {
    Insider.eventManager.once('ins_versus_change_position', setVersusPosition.bind(event));
}

Insider.eventManager.once('ins_versus_changeStep', Insider.fns.throttle(function (event, step) {
    if (step === 1 && !Insider.dom(elementConfig.miniViewContainer + ':visible').exists()) {
        minimizeVersus();
    } else if (step === 2 && !Insider.dom(elementConfig.miniViewContainer + ':not(:visible)').exists()) {
        extendVersus();
    }
}, 1000));

initVersus();

Insider.eventManager.on('framelessInited' + camp.id, function () {
    initVersus();
});





