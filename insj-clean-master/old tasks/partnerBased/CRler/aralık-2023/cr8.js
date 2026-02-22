// Helpers - start
/**
 * @param {object} options
 * @param {number} options.price
 * @param {string} options.currency
 * @param {string} options.currencySymbol
 * @returns {string}
 */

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
        currencyRule.decimalSeparator + floatingPrice;}/**
 * @param {number} price
 * @returns {number}
 */

function convertPrice(price) {
    const preferredCurrency = Insider.currencyService.from;
    const currentCurrency = Insider.systemRules.call('getCurrency');

    if (currentCurrency === preferredCurrency) {
        return price;
    }

    return Math.round(Insider.currencyService.getConvertedPrice(
        preferredCurrency,
        currentCurrency,
        price
    ));}/**
 * @description enables the inner text of the HTML element be modified with no loss of tags that added while styling
 * @param {string} selector
 * @param {string} newValue
 */

function replaceTextInElement(selector, newValue) {
    var $element = Insider.dom(selector);
    var currentHtml = ($element.html() || '').replace(/&nbsp;/g, ' ');
    var currentValue = $element.first().text();
    newValue = newValue.replace(/\s/g, ' ');

    $element.html(currentHtml.replace(currentValue, newValue));}function initCartReminderOnSite() {
    var previewWrapperSelector = '.ins-preview-wrapper-' + camp.id;
    var $previewWrapper;
    var classes = {
        reminderBody: 'ins-cart-reminder-on-site-body',
        boxLink: 'ins-product-box-link',
        temporaryBox: 'ins-temp-product-box',
        temporaryBoxDummy: 'ins-temp-product-box-dummy',
        imgContent: 'ins-product-image-cont',
        productInfo: 'ins-product-info',
        productName: 'ins-product-name',
        productPrice: 'ins-product-price',
    };
    var selectors = {
        arrow: previewWrapperSelector + ' .ins-pointer-arrow',
        reminderBody: previewWrapperSelector + ' .ins-cart-reminder-on-site-body',
        footer: previewWrapperSelector + ' .ins-cart-reminder-on-site-footer',
        remainingPrice: previewWrapperSelector + ' .ins-purchase-trigger-cart-reminder-on-site .ins-cart-amount',
    };
    var isOnAPI = camp.id !== 0;
    var platform = Insider.fns.getParameter('platform');
    var isSkeletonPage = platform !== '';
    var isDesktop = isSkeletonPage ? platform === 'web' : Insider.browser.isDesktop();
    var isTablet = isSkeletonPage ? platform === 'tablet' : Insider.browser.isTablet();
    var isMobile = isSkeletonPage ? platform === 'mobile' : Insider.browser.isMobile();
    var cornerOffset = 10;

    /**
     * @returns {void}
     */
    var setPreviewWrapper = function () {
        $previewWrapper = Insider.dom(previewWrapperSelector);
    };

    /**
     * @returns {void}
     */
    var construct = function () {
        setPreviewWrapper();
        setPosition();
        setEvents();

        if (!isOnAPI) {
            generateDummyProductsHtml();

            return;
        }

        setPrice();
        generateProductsHtml();
    };


    /**
     * @param {CSSStyleDeclaration} style
     * @returns {boolean}
     */
    function isPositionFixed(style) {
        return style.position === 'fixed'
    }

    /**
     * @param {HTMLElement|SVGSVGElement} element
     * @returns {boolean}
     */
    function isParentPositionFixed (element) {
        var isFixed = false;
        var currentElement = element.offsetParent || element.parentElement;

        while (currentElement && !isFixed) {
            var style = window.getComputedStyle(currentElement);

            if (isPositionFixed(style)) {
                isFixed = true;

                break;
            }

            currentElement = currentElement.offsetParent;
        }

        return isFixed;
    }

    /**
     * @returns {void}
     */
    function setPosition() {
        if (!$previewWrapper.parent().getNode(0)) {
            return;
        }

        setInitialCSS();

        if (!camp.locationConfig.relativePosition) {
            return;
        }

        var $selectedElement = Insider.dom(camp.locationConfig.relativePosition.element);

        if (!$selectedElement.exists()) {
            return;
        }

        var selectedElement = $selectedElement.getNode(0);
        var selectedElementRect = selectedElement.getBoundingClientRect();
        var selectedElementComputedStyle = window.getComputedStyle(selectedElement);
        var previewWrapper = $previewWrapper.getNode(0);
        var previewWrapperRect = previewWrapper.getBoundingClientRect();
        var previewWrapperStyle = previewWrapper.style;
        var arrow = Insider.dom(selectors.arrow).getNode(0);
        var arrowRect = arrow.getBoundingClientRect();
        var isSelectedElementPositionFixed = isPositionFixed(selectedElementComputedStyle) || isParentPositionFixed(selectedElement);
        var position = isSelectedElementPositionFixed ? 'fixed' : 'absolute';
        var top = selectedElementRect.bottom + arrowRect.height;
        var center = selectedElementRect.left + selectedElementRect.width / 2;
        var left = center - previewWrapperRect.width / 2;

        if (!isSelectedElementPositionFixed) {
            var bodyRect = document.body.getBoundingClientRect();

            top -= bodyRect.top;
            left -= bodyRect.left;
        }


        if (left < cornerOffset) {
            left = cornerOffset;
        } else if (selectedElementRect.left + previewWrapperRect.width > innerWidth) {
            left -= Math.max(0, left + previewWrapperRect.width - innerWidth + cornerOffset);
        }

        top = Math.round(Math.abs(top));
        left = Math.round(Math.abs(left));

        var arrowLeft = Math.abs(center - left - (arrowRect.width / 2));

        if (parseInt(arrow.style.left) !== arrowLeft) {
            arrow.style.left = arrowLeft + 'px';
        }

        if (parseInt(previewWrapperStyle.top) !== top) {
            previewWrapperStyle.top = top + 'px';
        }

        if (parseInt(previewWrapperStyle.left) !== left) {
            previewWrapperStyle.left = left + 'px';
        }

        if (previewWrapperStyle.position !== position) {
            previewWrapperStyle.position = position;
        }
    }

    /**
     * @returns {void}
     */
    var setInitialCSS = function () {
        if (!camp.locationConfig.relativeConfig) {
            return;
        }

        var elementWidthPercentage = '0';

        if (isDesktop) {
            elementWidthPercentage = '17.275%';
        } else if (isTablet) {
            elementWidthPercentage = '35%';
        } else {
            elementWidthPercentage = '80%';
        }

        var style = {
            alignment: '10px',
            position: 'absolute',
            width: elementWidthPercentage,
        };
        var manualPositionConfig = camp.locationConfig.manualPositionConfig;

        if (manualPositionConfig.manualPositionIsActive === 'true' || manualPositionConfig.manualPositionIsActive === true) {
            style['margin-top'] = manualPositionConfig.top;
            style['margin-right'] = manualPositionConfig.right;
            style['margin-bottom'] = manualPositionConfig.bottom;
            style['margin-left'] = manualPositionConfig.left;
        }

        $previewWrapper.css(style);
    };

    /**
     * @returns {void}
     */
    var setPositionRepeatedly = function () {
        setPosition();

        var loopID = setInterval(function () {
            setPosition();
        }, 100);

        setTimeout(function () {
            window.clearInterval(loopID);
        }, 1000);
    }

    /**
     * @returns {void}
     */
    var campaignContentAppended = function () {
        setPreviewWrapper();
        setPositionRepeatedly();
    };

    /**
     * @returns {void}
     */
    var setEvents = function () {
        Insider.eventManager.once('resize.window:' + camp.id, window, setPosition);
        Insider.eventManager.once('scroll.window:' + camp.id, window, setPosition);
        Insider.eventManager.once('framelessInited' + camp.id, construct);
        Insider.eventManager.once('campaign:content:appended:' + camp.id, campaignContentAppended);
    };

    /**
     * @returns {void}
     */
    var setPrice = function () {
        var totalCartAmount = Insider.storageAccessor.totalCartAmount();
        var convertedPrice = convertPrice(totalCartAmount);

        replaceTextInElement(selectors.remainingPrice, formatPrice({ price: convertedPrice }));
    };

    /**
     * @returns {void}
     */
    var generateProductsHtml = function () {
        var productHTML = '';
        var productList = Insider.storageAccessor.cartProductList().productList || [];

        Insider.dom(selectors.reminderBody).remove();

        productList.forEach(function (product) {
            if (Insider.fns.isFalsy(product.img)) {
                return;
            }

            productHTML +=
                '<a href="' + product.url.trim() + '" class="' + classes.boxLink + '">' +
                '<div class="' + classes.temporaryBox + '">' +
                '<div class="' + classes.imgContent +
                '" style="background-image: url(' + product.img.trim() + ')"></div>' +
                '<div class="' + classes.productInfo + '">' +
                '<p class="' + classes.productName + '">' + decodeURIComponent(product.name).trim() + '</p>' +
                '<p class="' + classes.productPrice + '">' +
                formatPrice({ price: product.notConvertedPrice || convertPrice(product.price) }) +
                '</p>' +
                '</div>' +
                '</div>' +
                '</a>';
        });

        Insider.dom(selectors.footer).before('<div class="' + classes.reminderBody + '">' + productHTML + '</div>');
    };

    /**
     * @returns {void}
     */
    var generateDummyProductsHtml = function () {
        var productBodyHTML = '<div class="' + classes.reminderBody + '">';
        var index = 0;

        Insider.dom(selectors.reminderBody).remove();

        for (index = 0; index < 5; index += 1) {
            productBodyHTML += '<div class="' + classes.temporaryBox + ' ' + classes.temporaryBoxDummy + '"></div>';
        }

        productBodyHTML += '</div>';

        Insider.dom(selectors.footer).before(productBodyHTML);
    };

    construct();}// Helpers - end
initCartReminderOnSite();

/* OPT-145824 START */
const activePortal = Insider.fns.parseURL().pathname.split('/vn/multistore/').pop().split('/')[0];

Insider.fns.onElementLoaded(`.ins-preview-wrapper-${ camp.id } .ins-cart-reminder-go-to-basket`, (element) => {
    Insider.dom(element).attr('href', `https://shop.samsung.com/vn/multistore/vnepp/${ activePortal }/cart`);
}).listen();
/* OPT-145824 END */
