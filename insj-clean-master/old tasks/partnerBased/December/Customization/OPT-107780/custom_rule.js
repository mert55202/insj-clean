/* OPT-107780 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 617 : 616; /* OPT-107779 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var secondVariation = isMobile ? 'c134' : 'c132'; /* OPT-107779 */
    var whichVariation = variationId === secondVariation ? 'secondVariation' : 'firstVariation';
    var cartCategoriesStorageName = 'ins-cart-product-categories-opt-107780';
    var recommendedProductsData = {
        firstVariation: {
            title: '<span>Premium</span> sneakers deserve <span>fresh</span> socks',
            firstSock: {
                id: 'hy-crwwht2_wht_1',
                name: 'HYPE DC CREW SOCK 3 PACK (7-9)',
                price: 24.99,
                url: 'https://www.hypedc.com/au/products/hype-dc-crew-sock-3-pack-white-size-7-9-hy-crwwht2', /* OPT-107779 */
                img: 'https://media.hypedc.com/products/614920b2/hy-crwwht2_wht_1.jpg'
            },
            secondSock: {
                id: 'hy-crwwht3_wht_1',
                name: 'HYPE DC CREW SOCK 3 PACK (10-12)',
                price: 24.99,
                url: 'https://www.hypedc.com/au/products/hype-dc-crew-sock-3-pack-white-size-10-12-hy-crwwht3', /* OPT-107779 */
                img: 'https://media.hypedc.com/products/7847eca0/hy-crwwht3_wht_1.jpg'
            }
        },
        secondVariation: {
            title: '<span>Premium</span> sneakers deserve <span>fresh</span> socks',
            sneakerCleaner: {
                id: 'spz-001_noc_1',
                name: 'SNEAKER LAB SNEAKER PROTECTOR',
                price: 19.99,
                url: 'https://www.hypedc.com/au/products/sneaker-lab-sneaker-protector', /* OPT-107779 */
                img: 'https://media.hypedc.com/products/01efb452/spz-001_noc_1.jpg'
            }
        }
    }[whichVariation];

    var classes = {
        container: 'ins-popup-container-' + variationId,
        title: 'ins-popup-title-' + variationId,
        product: 'ins-product-container-' + variationId,
        join: 'sp-custom-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
        overlay: 'ins-overlay-' + variationId,
        productImage: 'ins-product-image-' + variationId,
        productDescriptions: 'ins-product-descriptions-' + variationId,
        productTitle: 'ins-product-title-' + variationId,
        productPrice: 'ins-product-price-' + variationId,
        goToProductButton: 'ins-go-to-product-button-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.listenCartEvents();
        self.checkoutButtonControl();
    };

    self.listenCartEvents = function () {
        Insider.eventManager.once('cart:amount:update.check:added:to:cart:' + variationId,
            Insider.fns.debounce(function () {
                setTimeout(function () {
                    self.checkDataLayer();
                }, 200);
            }, 500));

        var observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                mutation.removedNodes.forEach(function (node) {
                    if ((node || {}).nodeName === 'UL') {
                        setTimeout(function () {
                            self.checkDataLayer();
                        }, 200);
                    }
                });
            });
        });

        if (Insider.dom('.z-20.vue-portal-target').exists()) {
            observer.observe(Insider.dom('.z-20.vue-portal-target').nodes[0],
                {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        } else {
            Insider.logger.log('side cart menu not exists.');
        }
    };

    self.checkDataLayer = function () {
        var categoriesOfProductsInTheCart = Insider.storage.localStorage.get(cartCategoriesStorageName) || [];

        (window.dataLayer.slice().reverse() || []).some(function (data) {
            if (data.event === 'addToCart') {
                var categoryOfAddedProduct =
                    ((((data.ecommerce || {}).add || {}).products || [])[0] || {}).category || '';

                if (categoryOfAddedProduct.indexOf('Socks') > -1) {
                    categoryOfAddedProduct = 'Socks';
                } else if (categoryOfAddedProduct.indexOf('Sneakers') > -1) {
                    categoryOfAddedProduct = 'Sneakers';
                }

                categoriesOfProductsInTheCart.push(categoryOfAddedProduct);

                self.setStorage(cartCategoriesStorageName, categoriesOfProductsInTheCart);

                return true;
            } else if (data.event === 'removeFromCart') {
                var categoryOfRemovedProduct =
                    ((((data.ecommerce || {}).remove || {}).products || [])[0] || {}).category || '';
                var quantityOfRemovedProduct =
                    ((((data.ecommerce || {}).remove || {}).products || [])[0] || {}).quantity || 1;

                if (categoryOfRemovedProduct.indexOf('Socks') > -1) {
                    categoryOfRemovedProduct = 'Socks';
                } else if (categoryOfRemovedProduct.indexOf('Sneakers') > -1) {
                    categoryOfRemovedProduct = 'Sneakers';
                }

                while (quantityOfRemovedProduct > 0) {
                    categoriesOfProductsInTheCart.some(function (category) {
                        if (category === categoryOfRemovedProduct) {
                            categoriesOfProductsInTheCart
                                .splice(categoriesOfProductsInTheCart.indexOf(categoryOfRemovedProduct), 1);

                            return true;
                        }
                    });

                    quantityOfRemovedProduct--;
                }

                self.setStorage(cartCategoriesStorageName, categoriesOfProductsInTheCart);

                return true;
            }
        });
    };

    self.setStorage = function (storageName, storageValue) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageValue,
        });
    };

    self.checkoutButtonControl = function () {
        var eventListen = isMobile ? 'click' : 'mouseover';

        Insider.eventManager.once(eventListen + '.check:cart:products:' + variationId, '.footer .btn.w-full',
            function (event) {
                if (isMobile) {
                    event.preventDefault();
                    event.stopPropagation();
                }

                var popupDone = Insider.storage.localStorage.get('ins-pop-up-done-opt-107780') || false;

                if (!popupDone && self.checkCategoriesOfProductsInTheCart()) {
                    !Insider.campaign.isControlGroup(variationId) && self.showPopup();

                    Insider.campaign.custom.show(variationId);
                }
            }, isMobile ? true : '');
    };

    self.checkCategoriesOfProductsInTheCart = function () {
        var categoriesOfInTheCart = Insider.storage.localStorage.get(cartCategoriesStorageName) || [];
        var footwearSubcategories = ['Sneakers', 'Casual Shoes', 'Sandals', 'Slides & Sandals', 'Boots', 'Platforms',
            'Active Footwear', 'Dress Shoes'];
        var unwantedCategories = ['Shoe Care', 'Socks'];
        var isThereFootwear = categoriesOfInTheCart.some(function (category) {
            return footwearSubcategories.indexOf(category) > -1;
        });
        var isThereUnwantedCategory = categoriesOfInTheCart.some(function (category) {
            return unwantedCategories.indexOf(category) > -1;
        });

        return isThereFootwear && !isThereUnwantedCategory;
    };

    self.showPopup = function () {
        self.reset();
        self.setCSS();
        self.buildHTML();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.overlay + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.overlay + ' {' +
            'background-color: rgba(0,0,0,0.6);' +
            'display: flex;' +
            'justify-content: center;' +
            'width: 100%;' +
            'height: 100%;' +
            'position: fixed;' +
            'z-index: 9999999;' +
            'top: 0px;' +
            'left: 0px;' +
        '}' +
        selectors.container + ' {' +
            'background-color: white;' +
            'position: absolute;' +
            'width: 330px;' +
            'max-height: 500px;' +
            'top: 20%;' +
            'border: 0px none rgb(51, 51, 51);' +
            'box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 3px 1px;' +
            'background-size: cover;' +
            'justify-content: center;' +
            'padding: 25px;' +
        '}' +
        selectors.product + ' {' +
            'display: flex;' +
            'height: 150px;' +
        '}' +
        selectors.title + ' {' +
            'font-size: 28px;' +
            'margin-bottom: 25px;' +
            'text-align: center;' +
            'font-style: italic;' +
        '}' +
        selectors.productDescriptions + ' {' +
            'margin-left: 20px;' +
        '}' +
        selectors.productImage + ' {' +
            'width: 200px;' +
        '}' +
        selectors.productTitle + ' {' +
            'font-size: 13px;' +
            'line-height: 13px;' +
            'font-family: "futura-pt-bold";' +
            'margin-top: 20px;' +
        '}' +
        selectors.productPrice + ' {' +
            'font-size: 11px;' +
            'margin-top: 4px;' +
            'margin-bottom: 10px;' +
            'font-family: "futura-pt-bold";' +
        '}' +
        selectors.goToProductButton + ' {' +
            'padding: 6px 15px;' +
            'width: 125px !important;' +
            'background-color: black;' +
            'color: white;' +
            'font-size: 12px;' +
            'margin: auto;' +
            'cursor: pointer;' +
        '}' +
        selectors.title + ' span {' +
            'text-decoration: underline;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: 10px;' +
            'right: 17px;' +
            'cursor: pointer;' +
            'font-size: 26px;' +
            'font-weight: 900;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var recommendedProductsHtml = '';

        Object.values(recommendedProductsData).forEach(function (recommendedProductData, index) {
            if (index !== 0) {
                recommendedProductsHtml +=
                '<div class="' + classes.product + '">' +
                    '<div class="' + classes.productImage + '">' +
                        '<img src="' + recommendedProductData.img + '">' +
                    '</div>' +
                    '<div class="' + classes.productDescriptions + '">' +
                        '<div class="' + classes.productTitle + '">' + recommendedProductData.name + '</div>' +
                        '<div class="' + classes.productPrice + '">$' + recommendedProductData.price + '</div>' +
                        '<a href="' + recommendedProductData.url + '" class="' + classes.goToProductButton + '" ' +
                            'product-id="' + recommendedProductData.id + '">GO TO PRODUCT</a>' +
                    '</div>' +
                '</div>';
            }
        });

        var htmlText =
        '<div class="' + classes.overlay + '">' +
            '<div class="' + classes.container + ' ' + classes.join + '">' +
                '<div class="' + classes.title + '">' + recommendedProductsData.title + '</div>' +
                recommendedProductsHtml +
                '<div class="' + classes.closeButton + '">✕</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
    };

    self.sendGoal = function (goalId) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:click:' + variationId, window, function (event) {
            if (event.target === Insider.dom(selectors.closeButton).nodes[0]
                || event.target === Insider.dom(selectors.overlay).nodes[0]) {
                self.sendGoal(122); /* OPT-107779 */
                self.setStorage('ins-pop-up-done-opt-107780', true);
                self.reset();
            }
        });

        Insider.eventManager.once('click.go:to:product:' + variationId, selectors.goToProductButton, function () {
            self.sendGoal(120); /* OPT-107779 */
            self.setStorage('ins-pop-up-done-opt-107780', true);
        });
    };

    self.init();
})({});

false;
/* OPT-107780 END */