/* OPT-88733 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 2331 : 2332;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isVariationDefined = !Insider.fns.isUndefined(variationId);
    var isSlidesSorted = !!Insider.__external.isSlidesSorted88733;
    var isCampaignEligible = false;
    var versusStorageName = 'insiderVersusData';
    var versusObject = Insider.storage.localStorage.get(versusStorageName) ||
        Insider.storage.cookie.get(versusStorageName) || []; /* OPT-91151 */
    var cheapestPricesStorageName = 'ins-cheapest-prices-99527'; /* OPT-99527 */
    var language = Insider.systemRules.call('getLang');
    var lastVisitedTwoProducts = [];
    var defaultSliderProducts = [];

    var classes = {
        wrapper: 'ins-custom-product-wrapper-' + variationId,
        hide: 'ins-hide-' + variationId, /* OPT-130650 */
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = {
        productPriceContainer: '#price-stock-section div:first span',
        slickSlide: '.product-listing-slider .slick-slide:not(.slick-cloned)',
        cloneSlide: '.product-listing-slider .slick-cloned',
        defaultDevices: '.commerce-card .product-listing-slider .slick-slide:not(.slick-cloned) .device-name',
        sticker: '.sticker',
        stickerText: '.sticker-text',
    };

    self.init = function () {
        if (isVariationDefined) {
            self.getLastVisitedProductDetails();
            self.setSlickSlider();
        }

        return isCampaignEligible;
    };

    self.getLastVisitedProductDetails = function () {
        setTimeout(function () {
            if (Insider.systemRules.call('isOnProductPage')) {
                var currentProduct = Insider.systemRules.call('getCurrentProduct'); /* OPT-92120 */
                var productDetails = (Insider.utils.getDataFromDataLayer('ecommerce').detail || {}).products[0] || [];
                /* OPT-99527 START */
                var $monthlyPrice = Insider.dom(selectors.productPriceContainer);
                var monthlyPriceValue = Number($monthlyPrice.find('span').text()) || 0;
                var cheapestPrices = Insider.storage.localStorage.get(cheapestPricesStorageName) ||
                    Insider.storage.cookie.get(cheapestPricesStorageName) || {};

                if (cheapestPrices[productDetails.id]) {
                    if (cheapestPrices[productDetails.id] > monthlyPriceValue) {
                        cheapestPrices[productDetails.id] = monthlyPriceValue;
                    }
                } else {
                    cheapestPrices[productDetails.id] = monthlyPriceValue;
                }
                /* OPT-99527 END */

                if (versusObject) {
                    versusObject[language] =
                        versusObject[language].map(function (productObject, index, allProducts) {
                            if (productObject.id === currentProduct.id && currentProduct.cats.indexOf('Device') > -1) { /* OPT-92120 */
                                productObject['productDetails'] = {
                                    id: productDetails.id || '',
                                    brand: productDetails.brand || '',
                                    name: productDetails.name || '',
                                    price: monthlyPriceValue,
                                    isPriceMonthly: $monthlyPrice.contains('/mth').exists(),
                                    cheapestPrice: cheapestPrices[productDetails.id], /* OPT-99527 */
                                    productLabel: Insider.dom('#brand-section .react-label p.text-lightish-blue:eq(0)')
                                        .text().replace(' PER ', '/').replace('MONTH', 'MTH') /* OPT-130650 */
                                };
                            }

                            /* OPT-99527 START */
                            var previousProduct = allProducts[index - 1] || {};

                            if (previousProduct.name === productObject.name) {
                                delete previousProduct.productDetails.id;
                            }
                            /* OPT-99527 END */

                            return productObject;
                        });

                    versusObject[language] = versusObject[language].slice(-2); /* OPT-128348 */

                    self.setStoreData(cheapestPricesStorageName, cheapestPrices);
                    self.setStoreData(versusStorageName, versusObject); /* OPT-128348 */
                }
            }
        }, 300);
    };

    /* OPT-99527 START */
    self.setStoreData = function (storageName, storageData) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: 30
        });

        Insider.storage.cookie.set({
            name: storageName,
            value: storageData,
            domain: 'maxis.com.my',
            path: '/',
            expires: 30
        });
    };
    /* OPT-99527 END */

    self.setSlickSlider = function () {
        if (Insider.systemRules.call('isOnMainPage')) {
            self.getDefaultDevices(); /* OPT-89599 */

            if (versusObject[language] && !Insider.fns.isEmptyArray(defaultSliderProducts)) {
                lastVisitedTwoProducts = versusObject[language].filter(function (productObject) {
                    var product = (productObject || {});
                    /* OPT-130650 START */
                    var notWantedProducts = [
                        'iphone-14-pro',
                        '100014745001',
                        'y36-5g',
                        '100014743001',
                        '100014746001'
                    ];

                    return (product.cats || []).indexOf('Device') > -1 && ((product.productDetails || {}).id || 0) &&
                        notWantedProducts.indexOf((product.productDetails || {} || 0).id) === -1;
                }).slice(-2);
                /* OPT-130650 END */

                if (!Insider.fns.isEmptyArray(lastVisitedTwoProducts) && lastVisitedTwoProducts.length > 1) { /* OPT-127212 */
                    isCampaignEligible = true;
                    Insider.__external.isSlidesSorted88733 = true;

                    !isControlGroup && !isSlidesSorted &&
                    Insider.fns.onElementLoaded(selectors.slickSlide, function () {
                        lastVisitedTwoProducts.forEach(function (product) {
                            self.sortSlides(selectors.slickSlide, product, false);
                            self.sortSlides(selectors.cloneSlide, product, true);
                        });

                        self.changeTitle(); /* OPT-91151 */
                    }).listen();
                }
            }
        }
    };

    /* OPT-89599 START */
    self.getDefaultDevices = function () {
        Insider.dom(selectors.defaultDevices).accessNodes(function (device) {
            defaultSliderProducts.push((device.innerText || '').trim().replace(/\n\n/g, ' ').toLowerCase());
        });

        /* OPT-127212 START */
        var nameWizards = {
            'lg 55” 4k smart tv with ai thinkq': 'lg 55\" 4k uhd smart tv with ai thinq'
        };

        defaultSliderProducts = defaultSliderProducts.map(function (product) {
            return nameWizards[product] ? nameWizards[product] : product;
        });
        /* OPT-127212 END */
    };

    self.sortSlides = function (slideType, product, isClone) {
        var slides = [];
        var cloneSlideOrder = 3;
        var defaultProductIndex = -1;
        var isDefaultProduct = defaultSliderProducts.indexOf(decodeURI(product.name).toLowerCase()) > -1;

        if (!isDesktop) {
            cloneSlideOrder = (window.innerWidth > window.innerHeight) ? 2 : 1;
        }

        slides = Insider.dom(slideType).nodes;

        isClone && slides.splice(0, cloneSlideOrder);

        if (isDefaultProduct) {
            var productDetails = (product || {}).productDetails || {};
            /* OPT-127212 START */
            var nameWizards = {
                '55\" 4K UHD Smart TV with AI ThinQ': '55” 4K Smart TV with AI ThinkQ'
            };
            var searchedName = nameWizards[productDetails.name] || productDetails.name;
            /* OPT-127212 END */

            defaultProductIndex = slides.indexOf(
                Insider.dom(slideType + ' .device-name:contains(' + productDetails.brand.toUpperCase() + ')' + /* OPT-124228 */
                    ':contains(' + searchedName + '):not(:contains(' + searchedName + ' )):last' /* OPT-127212 */
                ).closest(slideType).nodes[0] || {});

            (defaultProductIndex > -1) && slides.splice(defaultProductIndex + 1);
        }

        slides.push(slides[0]);

        slides.slice(0, -1).forEach(function (slide, index) {
            Insider.dom(slide).find(' > div:last').prependTo(slides[index + 1]);
        });

        (defaultProductIndex === -1)
            ? self.changeSlideContents(slides[0], product)
            : Insider.dom(slides[0]).find('a').attr('href', (product || {}).url || '').addClass(classes.goal); /* OPT-99527 */

        if (isClone) {
            var $templateSlides = Insider.dom('.product-listing-slider .slick-cloned');
            var firstClones =
                Insider.dom('.product-listing-slider .slick-cloned').nodes.splice(0, cloneSlideOrder) || [];

            firstClones.reverse().forEach(function (node, index) {
                firstClones[index].innerHTML =
                    $templateSlides.eq($templateSlides.nodes.length - index - 1).find(' > div:last').html();
            });
        }
    };

    self.capitalizeFirstLetter = function (string) {
        return Insider.fns.isString(string) && (string[0].toUpperCase() + string.slice(1).toLowerCase() || string);
    };
    /* OPT-89599 END */

    self.changeSlideContents = function (changedSlide, product) {
        var productDetails = (product || {}).productDetails || {};
        var $changedSlide = Insider.dom(changedSlide);

        $changedSlide.find('.product-cards').addClass(classes.wrapper);
        $changedSlide.find('a').attr('href', (product || {}).url || '').addClass(classes.goal);
        $changedSlide.find('.product-image img').attr('src', (product || {}).img || '');
        $changedSlide.find('.device-name .brand').text(productDetails.brand || '');
        $changedSlide.find('.device-name .model').text(productDetails.name || '');
        $changedSlide.find('.device-plan .price').html(
            'RM<span>' + (productDetails.cheapestPrice || productDetails.price || '') + '</span>' + /* OPT-99527 */
            (productDetails.isPriceMonthly ? '/mth' : '')
        );

        /* OPT-130650 START */
        var stickerHTML =
        '<div class="sticker" style="display: flex;">' +
            '<p class="sticker-text"></p>' +
        '</div>';

        Insider.dom('.' + classes.hide).css('display', 'none');

        if (productDetails.productLabel) {
            $changedSlide.find(selectors.sticker).removeClass(classes.hide);

            if ($changedSlide.find(selectors.sticker).exists()) {
                $changedSlide.find(selectors.stickerText).text(productDetails.productLabel);
            } else {
                $changedSlide.find('.device-info').before(stickerHTML);
                $changedSlide.find(selectors.stickerText).text(productDetails.productLabel);
            }
        } else {
            $changedSlide.find('.sticker').addClass(classes.hide);
        }
        /* OPT-130650 END */
    };

    /* OPT-91151 START */
    self.changeTitle = function () {
        Insider.dom('.commerce-card-component .title').text('Devices For You');
    };
    /* OPT-91151 END */

    return self.init();
})({});
/* OPT-88733 END */