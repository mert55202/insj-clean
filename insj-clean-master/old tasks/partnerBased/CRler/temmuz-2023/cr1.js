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
(function (self) {
    var currency = Insider.systemRules.call('getCurrency') || '';
    var currencyRule = camp.currencyFormatRules[currency] || {};
    var leftToRightEmbeddingUnicode = '\u202A';
    var embeddingDelimiterUnicode = '\u202C';
    var embeddedCurrencySymbol = leftToRightEmbeddingUnicode + currencyRule.symbol + embeddingDelimiterUnicode;
    var selectors = {
        mainWrapper: '.ins-preview-wrapper-' + camp.id + ' .ins-inline-versus-main-wrapper',
        versusBox: '.ins-inline-versus-box-item',
        versusBoxFirstItem: '.ins-inline-versus-box-item:first',
        inlineVersusBody: '.ins-inline-versus-body',
        productBox: '.ins-product-box',
        imageBox: '.ins-image-box',
        productName: '.ins-product-name',
        productPrice: '.ins-product-price',
        productDiscount: '.ins-product-discount',
        productDiscountPercentage: '.ins-discount-percentage',
        productDiscountWrapper: '.ins-product-discount-container',
        addToCartWrapper: '.ins-add-to-cart-wrapper',
        addToCartButton: '.ins-add-to-cart',
        bodyWrapper: '.ins-inline-versus-body-wrapper',
        body: '.ins-inline-versus-body',
        arrowWrapper: '.ins-slider-arrow-wrapper',
        nextArrow: '.ins-slider-next .ins-slider-arrow-wrapper',
        prevArrow: '.ins-slider-prev .ins-slider-arrow-wrapper',
        contentWrapper: '.ins-content-wrapper',
        productImageBox: '.ins-product-box .ins-image-box',
        sliderTitle: '#editable-text-1454703450633',
        productAttributes: '.ins-product-attributes',
        elementLink: '.ins-element-link'
    };

    var dummyImagePathPrefix = '//image.useinsider.com/default/action-builder/';
    var dummyProducts = [
        {
            id: Insider.dateHelper.now(),
            name: 'Green Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-green-tshirt.png',
            url: 'javascript:void(0)',
            price: '015.000',
            originalPrice: '020.000'
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Red Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-red-tshirt.png',
            url: 'javascript:void(0)',
            price: 1199,
            originalPrice: 1199
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Slim%20Fit%20K%C4%B1sa%20Kollu%20T-shirt',
            img: dummyImagePathPrefix + 'dummy-black-tshirt.png',
            url: 'javascript:void(0)',
            price: '15.00',
            originalPrice: '25.00'
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Purple Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-purple-tshirt.png',
            url: 'javascript:void(0)',
            price: '30.00',
            originalPrice: '30.00'
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Blue Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-blue-tshirt.png',
            url: 'javascript:void(0)',
            price: '15.00',
            originalPrice: '20.00'
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Slim%20Fit%20K%C4%B1sa%20Kollu%20T-shirt',
            img: dummyImagePathPrefix + 'dummy-black-tshirt.png',
            url: 'javascript:void(0)',
            price: 7.5,
            originalPrice: 7.5
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Purple Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-purple-tshirt.png',
            url: 'javascript:void(0)',
            price: '30.00',
            originalPrice: '30.00'
        },
        {
            id: Insider.dateHelper.now(),
            name: 'Blue Insider T-shirt',
            img: dummyImagePathPrefix + 'dummy-blue-tshirt.png',
            url: 'javascript:void(0)',
            price: '15.00',
            originalPrice: '20.00'
        }
    ];
    var rightToLeftLangList = [
        'ar_AE',
        'ar_AR',
        'ar_EG',
        'ar_ME',
        'ar_SA',
        'fa_FA',
        'ur_UR'
    ];

    self.data = [];

    self.feed = {
        prepareProducts: function (data) {
            if (camp.id !== 0) {
                Insider.dom(selectors.mainWrapper).hide();
            }

            var productHtml = Insider.dom(selectors.mainWrapper)
                .find(selectors.versusBoxFirstItem)
                .clone().getNode(0).outerHTML;

            Insider.dom(selectors.mainWrapper).find(selectors.versusBox).remove();

            var addToCartButtonId = 1508331698331;
            var inlineVersusBody = Insider.dom(selectors.mainWrapper).find(selectors.inlineVersusBody);

            data.forEach(function (item) {
                inlineVersusBody.append(
                    self.feed.dynamicReplacement(productHtml, item, self.helpers.getSalePrice(item), addToCartButtonId)
                );

                addToCartButtonId++;
            });
        },
        dynamicReplacement: function (productHtml, item, salePrice, addToCartButtonId) {
            var itemContainer = Insider.dom(productHtml);

            if (self.helpers.isUrlEncoded(item.url)) {
                item.url = decodeURIComponent(item.url);
            }

            itemContainer.find(selectors.productBox).attr('href', camp.id !== 0 ? item.url : 'javascript:void(0);');
            itemContainer.find(selectors.imageBox).css('background-image', 'url("' + item.img + '")');
            itemContainer.find(selectors.productName).text(decodeURIComponent(item.name));
            itemContainer.find(selectors.productPrice).text(formatPrice({
                price: self.helpers.getConvertedPrice(item.price, item.exchange) || '',
                currency: currency,
                currencySymbol: embeddedCurrencySymbol,
            }));
            itemContainer.find(selectors.productDiscount).text(formatPrice({
                price: self.helpers.getConvertedPrice(item.originalPrice, item.exchange),
                currency: currency,
                currencySymbol: embeddedCurrencySymbol,
            }));
            itemContainer.find(selectors.productDiscountPercentage).text(self.helpers.getDiscountPercentage(item));
            itemContainer.find(selectors.productDiscountWrapper)
                .css('display', self.helpers.getOriginalPriceDisplay(item, salePrice));
            itemContainer.find(selectors.productDiscountWrapper)
                .css('visibility', self.helpers.getOriginalPriceVisibility(item, salePrice));
            itemContainer.find(selectors.addToCartWrapper).attr('ins-product-id', item.id);
            itemContainer.html(itemContainer.html().replace('1508331698331', addToCartButtonId.toString()));

            self.helpers.checkDiscountPercentage(itemContainer, item);

            return itemContainer.getNode(0).outerHTML;
        }
    };

    self.helpers = {
        isUrlEncoded: function (url) {
            return url.indexOf('%3A%2F%2') !== -1;
        },
        getSalePrice: function (item) {
            var salePrice = isNaN(parseInt(item.originalPrice)) ? item.originalPrice : item.originalPrice;

            return salePrice;
        },
        getDiscountedPrice: function (item) {
            var priceAttr = 'price';

            if (!item[priceAttr]) {
                return '';
            }

            return item[priceAttr];
        },
        getDiscountPercentage: function (item) {
            var salePrice = self.helpers.getSalePrice(item) || 0;
            var discountedPrice = self.helpers.getDiscountedPrice(item) || 0;

            if (salePrice == discountedPrice){
                return 0;
            }

            return (((salePrice - discountedPrice) / salePrice) * 100).toFixed(0);
        },
        getOriginalPrice: function (product) {
            var price = parseFloat(product.price);
            var originalPrice = parseFloat(product.originalPrice);

            return originalPrice && originalPrice > price ? formatPrice({ price: product.originalPrice }) : '';
        },
        getOriginalPriceDisplay: function (product) {
            var isFlexRow = '#{{Separate Rows}}' === 'row' && !self.helpers.getOriginalPrice(product);

            if ('#{{Discount Price}}' === 'none' || isFlexRow) {
                return 'none';
            }

            return 'block';
        },
        getOriginalPriceVisibility: function (product) {
            if ('#{{Separate Rows}}' === 'column' && !self.helpers.getOriginalPrice(product)) {
                return 'hidden';
            }

            return 'visible';
        },
        checkDiscountPercentage: function (itemContainer, item) {
            if (self.helpers.getDiscountPercentage(item) <= 0) {
                return itemContainer.find('.ins-discount-badge').attr("style", "display: none !important");
            }

            return itemContainer.find('.ins-discount-badge').css('display', 'flex');
        },
        getConvertedPrice: function (price, exchange) {
            if (!exchange) {
                return price;
            }

            var from = exchange.match(/from (\w+)/).pop();
            var to = exchange.match(/to (\w+)/).pop();
            var mainPrice = Insider.currencyService.getConvertedPrice(from, to, price);

            return Insider.currencyService.getConvertedPrice(Insider.currencyService.to, currency, mainPrice)
                ;
        }
    };

    self.setEvents = function (versusSlider) {
        if (camp.id !== 0) {
            var selector = selectors.mainWrapper + ' ' + selectors.addToCartWrapper;

            Insider.eventManager
                .off('click.insVersusAddToCart', selector)
                .on('click.insVersusAddToCart', selector, function () {
                    var productId = Insider.dom(this).attr('ins-product-id') || '';
                    var product = self.data.filter(function (currentProduct) {
                        return currentProduct.id === productId;
                    })[0];

                    Insider.systemRules.call('spAddToCart').addToBasket(productId, undefined, { product: product });

                    setAfterClickColor(this);
                    setAfterClickText(this);
                });
        } else {
            setTimeout(function () {
                if (!camp.skeleton) {
                    window.ActionBuilder && ActionBuilder.eventManager.triggerManualEvent('notification.refreshElementList');
                }
            }, 200);
        }

        Insider.eventManager
            .off('resize.' + camp.id, window)
            .on('resize.' + camp.id, window, Insider.fns.debounce(versusSlider.setDimensions.bind(versusSlider), 100));
    };

    self.sliderInit = function (callback) {
        var versusSlider = {};
        var mainWrapperDiv = Insider.dom(selectors.mainWrapper);

        versusSlider.elements = {
            mainWrapper: mainWrapperDiv,
            wrapper: mainWrapperDiv.find(selectors.bodyWrapper),
            ul: mainWrapperDiv.find(selectors.body),
            arrowWrapper: mainWrapperDiv.find(selectors.arrowWrapper),
            next: mainWrapperDiv.find(selectors.nextArrow),
            prev: mainWrapperDiv.find(selectors.prevArrow),
            contentWrapper: mainWrapperDiv.closest(selectors.contentWrapper),
            productImageBox: mainWrapperDiv.find(selectors.productImageBox)
        };

        versusSlider.settings = {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(versusSlider.elements.mainWrapper).find(selectors.versusBox).length,
            windowItemCount: Number('#{{Display Product Number}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 2,
            isLoopActive: '#{{Slider Loop}}' === 'true'
        };

        versusSlider.setDimensions = function () {
            var settings = versusSlider.settings;
            var elements = versusSlider.elements;
            var wrapperWidth = Number('#{{Size.Width}}') || elements.contentWrapper.width();
            var windowItemCount = settings.isResponsiveMode ?
                settings.windowItemCount :
                (wrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
            var eachItemWidth = (wrapperWidth / windowItemCount) - settings.betweenItemMargin;

            versusSlider.setSetting('windowItemCount', windowItemCount);
            versusSlider.setSetting('eachItemWidth', eachItemWidth);

            elements.wrapper.width(wrapperWidth);
            elements.productImageBox.height('#{{Image Area.Height}}' || '200px');
            // Shows up images in here to prevent multiple image request on network
            elements.productImageBox.css('display', 'flex');

            elements.ul.find(selectors.versusBox).width(eachItemWidth);
            elements.ul.find(selectors.addToCartWrapper).height('#{{Add to Cart Size.Height}}' || '30px');
            elements.ul.width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
            elements.ul.attr('data-current', 0);

            if ('#{{Add To Cart Button Image Checkbox}}' === 'true') {
                elements.ul.find(selectors.addToCartWrapper).addClass('ins-add-to-cart-button-with-image');
                elements.ul.find(selectors.addToCartWrapper)
                    .find(selectors.addToCartButton)
                    .parent()
                    .remove();
            }

            return versusSlider;
        };

        versusSlider.setSetting = function (key, value) {
            versusSlider.settings[key] = value;
        };

        versusSlider.construct = function () {
            versusSlider.elements.wrapper.toggleClass(
                'ins-responsive-mode-active',
                versusSlider.settings.isResponsiveMode
            );

            versusSlider.elements.ul.attr('data-current', 0);
            versusSlider.setArrowIcons();
            versusSlider.setDimensions();
            versusSlider.bindEvents();
            versusSlider.bindTouchEvents();
            versusSlider.checkRtlStatus();

            return versusSlider;
        };

        versusSlider.checkRtlStatus = function () {
            if (rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1) {
                versusSlider.slideTo(
                    versusSlider.settings.itemCount - versusSlider.settings.windowItemCount
                );

                var mainWrapperDiv = Insider.dom(selectors.mainWrapper);

                mainWrapperDiv.find(selectors.sliderTitle).css('float', 'right');
                mainWrapperDiv.find(selectors.productAttributes).css('float', 'right');
                mainWrapperDiv.find(selectors.elementLink).css('text-align', 'center');
            }
        };

        versusSlider.setArrowIcons = function () {
            var arrowWrapper = versusSlider.elements.arrowWrapper;
            var arrowWrapperClass = 'ins-arrow-with-border';
            arrowWrapper.removeClass('ins-arrow-with-background ins-arrow-with-border');

            if ('#{{Arrow Image Checkbox}}' === 'true') {
                arrowWrapperClass = 'ins-arrow-with-background';
            }

            arrowWrapper.addClass(arrowWrapperClass);
        };

        versusSlider.checkArrowButtons = function () {
            var settings = versusSlider.settings;
            var elements = versusSlider.elements;
            var currentItem = elements.ul.attr('data-current');

            if (currentItem < settings.itemCount - settings.windowItemCount) {
                elements.next.show();
            } else if (!settings.isLoopActive) {
                elements.next.hide();
            }

            if (currentItem > 0) {
                elements.prev.show();
            } else if (!settings.isLoopActive) {
                elements.prev.hide();
            }
        };

        versusSlider.bindEvents = function () {
            var elements = versusSlider.elements;
            versusSlider.checkArrowButtons();

            Insider.eventManager
                .off('click', elements.prev)
                .on('click', elements.prev, versusSlider.slideToLeft.bind(this));
            Insider.eventManager
                .off('click', elements.next)
                .on('click', elements.next, versusSlider.slideToRight.bind(this));
        };

        versusSlider.bindTouchEvents = function () {
            var element = versusSlider.elements.ul;
            var events = versusSlider.touchEvents;

            Insider.eventManager.off('touchstart', element).on('touchstart', element, events.touchstart);
            Insider.eventManager.off('touchmove', element).on('touchmove', element, events.touchmove);
        };

        versusSlider.touchEvents = {
            touchstart: function (event) {
                var touch = event.originalEvent.touches[0];

                xDown = touch.clientX;
                yDown = touch.clientY;
            },
            touchmove: function (event) {
                if (!xDown || !yDown) {
                    return;
                }

                var touch = event.originalEvent.touches[0];
                var xUp = touch.clientX;
                var yUp = touch.clientY;
                var xDiff = xDown - xUp;
                var yDiff = yDown - yUp;

                if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                    event.preventDefault();

                    if (xDiff > 0) {
                        versusSlider.slideToRight();
                    } else {
                        versusSlider.slideToLeft();
                    }
                }

                xDown = null;
                yDown = null;
            }
        };

        versusSlider.slideToLeft = function () {
            var settings = versusSlider.settings;
            var currentItem = parseInt(versusSlider.elements.ul.attr('data-current'));
            var newCurrentItem = currentItem - settings.slidingItemCount;

            if (newCurrentItem + settings.slidingItemCount === 0) {
                if (!settings.isLoopActive) {
                    return;
                }

                newCurrentItem = settings.itemCount - Math.floor(settings.windowItemCount);
            } else if (newCurrentItem < 0) {
                newCurrentItem = 0;
            }

            versusSlider.slideTo(newCurrentItem);
        };

        versusSlider.slideToRight = function () {
            var settings = versusSlider.settings;
            var currentItem = parseInt(versusSlider.elements.ul.attr('data-current'));
            var newCurrentItem = currentItem + settings.slidingItemCount;
            var windowItemCount = Math.floor(settings.windowItemCount);
            var itemCount = Math.floor(settings.itemCount);
            var emptyAreaCount = Math.abs(windowItemCount - settings.slidingItemCount);

            if (newCurrentItem + emptyAreaCount > (itemCount - 1)) {
                if (!settings.isLoopActive) {
                    return;
                }

                newCurrentItem = 0;
            } else if (itemCount - newCurrentItem < windowItemCount) {
                newCurrentItem = itemCount - windowItemCount;
            }

            versusSlider.slideTo(newCurrentItem);
        };

        versusSlider.slideTo = function (newCurrentItem) {
            var settings = versusSlider.settings;
            var elements = versusSlider.elements;
            var newPosition = newCurrentItem * (settings.eachItemWidth + settings.betweenItemMargin);

            elements.ul.attr('data-current', newCurrentItem);
            elements.ul.css('transform', 'translateX(-' + newPosition + 'px)');

            versusSlider.checkArrowButtons();
        };

        versusSlider.construct();

        if (callback instanceof Function) {
            callback(versusSlider);
        }

/* OPT-126929 START */
((self) => {
    'use strict';

    const currentLang = Insider.systemRules.call('getLang');
    const versusDataStorage = Insider.storage.localStorage.get('insiderVersusData')[currentLang];

    const classes = {
        productType: 'ins-product-type',
    };

    const colorIndicatorConfig = {
        en_GB: 'More Colours Available',
        de_DE: 'Weitere Farben verfügbar',
        pt_PT: 'Mais cores disponíveis',
        sv_SE: 'Fler färger',
        da_DK: 'Findes i flere farver',
        pl_PL: 'Więcej dostępnych kolorów'
    };

    self.init = () => {
        Insider.dom(`.ins-preview-wrapper-${ camp.id } .ins-inline-versus-box-item.ins-element-content`)
            .accessNodes(product => {
                self.resizeTheImage(product);
                self.setProductTypeToHtml(product);
                self.setMoreColorText(product);
                self.setProductSize(product);
                self.setProductColours(product);
            });
    };

    self.resizeTheImage = (product) => {
        const $currentProduct = Insider.dom(product);
        const currentProductId = String($currentProduct.find('.ins-add-to-cart-wrapper.ins-adaptive-button.ins-selectable-element.ins-element-wrap.ins-element-button')
            .attr('ins-product-id'));
        const $discountedPrice = $currentProduct.find('.ins-product-discount-container.ins-selectable-element.ins-element-wrap.ins-element-discount');
        const imageEndFix = '?Crop=1&Transparent=1&Size=MediumDetails';
        const $firstImage = $currentProduct.find('.ins-image-box');
        const $secondImage = $currentProduct.find('.ins-image-box-2');
        const fixedFirstImage = `${ $firstImage.css('background-image')
            .replace('url("', '').replace('")', '') }${ imageEndFix }`;

        versusDataStorage.forEach(element => {
            if (element.id === currentProductId) {
                $secondImage.attr('style', `background-image: url('${ (element.productAttributes.second_image ?
                    element.productAttributes.second_image || '' : element.img || '') }')`);
                const fixedSecondImage = `${ $secondImage.css('background-image').
                    replace('url("', '').replace('")', '') }${ imageEndFix }`;

                $secondImage.css({ 'background-image': `url('${ fixedSecondImage }')`, 'background-color': '#f5f5f5' });

                if (element.price === element.originalPrice) {
                    $discountedPrice.addClass('ins-hide');
                }
            }
        });

        Insider.eventManager.once(`resize.to:image:height:${ camp.id }`, window, Insider.fns.debounce(function () {
            const dynamicWidth = Number(Insider.dom('.ins-inline-versus-main-wrapper')
                .css('width').replace('px', '')) / 4;

            $firstImage.css('height', `${ dynamicWidth }px`);
            $secondImage.css('height', `${ dynamicWidth }px`);
        }, 500));

        $firstImage.css({ 'background-image': `url('${ fixedFirstImage }')`, 'background-color': '#f5f5f5' });
    };

    self.setProductTypeToHtml = (product) => {
        const $currentProduct = Insider.dom(product);
        const currentProductId = String($currentProduct.find('.ins-add-to-cart-wrapper.ins-adaptive-button.ins-selectable-element.ins-element-wrap.ins-element-button')
            .attr('ins-product-id')) || '';
        const $currentProductAttributeHtml = $currentProduct.find('.ins-product-attributes');

        versusDataStorage.forEach(element => {
            if (element.id === currentProductId) {
                const productType = element.productAttributes.product_type || '';
                const html = `<span class=${ classes.productType }> ${ productType } </span>`;

                $currentProductAttributeHtml.prepend(html);
            }
        });
    };

    self.setMoreColorText = (product) => {
        const $currentProduct = Insider.dom(product);
        const currentProductId = String($currentProduct.find('.ins-add-to-cart-wrapper.ins-adaptive-button.ins-selectable-element.ins-element-wrap.ins-element-button')
            .attr('ins-product-id')) || '';
        const $customColorText = $currentProduct.find('.ins-custom-more-color-text');

        versusDataStorage.forEach(element => {
            const productColors = JSON.parse(element.productAttributes.colors || '[]');

            if (element.id === currentProductId && productColors.length > 1) {
                $customColorText.text(colorIndicatorConfig[currentLang]);
            }
        });
    };

    self.setProductSize = (product) => {
        const $currentProduct = Insider.dom(product);
        const $productSizeElement = $currentProduct.find('.ins-custom-size-wrapper');
        const currentProductId = String($currentProduct.find('.ins-add-to-cart-wrapper.ins-adaptive-button.ins-selectable-element.ins-element-wrap.ins-element-button')
            .attr('ins-product-id')) || '';

        versusDataStorage.forEach(element => {
            let sizeHTML = '';
            const productSizes = JSON.parse(element.productAttributes.sizes || '[]');

            if (element.id === currentProductId) {
                productSizes.forEach((productSize) => {
                    sizeHTML += `<a class='ins-custom-size' href='${ element.url }?variantId=${ element.id }'>${ currentLang === 'en_GB' ? productSize.sizeImperial : productSize.size }</a>`;
                });

                $productSizeElement.html('').append(sizeHTML);
            }
        });
    };

    self.setProductColours = (product) => {
        const $currentProduct = Insider.dom(product);
        const $productColorElement = $currentProduct.find('.ins-custom-color-wrapper');
        const currentProductId = String($currentProduct.find('.ins-add-to-cart-wrapper.ins-adaptive-button.ins-selectable-element.ins-element-wrap.ins-element-button')
            .attr('ins-product-id')) || '';

        versusDataStorage.forEach(element => {
            let colorHTML = '';
            const productColors = JSON.parse(element.productAttributes.colors || '[]');

            if (element.id === currentProductId) {
                productColors.forEach((productColor) => {
                    colorHTML += `<a class='color color-legend eccoBg_${ productColor.color.toLowerCase() } ins-custom-color' href='${ element.url.replace(element.id, productColor.id) }' data-tooltip='${ productColor.color }' data-flow='top'></a>`;
                });

                $productColorElement.html('').append(colorHTML);
            }
        });
    };

    self.init();
})({});
/* OPT-126929 END */

        return versusSlider;
    };

    self.init = function () {
        if (Insider.browser.name === 'IE') {
            Insider.dom(selectors.productDiscount).addClass('ins-product-discount-line-through');
        }

        Insider.dom(selectors.mainWrapper)
            .find(selectors.inlineVersusBody)
            .css('transform', 'unset');

        if (camp.id === 0) { // in panel
            self.data = dummyProducts;
        } else {
            self.data = Insider.campaign.versus.getVisitedProducts().slice(-1 * #{{Product Limit}}).reverse();
        }

        if (self.data.length === 0) {
            Insider.dom(selectors.mainWrapper).hide();

            return false;
        }

        if (self.data.length < 2) {
            Insider.dom(selectors.mainWrapper).find(selectors.arrowWrapper).hide();
        }

        self.feed.prepareProducts(self.data);

        Insider.dom(selectors.mainWrapper).show();

        self.setEvents(self.sliderInit());
    };

    self.init();

    Insider.eventManager.on('framelessInited' + camp.id, self.init);
})({});








































