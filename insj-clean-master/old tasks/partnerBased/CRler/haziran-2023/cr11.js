/* OPT-116588 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var isDesktop = Insider.browser.isDesktop();
    var platform = Insider.browser.getPlatform();
    var builderId = {
        web: 2156,
        mobile: 2157,
        tablet: 2158
    }[platform];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-last-added-five-start-product-116588';
    var isStarReviewExists = Insider.dom('.user-content .list-star').exists();

    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-pop-up-wrapper-' + variationId,
        image: 'ins-pop-up-image-' + variationId,
        productInfoContainer: 'ins-product-info-container-' + variationId,
        firstInfoText: 'ins-first-info-text-' + variationId,
        productName: 'ins-product-name-' + variationId,
        secondInfoText: 'ins-second-info-text-' + variationId,
        userInfoContainer: 'ins-user-info-container-' + variationId,
        productReviewContainer: 'ins-product-review-container-' + variationId,
        reviewInfoText: 'ins-review-info-text-' + variationId,
        starContainer: 'ins-star-container-' + variationId,
        rating: 'ins-rating-' + variationId,
        review: 'ins-review-' + variationId,
        userCommentContainer: 'ins-comment-container-' + variationId,
        userName: 'ins-user-name-' + variationId,
        userComment: 'ins-user-comment-' + variationId,
        buttonContainer: 'ins-button-container-' + variationId,
        cartPageButton: 'ins-cart-page-button-' + variationId,
        productPageButton: 'ins-product-page-button-' + variationId,
        stars: 'ins-stars-' + variationId,
        overlay: 'ins-overlay-' + variationId,
        closeButton: 'ins-close-button-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (variationId && !Insider.storage.localStorage.get('sp-camp-' + variationId)) {
            if (Insider.systemRules.call('isOnProductPage') && self.checkConditions()) {
                self.listenCartUpdateEvent();
            } else if (Insider.systemRules.call('isOnCartPage') && !isStarReviewExists && self.getFiveStarProduct()) {
                isDesktop ? self.checkExitIntent() : self.onFastScroll();
            }
        }
    };

    self.checkConditions = function () {
        var reviewCount = Number(Insider.dom('.text.text-grayscale:contains(đánh giá)').text().split(' ')[0]);
        var isFiveStarProduct = Insider.dom('.f-s-ui-44.text-primary').text().split('/')[0] === '5';

        return reviewCount > 30 && isFiveStarProduct;
    };

    self.listenCartUpdateEvent = function () {
        Insider.eventManager.once('cart:amount:update.cart:update:' + variationId, function () {
            self.saveProductInformation();
        });
    };

    self.saveProductInformation = function () {
        var userName = '';
        var userComment = '';
        var currentProduct = Insider.systemRules.call('getCurrentProduct');
        var products = Insider.storage.localStorage.get(storageName) || [];
        var productsReviewCount = Number(Insider.dom('.text.text-grayscale:contains(đánh giá)').text().split(' ')[0]);

        Insider.dom('.user-content .list-star').nodes.every(function (element) {
            if (Insider.dom(element).find('.cm-ic-star:last').hasClass('cm-ic-color-warning') &&
                    Insider.dom(element).parent().siblings('.avatar-para').text().trim().length > 20) {
                userName = Insider.dom(element).parent().siblings('.avatar-name').find('.text').text().trim();
                userComment = Insider.dom(element).parent().siblings('.avatar-para').text().trim();

                return false;
            }

            return true;
        });

        var isProductInCart = products.some(function (product) {
            return product.productId === currentProduct.id;
        });

        if (userComment.length && !isProductInCart) {
            var productDetail = {
                productId: currentProduct.id,
                productPrice: currentProduct.price,
                productName: currentProduct.name,
                userName: userName,
                userComment: userComment,
                reviewCount: productsReviewCount,
                link: window.location.origin + window.location.pathname
            };

            products.push(productDetail);

            Insider.storage.localStorage.set({
                name: storageName,
                value: products,
                expires: Insider.dateHelper.addDay(90)
            });
        }
    };

    self.getFiveStarProduct = function () {
        var fiveStarProducts = Insider.storage.localStorage.get(storageName) || [];
        var cartProductList = Insider.systemRules.call('getPaidProducts');
        var productReturned = '';

        fiveStarProducts = fiveStarProducts.sort(function (firstProduct, secondProduct) {
            if (firstProduct.productPrice > secondProduct.productPrice) {
                return -1;
            }

            return 1;
        });

        cartProductList.forEach(function (product) {
            fiveStarProducts.every(function (element) {
                if (product.productId === element.id) {
                    productReturned = element;

                    return false;
                }

                return true;
            });
        });

        return productReturned;
    };

    self.onFastScroll = function () {
        var lastOffset = Insider.dom(window).scrollTop();
        var lastDate = new Date().getTime();
        var listeningScrollDirection = 'Up';
        var isRun = false;
        var scrollEvent = 'scroll.exit:intent:' + variationId;

        Insider.eventManager.once(scrollEvent, window, function (event) {
            var delayInMs = event.timeStamp - lastDate;
            var offset = event.target.scrollingElement.scrollTop - lastOffset;
            var speedPerMs = offset / delayInMs;

            if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                isRun = true;

                Insider.eventManager.off(scrollEvent);

                Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                self.showCampaign();
            }

            lastDate = event.timeStamp;
            lastOffset = event.target.scrollingElement.scrollTop;
        });
    };

    self.checkExitIntent = function () {
        Insider.eventManager.once('mouseout.custom:exit:intent' + variationId, document,
            Insider.fns.debounce(function (event) {
                if (event.pageY - Insider.dom(window).scrollTop() <= 1) {
                    Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                    self.showCampaign();

                    Insider.eventManager.off('mouseout.custom:exit:intent' + variationId);
                }
            }), 250);
    };

    self.showCampaign = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCss();
            self.buildHTML();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style + ', ' + selectors.overlay).remove();
    };

    self.setCss = function () {
        var styleText =
        selectors.wrapper + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'z-index: 999999999;' +
            'width: 400px;' +
            'height: 440px;' +
            'transform: translate(-35%, -50%);' +
            'background: #FFFFFF;' +
            'border: 3px solid #E1E4E6;' +
            'border-radius: 49px;' +
            'display: flex;' +
            'flex-direction: column;' +
            'justify-content: center;' +
            'align-items: center;' +
            'gap: 21px;' +
        '}' +
        selectors.productInfoContainer + ' {' +
            'margin-top: 120px;' +
        '}' +
        selectors.firstInfoText + ' {' +
            'font-weight: 500;' +
            'font-size: 24px;' +
            'line-height: 32px;' +
            'text-align: center;' +
            'color: #CB1C22;' +
        '}' +
        selectors.productName + ' {' +
            'font-weight: 500;' +
            'font-size: 20px;' +
            'line-height: 28px;' +
            'text-align: center;' +
            'color: #000000;' +
        '}' +
        selectors.secondInfoText + ' {' +
            'font-weight: 400;' +
            'font-size: 16px;' +
            'line-height: 24px;' +
            'text-align: center;' +
            'color: #000000;' +
        '}' +
        selectors.reviewInfoText + ' {' +
            'font-weight: 500;' +
            'font-size: 14px;' +
            'line-height: 20px;' +
            'display: flex;' +
            'align-items: center;' +
            'text-align: right;' +
            'color: #32373D;' +
        '}' +
        selectors.rating + ' {' +
            'font-weight: 500;' +
            'font-size: 17.8794px;' +
            'line-height: 25px;' +
            'text-align: center;' +
            'color: #BD1319;' +
            'margin-top: -7px;' +
        '}' +
        selectors.review + ' {' +
            'font-weight: 400;' +
            'font-size: 10.7276px;' +
            'line-height: 14px;' +
            'text-align: center;' +
            'color: #6A737A;' +
        '}' +
        selectors.userName + ' {' +
            'font-weight: 500;' +
            'font-size: 14px;' +
            'line-height: 20px;' +
            'color: #32373D;' +
        '}' +
        selectors.userComment + ' {' +
            'font-weight: 400;' +
            'font-size: 13px;' +
            'line-height: 20px;' +
            'color: #444B52;' +
            'display: -webkit-box;' +
            '-webkit-line-clamp: 3;' +
            '-webkit-box-orient: vertical;' +
            'overflow: hidden;' +
            'width: 150px;' +
        '}' +
        selectors.buttonContainer + ' {' +
            'display: flex;' +
            'gap: 10px;' +
        '}' +
        selectors.cartPageButton + ' {' +
            'font-weight: 500;' +
            'font-size: 16px;' +
            'line-height: 100%;' +
            'color: #FFFFFF;' +
            'padding: 10px 16px;' +
            'background: #CB1C22;' +
            'border: 1px solid #CB1C22;' +
            'border-radius: 100px;' +
            'text-align: center;' +
        '}' +
        selectors.cartPageButton + ':hover {' +
            'background: #ae1427;' +
            'color: #ffffff;' +
        '}' +
        selectors.userInfoContainer + ' {' +
            'display: flex;' +
            'gap: 10px;' +
        '}' +
        selectors.productPageButton + ' {' +
            'color: #444B52;' +
            'font-size: 16px;' +
            'line-height: 100%;' +
            'border: 1px solid #E1E4E6;' +
            'border-radius: 1000px;' +
            'background: #E1E4E6;' +
            'padding: 10px 16px;' +
            'width: 152px;' +
            'text-align: center;' +
        '}' +
        selectors.productReviewContainer + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
        '}' +
        selectors.productReviewContainer + ' ' + selectors.stars + ' {' +
            'width: 176px;' +
        '}' +
        selectors.userCommentContainer + ' ' + selectors.stars + ' {' +
            'margin-left: -9px;' +
        '}' +
        selectors.image + ' {' +
            'position: absolute;' +
            'top: -120px;' +
        '}' +
        selectors.overlay + ' {' +
            'background-color: rgba(0,0,0,0.7);' +
            'display: flex;' +
            'justify-content: center;' +
            'width: 100%;' +
            'height: 100%;' +
            'position: fixed;' +
            'z-index: 9999999;' +
            'top: 0px;' +
            'left: 0px;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: -116px;' +
            'right: -20px;' +
            'border-radius: 100px;' +
            'cursor: pointer;' +
            'z-index: 999999999;' +
        '}' +
        (isMobile &&
            selectors.productPageButton + ' {' +
                'font-size: 12px;' +
                'padding: 6px 0px;' +
                'width: 98px;' +
                'height: 26px;' +
            '}' +
            selectors.cartPageButton + ' {' +
                'font-size: 12px;' +
                'padding: 6px 0px;' +
                'width: 137px;' +
                'height: 26px;' +
            '}' +
            selectors.userComment + ' {' +
                'font-size: 10px;' +
                'line-height: 14px;' +
            '}' +
            selectors.secondInfoText + ' {' +
                'font-size: 13px;' +
                'line-height: 17px;' +
            '}' +
            selectors.firstInfoText + ' {' +
                'font-size: 19px;' +
                'line-height: 24px;' +
            '}' +
            selectors.wrapper + ' {' +
                'width: 300px;' +
                'height: 330px;' +
                'left: 37%;' +
            '}' +
            selectors.productName + ' {' +
                'font-size: 16px;' +
            '}' +
            selectors.productInfoContainer + ' {' +
                'margin-top: 90px;' +
            '}');

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var productOnCart = self.getFiveStarProduct();
        var config = {
            firstInfoText: 'Quý khách đừng chần chừ',
            secondInfoText: 'đang được đánh giá cao',
            reviewInfoText: 'Đánh giá trung bình',
            cartPageButtonText: 'TIẾP TỤC MUA HÀNG',
            productPageButtonText: 'HỦY',
            reviewCountText: 'đánh giá',
            closeButtonImage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/image%20%286%29-1678789738.png',
            popUpImage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/image%20%285%29-1678700691.png',
            starImage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/image%20%287%29-1678790107.png'
        };

        var popUpHTML =
        '<div class="' + classes.overlay + '"></div>' +
        '<div class ="' + classes.wrapper + '">' +
            '<div class="' + classes.closeButton + '">' +
                '<img src="' + config.closeButtonImage + '">' +
            '</div>' +
            '<div class="' + classes.image + '">' +
                '<img src="' + config.popUpImage + '">' +
            '</div>' +
            '<div class="' + classes.productInfoContainer + '">' +
                '<div class="' + classes.firstInfoText + '">' + config.firstInfoText + '</div>' +
                '<div class="' + classes.productName + '">' + decodeURIComponent(productOnCart.productName) + '</div>' +
                '<div class="' + classes.secondInfoText + '">' + config.secondInfoText + '</div>' +
            '</div>' +
            '<div class="' + classes.userInfoContainer + '">' +
                '<div class="' + classes.productReviewContainer + '">' +
                    '<div class="' + classes.reviewInfoText + '">' + config.reviewInfoText + '</div>' +
                    '<div class="' + classes.starContainer + '">' +
                        '<img src="' + config.starImage + '" class="' + classes.stars + '">' +
                    '</div>' +
                    '<div class="' + classes.rating + '">5/5</div>' +
                    '<div class="' + classes.review + '">(' + productOnCart.reviewCount + ' ' + config.reviewCountText + ')</div>' +
                '</div>' +
                '<div class="' + classes.userCommentContainer + '">' +
                    '<div class="' + classes.userName + '">' + productOnCart.userName + '</div>' +
                    '<div class="' + classes.starContainer + '">' +
                        '<img src="' + config.starImage + '" class="' + classes.stars + '">' +
                    '</div>' +
                    '<div class="' + classes.userComment + '">' + productOnCart.userComment + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="' + classes.buttonContainer + '">' +
                '<a class="' + classes.cartPageButton + '" href="/cart">' + config.cartPageButtonText + '</a>' +
                '<a class="' + classes.productPageButton + '" href="' + productOnCart.link + '">' + config.productPageButtonText + '</a>' +
            '</div>' +
        '<div>';

        Insider.dom('body').append(popUpHTML);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.redirection:button:' + variationId, selectors.cartPageButton + ', ' +
            selectors.productPageButton, function (event) {
            if (Insider.dom(event.target).hasClass(classes.cartPageButton)) {
                self.sendGoal(135);
            } else {
                self.sendGoal(136);
            }

            Insider.campaign.info.storeJoinLog(variationId);
        });

        Insider.eventManager.once('click.close:popup:' + variationId, selectors.overlay + ', ' + selectors.closeButton,
            function () {
                self.reset();

                Insider.campaign.info.storeCloseLog(variationId);
            });
    };

    self.sendGoal = function (goalId) {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
        }
    };

    Insider.fns.onElementLoaded('.f-s-ui-44.text-primary, .product-cart', function () {
        self.init();
    }).listen();
})({});

false;
/* OPT-116588 END */