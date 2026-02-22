/* OPT-129268 START */
(function (self) {
    'use strict'; /* OPT-131384 */

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 122 : 123;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var lastCartItemsStorageName = 'ins-last-three-cart-items-' + variationId;
    var lastCartItems = (Insider.storageAccessor.cartProductList().productList || []).slice(0, 3);
    var lastThreeItemsInCart = (Insider.storage.localStorage.get(lastCartItemsStorageName) || []);

    var classes = {
        customWrapper: 'ins-custom-wrapper-' + variationId,
        title: 'ins-title-' + variationId,
        productsContainer: 'ins-products-container-' + variationId,
        productBox: 'ins-product-box-' + variationId,
        productImage: 'ins-product-image-' + variationId,
        productInfo: 'ins-product-info-' + variationId,
        productName: 'ins-product-name-' + variationId,
        productPrice: 'ins-product-price-' + variationId,
        style: 'ins-custom-style-' + variationId,
        join: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        cartAppendLocation: '#list_upper:last'
    });

    var campaignTitle = '前回カートに入れた商品';

    self.init = function () {
        if (variationId) {
            self.updateLastCartItems();

            if (Insider.systemRules.call('isOnCartPage') && lastCartItems.length === 0
                && lastThreeItemsInCart.length > 0) {
                Insider.fns.onElementLoaded(selectors.cartAppendLocation, function () {
                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.reset();
                        self.setCss();
                        self.buildHtml();
                    }

                    Insider.campaign.custom.show(variationId);
                }).listen();
            }
        }
    };

    self.updateLastCartItems = function () {
        lastCartItems.forEach(function (cartItem) {
            var index = lastThreeItemsInCart.findIndex(function (product) {
                return product.id === cartItem.id;
            });

            if (index === -1) {
                lastThreeItemsInCart.push(cartItem);
            }
        });

        lastThreeItemsInCart = lastThreeItemsInCart.slice(-3);

        Insider.storage.localStorage.set({
            name: lastCartItemsStorageName,
            value: lastThreeItemsInCart,
            expires: Insider.dateHelper.addDay(365)
        });
    };

    self.reset = function () {
        Insider.dom(selectors.customWrapper + ', ' + selectors.style).remove();
    };

    self.setCss = function () {
        var style =
        selectors.customWrapper + ' {' +
            'width: 100%;' +
            'padding: 26px 0;' +
            'border-bottom: 1px solid #ccc;' + /* OPT-131384 */
        '}' +
        selectors.title + ' {' +
            'text-align: center;' +
            'font-size: 18px;' +
            'margin-bottom: 40px;' +
        '}' +
        selectors.productsContainer + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: space-evenly;' +
            'gap: 10px;' +
            'flex-direction:' + (isDesktop ? 'row;' : 'column;' ) +
        '}' +
        selectors.productBox + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'height: 150px;' +
            (isDesktop ? 'width: 33%;' : '') +
        '}' +
        selectors.productImage + ' {' +
            'height: 100%;' +
            'margin-right: 8px;' +
        '}' +
        selectors.productInfo + ' {' +
            'text-align: center;' +
            (!isDesktop ? 'width: 116px;' : '') +
        '}' +
        selectors.productName + ' {' +
            'text-align: center;' +
            'text-decoration: underline;' +
            'color: #000000;' +
        '}' +
        selectors.productPrice + ' {' +
            'text-align: center;' +
            'color: red;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var html =
        '<div class="' + classes.customWrapper + '">' +
            '<div class="' + classes.title + '">' + campaignTitle + '</div>' +
            '<div class="' + classes.productsContainer + '">' + self.buildInnerHtml() + '</div>' +
        '</div>';

        Insider.dom(selectors.cartAppendLocation).after(html);
    };

    self.buildInnerHtml = function () {
        var innerHtml = '';

        lastThreeItemsInCart.forEach(function (product) {
            innerHtml +=
            '<div class="' + classes.productBox + '">' +
                '<img class="' + classes.productImage + '" src="' + (product.img || '') + '" alt="">' +
                '<div class="' + classes.productInfo + '">' +
                    '<a class="' + classes.productName + ' ' + classes.join + '" href="' + (product.url || '') + '">' +
                        decodeURIComponent(product.name || '') +
                    '</a>' +
                    '<div class="' + classes.productPrice + '">&yen;&nbsp;' + (product.price || '') + '</div>' +
                '</div>' +
            '</div>';
        });

        return innerHtml;
    };

    self.init();
})({});

false;
/* OPT-129268 END */