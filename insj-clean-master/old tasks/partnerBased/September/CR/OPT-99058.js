/* OPT-99058 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 799 : 797;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var showCartItems = true;
    var minimumCandidateQuantity = 1;

    var classes = {
        style: 'ins-custom-style-' + variationId,
        join: 'sp-custom-' + variationId + '-1',
        mainWrapper: 'ins-custom-bundle-wrapper-' + variationId,
        mainHeader: 'ins-main-header-' + variationId,
        mainContainer: 'ins-main-container-' + variationId,
        productWrapper: 'ins-product-wrapper-' + variationId,
        cartProductContainer: 'ins-cart-product-container-' + variationId,
        productContainer: 'ins-product-container-' + variationId,
        productImage: 'ins-product-image-' + variationId,
        cartProductImage: 'ins-cart-product-image-' + variationId,
        infoWrapper: 'ins-info-wrapper-' + variationId,
        productName: 'ins-product-name-' + variationId,
        productLink: 'ins-product-link-' + variationId,
        mobileProductLink: 'ins-mobile-product-link-' + variationId,
        cartProductName: 'ins-cart-product-name-' + variationId,
        productPriceWrapper: 'ins-price-wrapper-' + variationId,
        productPrice: 'ins-product-price-' + variationId,
        productDiscount: 'ins-product-discount-' + variationId,
        productCheckboxWrapper: 'ins-product-checkbox-wrapper-' + variationId,
        productCheckbox: 'ins-product-checkbox-' + variationId,
        addToCartContainer: 'ins-add-to-cart-container-' + variationId,
        addToCartInfoContainer: 'ins-add-to-cart-info-container-' + variationId,
        addToCartInfoText: 'ins-add-to-cart-info-' + variationId,
        addToCartHeader: 'ins-add-to-cart-header-' + variationId,
        addToCartPriceWrapper: 'ins-add-to-cart-price-wrapper-' + variationId,
        addToCartPrice: 'ins-add-to-cart-price-' + variationId,
        addToCartButton: 'ins-add-to-cart-button-' + variationId,
        addToCartPassive: 'ins-passive-button-' + variationId,
        plusIconContainer: 'ins-plus-icon-container-' + variationId,
        plusIconBorder: 'ins-plus-icon-border-' + variationId,
        plusIcon: 'ins-plus-icon-' + variationId,
        informationIcon: 'ins-info-icon-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    selectors.appendSelector = '.basket__body';

    var contentConfig = {
        mainHeaderText: 'Tamamlayıcı Ürünler',
        addToCartHeader: 'Toplam Fiyat',
        addToCartButtonText: 'Sepete Ekle',
        currency: '₺',
        addToCartInfoText: 'Seçili ürünler sepetinize eklenecektir!',
        addingItemsText: 'Ürünler ekleniyor!'
    };

    var bundleItems = [
        {
            id: '22313',
            name: 'Porland Animals Kahvaltı ve Sunum Seti - 18 Parça',
            originalPrice: 799.9,
            price: 799.9,
            img: 'https://evidea.akinoncdn.com/products/2021/09/21/66471/747ac988-efda-4315-82f6-46386c8fa792.jpg',
            url: 'https://www.evidea.com/mutfak/porland-animals-kahvalti-ve-sunum-seti-18-parca-Pmgg009/',
        },
        {
            id: '26888',
            name: 'Akın Lüx Kollu Sandalye - Beyaz',
            originalPrice: 479.9,
            price: 431.91,
            img: 'https://evidea.akinoncdn.com/products/2022/02/12/73246/03b3df22-e524-4049-b2d6-0ff495bdc9ce.jpg',
            url: 'https://www.evidea.com/tamamlayici-mobilya/akin-lux-kollu-sandalye-beyaz-Pakn029/',
        },
        {
            id: '16473',
            name: 'Akın Lüx Modern Metal Sandalye - Siyah',
            originalPrice: 799.9,
            price: 719.91,
            img: 'https://evidea.akinoncdn.com/products/2021/01/22/53542/37e21fe8-cb1b-4843-979f-80cb121fac8d.jpg',
            url: 'https://www.evidea.com/tamamlayici-mobilya/akin-lux-modern-metal-sandalye-siyah-Pakn016/',
        }
    ];

    var cartItems = [];

    self.init = function () {
        self.reset();
        self.getCartItems();

        if (self.mergeCartAndBundle() >= minimumCandidateQuantity) {
            self.buildCSS();
            self.buildHTML();
            self.setCartInformation();
            self.setEvents();

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = function () {
        Insider.dom(selectors.mainWrapper + ', ' + selectors.style).remove();
    };

    self.getCartItems = function () {
        Insider.systemRules.call('getPaidProducts').forEach(function (item) {
            var itemInformation = {
                id: item.id,
                name: decodeURIComponent(item.name),
                originalPrice: item.originalPrice,
                price: item.price,
                img: item.img,
                url: item.url,
                isCartItem: true
            };

            cartItems.push(itemInformation);
        });
    };

    self.mergeCartAndBundle = function () {
        bundleItems = bundleItems.filter(function (bundleItem) {
            return !cartItems.some(function (cartItem) {
                return cartItem.id === bundleItem.id;
            });
        });

        var candidateLenght = bundleItems.length;

        showCartItems && (bundleItems = cartItems.concat(bundleItems).slice(0, 4));

        return candidateLenght;
    };

    self.buildCSS = function () {
        var styleText =
        selectors.mainContainer + ' {' +
            'display:flex;' +
            'margin: auto;' +
            'flex-wrap: wrap;' +
            'justify-content: center;' +
            (isMobile ?
                'flex-direction: column;' +
                'width: 90%;' +
                'align-content: center;' :
                'max-width: 90%;') +
        '}' +
        selectors.productWrapper + ' {' +
            'display: flex;' +
            'justify-content: space-evenly;' +
            'margin-bottom: 1rem;' +
            (isMobile ?
                'flex-direction: column;' +
                'margin: 0 auto;' :
                'height: 300px;') +
        '}' +
        selectors.infoWrapper + ' {' +
            'text-align:center;' +
            (isMobile ?
                'width: 55%;' +
                'margin: 10px;' +
                'border-right: 1px solid #e6e6e6;' :
                'margin-top: 8px;') +
        '}' +
        selectors.cartProductContainer + ' ' + selectors.infoWrapper + ' {' +
            'width: 60%;' +
            'border: none !important;' +
        '}' +
        selectors.productContainer + ' {' +
            'border-radius: 6px;' +
            'display: flex;' +
        (isMobile ?
            'justify-content: center;' :
            'position: relative;' +
            'width: 180px;' +
            'border: 1px solid #e6e6e6;' +
            'padding: 20px;' +
            'flex-direction: column;') +
            'align-items: center;' +
        '}' +
        selectors.productName + ' {' +
            'color: #383838;' +
            'text-align: left;' +
            'font-weight: 400;' +
            'cursor: pointer;' +
            'font-size: ' + (isMobile ? '14px;' : '12px;') +
            'padding-right: ' + (isMobile ? '10px' : '0;') +
        '}' +
        selectors.cartProductName + ' {' +
            'font-size: ' + (isMobile ? '12px !important;' : '14px !important;') +
            'font-weight: ' + (isMobile ? '400 !important;' : '500 !important;') +
        '}' +
        selectors.cartProductImage + ' {' +
            'width: ' + (isMobile ? '60px !important;' : '120px !important;') +
            'height: ' + (isMobile ? '60px !important;' : '120px !important;') +
        '}' +
        selectors.productImage + ' {' +
            'width: ' + (isMobile ? '80px;' : '100px;') +
            'height: ' + (isMobile ? '80px;' : '100px;') +
            (isMobile ? 'margin: 5px 0;' : 'border-radius: 6px;') +
            'background-size: 100%;' +
            'background-position: center;' +
            'background-repeat: no-repeat;' +
        '}' +
        selectors.productPriceWrapper + ' {' +
            'display: flex;' +
            (isMobile ?
                'justify-content: flex-start;' +
                'column-gap: 10px;' :
                'margin-top: 0.2rem;' +
                'justify-content: space-around;') +
        '}' +
        selectors.productPrice + ' {' +
        'font-size: ' + (isMobile ? '16px;' : '18px;') +
            'font-weight: 600;' +
            'letter-spacing: 0;' +
        '}' +
        selectors.cartProductContainer + ' {' +
            'justify-content: center !important;' +
        '}' +
        selectors.cartProductContainer + ' ' + selectors.productPrice + ' {' +
            'font-weight: 500 !important;' +
        '}' +
        selectors.productDiscount + ' {' +
            'font-size: ' + (isMobile ? '14px;' : '16px;') +
            'color: #9b9b9b!important;' +
            'letter-spacing: 0;' +
            'text-decoration: line-through !important;' +
        '}' +
        selectors.addToCartContainer + ' {' +
            'width: 320px;' +
            'display: flex;' +
            'flex-direction: ' + (isMobile ? 'row;' : 'column;') +
            'justify-content: space-evenly;' +
            'align-items: center;' +
            'border-radius: 6px;' +
            'height: ' + (isMobile ? 'max-content;' : '300px;') +
            (isMobile ?
                'border: none;' +
                'margin: 1rem auto;' +
                'max-width: 100vw' :
                'border: 1px solid #e6e6e6;' +
                'margin-left: 2em;') +
        '}' +
        selectors.addToCartButton + ' {' +
            'background-color: #f60;' +
            'text-align: center;' +
            'color: white;' +
            'max-height: fit-content;' +
            'cursor: pointer;' +
            'padding: 1rem 1.5rem;' +
            'border-radius: 3px!important;' +
            'margin-top: ' + (isMobile ? '0;' : '1rem;') +
            'line-height: ' + (isMobile ? '1.5;' : '1;') +
            'font-weight: ' + (isMobile ? '500;' : '400;') +
            'font-size: ' + (isMobile ? '0.8rem;' : '1rem;') +
            'width: ' + (isMobile ? '50%;' : '70%;') +
        '}' +
        selectors.addToCartInfoContainer + ' {' +
            'width: 90%;' +
            'background-color: #e3f5fb;' +
            'display: flex;' +
            'justify-content: center;' +
            'color: #00899b;' +
            'margin: 0 auto;' +
            'padding: 1rem;' +
            'border-radius: 6px;' +
        '}' +
        selectors.addToCartInfoText + ' {' +
            'text-align: center;' +
            'width: 70%;' +
            'font-size: 14px;' +
            'margin: 0 10px;' +
        '}' +
        selectors.plusIconContainer + ' {' +
            'margin: 0.5rem !important;' +
            'display: flex;' +
            'align-items: center !important;' +
            'justify-content: center !important;' +
        '}' +
        selectors.plusIconBorder + ' {' +
            'width: ' + (isMobile ? '32px;' : '40px;') +
            'height: ' + (isMobile ? '32px;' : '40px;') +
            'overflow: hidden;' +
            'border: 1px solid #383838;' +
            'border-radius: 50% !important;' +
            'opacity: .5;' +
        '}' +
        selectors.plusIcon + ' {' +
            'color: #383838;' +
            'text-align: center;' +

        '}' +
        selectors.plusIcon + ':before {' +
            'content: "+";' +
            'font-weight: 300;' +
            'display: block;' +
            (isMobile ?
                'width: 31px !important;' +
                'background-color: #000000;' +
                'color: #FFF;' +
                'font-size: 1.3rem;' +
                'line-height: 32px;' :
                'width: 38px !important;' +
                'font-size: 1.8rem;' +
                'line-height: 40px;') +
        '}' +
        selectors.addToCartPassive + ' {' +
            'background-color: rgb(221, 221, 221) !important;' +
            'pointer-events: none;' +
        '}' +
        selectors.productCheckboxWrapper + ' {' +
            'display: flex;' +
            (isMobile ?
                'margin-right: 10px;' +
                'justify-content: flex-start;' :
                'position: absolute;' +
                'left: 0;' +
                'right: 0;' +
                'bottom: 10%;' +
                'justify-content: center;') +
        '}' +
        selectors.productCheckbox + ' {' +
            'width: 10px !important;' +
            'height: 10px !important;' +
            'align-self: center;' +
        '}' +
        selectors.productCheckbox + ':before {' +
            'color: transparent !important;' +
            'border-radius: 3px !important;' +
            'border: 2px solid black !important;' +
            'left: -4px;' +
            'padding: ' + (isMobile ? '3px 4px !important;' : '1px 4px !important;') +
            'font-size: ' + (isMobile ? '5px !important;' : '12px !important;') +
        '}' +
        selectors.productCheckbox + ':after {' +
            'top: ' + (isMobile ? '0 !important;' : '3px !important;') +
            'left: ' + (isMobile ? '-1px !important;' : '2px !important;') +
        '}' +
        (isMobile ?
            selectors.productCheckbox + ':checked:after {' +
                'color: #fa6400 !important;' +
            '}' +
            selectors.productCheckbox + ':checked:before {' +
                'border: 2px solid #fa6400 !important;' +
            '}' : ''
        ) +
        selectors.addToCartPriceWrapper + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'font-weight: 600;' +
        '}' +
        selectors.informationIcon + ' {' +
            'background-image: url(https://image.useinsider.com/inshoppingcart/defaultImageLibrary/icons8-info-67%20%281%29-1663248568.png);' +
            'width: 30px;' +
            'height: 30px;' +
            'background-size: contain;' +
            'background-repeat: no-repeat;' +
            'background-position: center;' +
        '}' +
        selectors.mainHeader + ' {' +
            'font-weight: 600;' +
            'font-size: 1.3rem;' +
            'margin: 2% 5%;' +
        '}' +
        (isMobile ?
            selectors.productContainer + ':not(' + selectors.cartProductContainer + ') {' +
                'border-bottom: 1px solid #e6e6e6;' +
                'border-radius: 0;' +
                'padding: 5px;' +
                'justify-content: space-between !important;' +
            '}' +
            selectors.mobileProductLink + ':before {' +
                'content: "";' +
                'font-family: icomoon!important;' +
            '}' : '');

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var htmlText = '';

        if (isMobile) {
            htmlText =
            '<div class="' + classes.mainWrapper + '">' +
                '<div class="' + classes.mainHeader + '">' + contentConfig.mainHeaderText + '</div>' +
                '<div class="' + classes.mainContainer + '">' +
                    '<div class="' + classes.productWrapper + '">' +
                        self.generateBundleHTML() +
                    '</div>' +
                    '<div class="' + classes.addToCartContainer + '">' +
                        '<div class="' + classes.addToCartPriceWrapper + '">' +
                            '<div class="' + classes.addToCartHeader + '">' + contentConfig.addToCartHeader + '</div>' +
                            '<div class="' + classes.addToCartPrice + '"></div>' +
                        '</div>' +
                        '<div class="' + classes.addToCartButton + ' ' + classes.join + '"></div>' +
                    '</div>' +
                '</div>' +
            '</div>';
        } else {
            htmlText =
            '<div class="' + classes.mainWrapper + '">' +
                '<div class="' + classes.mainHeader + '">' + contentConfig.mainHeaderText + '</div>' +
                '<div class="' + classes.mainContainer + '">' +
                    '<div class="' + classes.productWrapper + '">' +
                        self.generateBundleHTML() +
                    '</div>' +
                    '<div class="' + classes.addToCartContainer + '">' +
                        '<div class="' + classes.addToCartInfoContainer + '">' +
                            '<span class="' + classes.informationIcon + '"></span>' +
                            '<div class="' + classes.addToCartInfoText + '">' +
                                contentConfig.addToCartInfoText +
                            '</div>' +
                        '</div>' +
                        '<div class="' + classes.addToCartPriceWrapper + '">' +
                            '<div class="' + classes.addToCartHeader + '">' + contentConfig.addToCartHeader + '</div>' +
                            '<div class="' + classes.addToCartPrice + '"></div>' +
                        '</div>' +
                        '<div class="' + classes.addToCartButton + ' ' + classes.join + '"></div>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }

        Insider.dom(selectors.appendSelector).after(htmlText);

        isMobile ?
            Insider.dom(selectors.plusIconContainer + ':not(:last)').remove() :
            Insider.dom(selectors.plusIconContainer + ':last').remove();
    };

    self.generateBundleHTML = function () {
        var bundleHTML = bundleItems.map(function (item) {
            var hasDiscount = item.originalPrice !== item.price;
            var itemHTML = '';

            if (isMobile) {
                itemHTML =
                '<div class="' + (item.isCartItem ? classes.cartProductContainer : '') +
                    ' ' + classes.productContainer + '">' +
                    (!item.isCartItem ?
                        '<div class="' + classes.productCheckboxWrapper + '">' +
                            '<input type="checkbox" class="' + classes.productCheckbox + ' ' + classes.join +
                                '" data-product-id="' + item.id + '" checked />' +
                        '</div>' : '') +
                    '<div class="' + classes.productImage +
                        (item.isCartItem ? ' ' + classes.cartProductImage : '') + '"' +
                        'style="background-image: url(' + item.img + ');">' +
                    '</div>' +
                    '<div class="' + classes.infoWrapper + '">' +
                        '<div class="' + classes.productName +
                            (item.isCartItem ? ' ' + classes.cartProductName : '') + '">'
                                + item.name +
                        '</div>' +
                        '<div class="' + classes.productPriceWrapper + '">' +
                            (hasDiscount ?
                                '<div class="' + classes.productDiscount + '">' +
                                    item.originalPrice + ' ' + contentConfig.currency +
                                '</div>' +
                                '<div class="' + classes.productPrice + '">' +
                                    item.price + ' ' + contentConfig.currency +
                                '</div>' :
                                '<div class="' + classes.productPrice + '">' +
                                    item.price + ' ' + contentConfig.currency +
                                '</div>') +
                        '</div>' +
                    '</div>' +
                    (!item.isCartItem ?
                        '<span class="' + classes.mobileProductLink + ' ' + classes.join +
                            '" data-target="' + item.url + '"></span>' : '') +
                '</div>' +
                (item.isCartItem ? '<div class="' + classes.plusIconContainer + '">' +
                    '<div class="' + classes.plusIconBorder + '">' +
                        '<div class="' + classes.plusIcon + '"></div>' +
                    '</div>' +
                '</div>' : '');
            } else {
                itemHTML =
                '<div class="' + classes.productContainer + '">' +
                    '<div class="' + classes.productImage +
                        (item.isCartItem ? ' ' + classes.cartProductImage : '') + '"' +
                        'style="background-image: url(' + item.img + ');">' +
                    '</div>' +
                    '<div class="' + classes.infoWrapper + '">' +
                        '<div class="' + classes.productName + ' ' + classes.join + ' ' + classes.productLink +
                            (item.isCartItem ? ' ' + classes.cartProductName : '') + '" data-target="' + item.url + '">'
                                + item.name +
                        '</div>' +
                        '<div class="' + classes.productPriceWrapper + '">' +
                            (hasDiscount ?
                                '<div class="' + classes.productDiscount + '">' +
                                    item.originalPrice + ' ' + contentConfig.currency +
                                '</div>' +
                                '<div class="' + classes.productPrice + '">' +
                                    item.price + ' ' + contentConfig.currency +
                                '</div>' :
                                '<div class="' + classes.productPrice + '">' +
                                    item.price + ' ' + contentConfig.currency +
                                '</div>') +
                        '</div>' +
                        (!item.isCartItem ?
                            '<div class="' + classes.productCheckboxWrapper + '">' +
                                '<input type="checkbox" class="' + classes.productCheckbox + ' ' + classes.join +
                                    '" data-product-id="' + item.id + '" checked />' +
                            '</div>' : '') +
                    '</div>' +
                '</div>' +
                '<div class="' + classes.plusIconContainer + '">' +
                    '<div class="' + classes.plusIconBorder + '">' +
                        '<div class="' + classes.plusIcon + '"></div>' +
                    '</div>' +
                '</div>';
            }

            return itemHTML;
        }).join('');

        return bundleHTML;
    };

    self.setCartInformation = function () {
        var totalAmount = showCartItems ? parseFloat(Insider.systemRules.call('getTotalCartAmount')) : 0;
        var newQuantity = 0;

        Insider.dom(selectors.productContainer).accessNodes(function (product) {
            if (Insider.dom(product).find(selectors.productCheckbox + ':checked').exists()) {
                var productPrice = parseFloat(Insider.dom(product).find(selectors.productPrice).text().split(' ')[0]);

                totalAmount += parseFloat(productPrice);
                newQuantity += 1;
            }
        });

        Insider.dom(selectors.addToCartPrice).text(totalAmount.toFixed(2) + ' ' + contentConfig.currency);
        Insider.dom(selectors.addToCartButton).
            text(contentConfig.addToCartButtonText + ' ' + '( ' + newQuantity + ' )');

        !newQuantity ?
            Insider.dom(selectors.addToCartButton).addClass(classes.addToCartPassive) :
            Insider.dom(selectors.addToCartButton).removeClass(classes.addToCartPassive);
    };

    self.setEvents = function () {
        var eventToListen = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(eventToListen + '.ins:checkbox:engage:' + variationId, selectors.productCheckbox,
            function () {
                setTimeout(self.setCartInformation, 10);
            }
        );

        Insider.eventManager.once(eventToListen + '.ins:add:bundle:to:cart' + variationId, selectors.addToCartButton,
            function () {
                var itemIDList = self.getItemsToBeAdded();
                var timeout = 0;
                var successfulRequestCount = 0;

                Insider.dom(selectors.addToCartButton).addClass(classes.addToCartPassive);
                Insider.dom(selectors.addToCartButton).text(contentConfig.addingItemsText);

                itemIDList.forEach(function (itemID) {
                    setTimeout(function () {
                        Insider.request.post({
                            url: '/baskets/basket/',
                            headers: {
                                'Accept': 'application/json, text/javascript, */*; q=0.01',
                                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                                'x-requested-with': 'XMLHttpRequest',
                                'x-csrftoken': Insider.dom((window.GLOBALS || {}).csrf_token || '').val() || ''
                            },
                            data: 'product=' + itemID + '&quantity=1',
                            success: function () {
                                successfulRequestCount += 1;

                                (successfulRequestCount === itemIDList.length) && document.location.reload();
                            }
                        });
                    }, timeout);

                    timeout += 150;
                });
            }
        );

        Insider.eventManager.once(eventToListen + '.ins:direct:to:product' + variationId,
            selectors.mobileProductLink + ', ' + selectors.productLink, function (event) {
                setTimeout(function () {
                    window.location.href = Insider.dom(event.target).data('target');
                }, 300);
            });
    };

    self.getItemsToBeAdded = function () {
        var itemIDList = [];

        Insider.dom(selectors.productCheckbox + ':checked').accessNodes(function (productCheckbox) {
            itemIDList.push(Insider.dom(productCheckbox).data('product-id'));
        });

        return itemIDList;
    };

    !Insider.campaign.isControlGroup(variationId) &&
        Insider.fns.onElementLoaded(selectors.appendSelector, function () {
            setTimeout(self.init, 3000);
        }).listen();
})({});

false;
/* OPT-99058 END */