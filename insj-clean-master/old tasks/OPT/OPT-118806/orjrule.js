var wishListStorageName = 'ins-wish-list';
var wishList = JSON.parse(spApi.storageData(wishListStorageName) || '[]');

var deleteWishList = function () {
    sQuery('.myaccount_wish_list .icon-delete').off('click.insDeleteWish').on('click.insDeleteWish',
        function () {
            var productId = spApi.getParameterFromUrl(sQuery(this).parent().attr('href'), 'productCode');

            wishList = wishList.filter(function (value) {
                return value !== productId;
            });

            spApi.storageData(wishListStorageName, wishList);
        });
};

deleteWishList();

spApi.setRecommendationEngine = function (products, variationId) {
    var self = {};
    var wrapperSelector = '.ins-preview-wrapper-' + variationId;
    var wishListIconSelector = '.wishlist-icon';
    var wishListAddedClass = 'icon-icon_added-wishlist';
    var bagPopUpSelector = '.ins-bag-popup';
    var cartButtonSelector = '.ins-cart-button';
    var bagSelector = '.icon-shopping-bag';
    var loadingClass = 'buy-loading icon-spin5';
    var cartAddedClass = 'ins-added';
    var disabledClass = 'ins-disabled';
    var popUpTimeout;

    self.init = function () {
        products.forEach(function (item) {
            var productElement = sQuery(wrapperSelector + ' .ins-product-box[href="' +
                item.url + '"]').parents('.ins-selectable-element');

            self.addWishListClass(item, productElement);
            self.setEvent(productElement, item);
            self.setProductAttribute(item, productElement);
            self.setStars(item, productElement);
        });

        self.setAddToCartProperties();
    };

    self.addWishListClass = function (item, productElement) {
        if (sQuery.inArray(item.item_id, wishList) > -1) {
            productElement.find(wishListIconSelector).removeClass('icon-icon_wishlist').addClass(wishListAddedClass);
        }

        if (typeof navigator === 'object' &&
            navigator.userAgent !== undefined &&
            navigator.userAgent.toLowerCase().indexOf('android') > -1) {
            sQuery('.ins-mobile-web-smart-recommender-box-item .like').addClass('ins-android');
        }
    };

    self.setEvent = function (productElement, item) {
        sQuery(document).on('mouseup', wrapperSelector + ' .green-btn:visible', function () {
            setTimeout(function () {
                if (productElement.find(wishListIconSelector).hasClass(wishListAddedClass) &&
                    sQuery.inArray(item.item_id, wishList) < 0) {
                    wishList.push(item.item_id);

                    spApi.storageData(wishListStorageName, wishList);
                }
            }, 1000);
        });
    };

    self.setAddToCartProperties = function () {
        sQuery(cartButtonSelector).on('click', function () {
            clearInterval(popUpTimeout);

            sQuery(bagPopUpSelector).remove();

            sQuery(bagSelector, this).addClass(loadingClass + ' ' + cartAddedClass);
            Insider.dom(cartButtonSelector + ' i:not(.buy-loading)').parents(cartButtonSelector) /* OPT-58242 */
                .addClass(disabledClass);

            self.setAddedToCartProperties();
        });
    };

    self.setAddedToCartProperties = function () {
        spApi.listenAjaxRequest(function (url, response) {
            if (url.indexOf('add?productCodePost') > -1 && response.indexOf('myBasket') > -1) {
                sQuery(bagSelector).removeClass(loadingClass);
                sQuery(cartButtonSelector).removeClass(disabledClass);

                if (!sQuery(bagPopUpSelector).exists()) {
                    self.buildInfoPopUp();

                    sQuery(bagSelector).removeClass(cartAddedClass);
                }

                popUpTimeout = setTimeout(function () {
                    sQuery(bagPopUpSelector).remove();
                }, 2000);
            }
        });
    };

    self.buildInfoPopUp = function () {
        var popupText = spApi.isMobileBrowser() ? '(Các) Sản phẩm cho vào giỏ hàng' : '(Các) Sản phẩm cho vào giỏ hàng'; /* OPT-22547 START - END */

        sQuery('.ins-added').after(
            '<div class="ins-bag-popup">' +
            '<div class="ins-body">' +
            '<div class="ins-number">1</div>' +
            '<div class="ins-text">' + popupText + '</div>' +
            '</div>' +
            '<div class="ins-footer"><a href="/checkoutstepone">Thanh toán</a></div>' +
            '</div>'
        );
    };

    self.setProductAttribute = function (item, productElement) {
        /* OPT-17494 START */
        if (item.product_attributes.product_promotion) {
            productElement.find('.ins-promotion-tag').text(item.product_attributes.product_promotion).show();
        } else {
            productElement.find('.ins-description-box').attr('style', 'margin-top: 51px');
        }

        if (item.product_attributes.seasonal_promotions !== undefined &&
            item.product_attributes.seasonal_promotions !== '' &&
            item.product_attributes.seasonal_promotions.split('/').length > 4) {
            productElement.find('.ins-exclusive-sale').attr('src', item.product_attributes.seasonal_promotions)
                .show();
        }

        if (item.product_attributes.product_stars >= 0) {
            productElement.find('.ins-stars span').text('(' + item.product_attributes.product_number_of_review + ')')
                .parent().show();
        }

        if (item.product_attributes.product_stars === 0) {
            productElement.find('.ins-stars').remove();
        }
        /* OPT-17494 END */

        if (item.item_id) {
            productElement.find('.like a').attr('data-code', item.item_id);
        }
    };

    /* OPT-16966 start */
    self.setStars = function (item, productElement) {
        var starCount = item.product_attributes.product_stars;

        sQuery('.ins-stars i', productElement).each(function (index, element) {
            if (index >= starCount) {
                sQuery(element).removeClass('icon-star01').addClass('icon-star02');
            }
        });
    };
    /* OPT-16966 end*/

    self.init();
};
true;