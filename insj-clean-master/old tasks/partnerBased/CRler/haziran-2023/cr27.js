/* OPT-116796 START */
(function (self) {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 594 : 593;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const storageName = 'ins-last-sale-item-opt116796';
    const lastPurchasedProductInfo = Insider.storage.localStorage.get(storageName) || {};
    const cartProductReviewInfoStorageName = 'ins-cart-product-review-info-opt116796';
    const currentProductId = Insider.systemRules.call('getCurrentProduct').id;

    const popupClasses = {
        overlay: `ins-overlay-${ variationId }`,
        style: `ins-popup-style-${ variationId }`,
        wrapper: `ins-popup-wrapper-${ variationId }`,
        close: `ins-popup-close-${ variationId }`,
        leftContent: `ins-popup-left-${ variationId }`,
        rightContent: `ins-popup-right-${ variationId }`,
        productDetails: `ins-product-details-${ variationId }`,
        review: `ins-popup-review-${ variationId }`,
        rating: `ins-popup-review-rating-${ variationId }`,
        count: `ins-popup-review-count-${ variationId }`,
        dot: `ins-popup-review-dot-${ variationId }`,
        button: `ins-popup-button-${ variationId }`,
        log: `sp-custom-${ variationId }-1`,
    };

    const selectors = Object.keys(popupClasses).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ popupClasses[key] }`;

        return createdSelector;
    }, {});

    self.init = function () {
        self.reset();

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            self.setLastItemToStorage();
        } else if (variationId && !isControlGroup && currentProductId !== (lastPurchasedProductInfo.product || {}).id &&
            self.isDaysPastTen(lastPurchasedProductInfo.purchasedTime)) {
            self.setCss();
            self.buildHtml();
            self.setEvents();

            return true;
        }

        self.setEvents();

        return false;
    };

    self.reset = function () {
        Insider.dom([selectors.style, selectors.wrapper].join(',')).remove();
    };

    self.isDaysPastTen = (time) => {
        const beginningOfTime = new Date(time).setHours(0, 0, 0);

        return Number(Insider.dateHelper.daysPastUntilNow(beginningOfTime)).toFixed() >= 10;
    };

    self.setLastItemToStorage = () => {
        setTimeout(() => {
            const lastSaleProductInfo = {
                product: Insider.storageAccessor.userPurchased().slice(-1)[0],
                purchasedTime: Insider.dateHelper.getTime()
            };

            Insider.storage.localStorage.set({
                name: storageName,
                value: lastSaleProductInfo,
                expires: Insider.dateHelper.addDay(90)
            });
        }, 250);
    };

    self.setCss = function () {
        const { overlay, wrapper, close, leftContent, rightContent,
            productDetails, productName, review, rating, dot, count, button } = selectors;

        const popupCss = `
        ${ overlay } {
            position: fixed;
            ${ isMobile ? 'bottom: 0;' : 'top: 0;' }
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 9998;
            cursor: pointer;
        }
        ${ wrapper } {
            position: fixed;
            ${ isMobile ? 'bottom: 0;' : 'top: 50%;' }
            ${ isMobile ? 'left: 0;' : 'left: 50%;' }
            ${ isMobile ? '' : 'transform: translate(-50%, -50%);' }
            ${ isMobile ? 'max-width: 100%;' : 'max-width: 600px;' }
            ${ isMobile ? 'padding: 10px;' : 'padding: 15px;' }
            ${ isMobile ? 'border-radius: 5px 5px 0 0;' : 'border-radius: 5px;' }
            z-index: 9999;
            background-color: #ffffff;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
            overflow: hidden;
            display: flex;
        }
        ${ close } {
            position: absolute;
            ${ isMobile ? 'top: 0;' : 'top: 10px;' }
            right: 10px;
            cursor: pointer;
          }
        ${ wrapper } ${ leftContent } {
            height: 100%;
        }
        ${ wrapper } ${ rightContent } {
            ${ isMobile ? 'padding: 0 10px;' : 'padding: 0 15px;' }
            ${ isMobile ? 'font-size: 10px;' : 'font-size: 13px;' }
            font-weight: 600;
            font-family: 'Mulish', 'Open Sans', sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: flex-start;
        }
        ${ wrapper } ${ productDetails } {
            height: 100%;
        }
        ${ wrapper } ${ productDetails } h2{
            width: ${ isMobile ? '70vw' : '400px' };
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        ${ wrapper } img {
            ${ isMobile ? 'width: 100%;' : 'width: 100px;' }
            height: auto;
            display: block;
        }
        ${ wrapper } ${ productName } {
            font-size: 24px;
            font-weight: bold;
        }
        ${ wrapper } ${ review } {
            margin: 10px 0;
            display: flex;
            font-size: 14px;
        }
        ${ wrapper } ${ rating } {
            display: flex;
            gap: 5px;
            align-items: center;
        }
        ${ wrapper } ${ dot }{
            height: 5px;
            width: 5px;
            background-color: #DDDDDD;
            border-radius: 50%;
            display: inline-block;
            margin-right: 3px;
          }
        ${ wrapper } ${ count } {
            display: inline-block;
            font-weight: 500;
        }
        ${ wrapper } ${ count } span {
            font-weight: 600;
        }
        ${ wrapper } ${ button } {
            display: inline-block;
            padding: 10px 20px;
            background-color: #000;
            color: #fff;
            text-align: center;
            font-size: 16px;
            font-weight: bold;
            text-decoration: none;
            transition: all 0.3s ease-in-out;
            cursor: pointer;
            text-transform: uppercase;
        }
        ${ wrapper } ${ button }:hover {
            background-color: #fff;
            color: #000;
            border: 1px solid #000;
        }`;

        Insider.dom('<style>').addClass(popupClasses.style).html(popupCss).appendTo('head');
    };

    self.buildHtml = function () {
        const { overlay, wrapper, close, leftContent, rightContent,
            productDetails, review, rating, dot, count, button, log } = popupClasses;

        const currentProduct = lastPurchasedProductInfo.product;
        const productImgUrl = currentProduct.img;
        const productName = decodeURIComponent(currentProduct.name);
        const productReviewInfo = self.getProductReviewInfo(currentProduct.id);
        const { reviewRating, reviewCount } = productReviewInfo;

        const popupHtml =
            `<div class="${ overlay }"></div>
            <div class="${ wrapper }">
              <div class="${ close }">x</div>
              <div class="${ leftContent }">
                <img src="${ productImgUrl }"">
              </div>
              <div class="${ rightContent }">
                <div class="${ productDetails }">
                    <h2>${ productName }</h2>
                    <div class="${ review }">
                    <div class="${ rating }">
                        <svg height="15px" width="15px" version="1.1" id="Capa_1"
                        viewBox="0 0 47.94 47.94" xml:space="preserve" fill="#000000"
                        stroke="#000000" stroke-width="0.00047939999999999994" transform="matrix(1, 0, 0, 1, 0, 0)rotate(0)">
                            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
                                stroke-width="2.97228"></g>
                            <g id="SVGRepo_iconCarrier">
                                <path style="fill:#ED8A19;"
                                    d="M26.285,2.486l5.407,10.956c0.376,0.762,1.103,1.29,1.944,1.412l12.091,1.757 c2.118,0.308,2.963,2.91,1.431,4.403l-8.749,8.528c-0.608,0.593-0.886,1.448-0.742,2.285l2.065,12.042 c0.362,2.109-1.852,3.717-3.746,2.722l-10.814-5.685c-0.752-0.395-1.651-0.395-2.403,0l-10.814,5.685 c-1.894,0.996-4.108-0.613-3.746-2.722l2.065-12.042c0.144-0.837-0.134-1.692-0.742-2.285l-8.749-8.528 c-1.532-1.494-0.687-4.096,1.431-4.403l12.091-1.757c0.841-0.122,1.568-0.65,1.944-1.412l5.407-10.956 C22.602,0.567,25.338,0.567,26.285,2.486z">
                                </path>
                            </g>
                        </svg>
                        ${ reviewRating }
                        <span class="${ dot }"></span>
                    </div>
                    <div class="${ count }"><span> ${ reviewCount } </span> yorum</div>
                    </div>
                </div>
                <a href="${ currentProduct.url }" class="${ button } ${ log }">Ürüne Git</a>
              </div>
            </div>`;

        Insider.dom('body').append(popupHtml);
    };

    self.getProductReviewInfo = function (productId) {
        const cartProductReviewInfo = Insider.storage.localStorage.get(cartProductReviewInfoStorageName);

        return cartProductReviewInfo.find((product) => product.productId === productId);
    };

    self.setEvents = function () {
        Insider.eventManager.once(`click.close:popup:${ variationId }`, `${ selectors.close }, ${ selectors.overlay }`,
            () => {
                Insider.dom(selectors.wrapper).remove();

                Insider.campaign.info.storeCloseLog(variationId);
            });

        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, '.product-card__action--addToCart', () => {
            if (Insider.systemRules.call('isOnProductPage')) {
                const cartProductReviewInfo = Insider.storage.localStorage.get(cartProductReviewInfoStorageName) || [];
                const reviewRating = Insider.getCustomProductAttributes().rating || 0;
                const reviewCount = Insider.getCustomProductAttributes().review || 0;
                const productId = Insider.systemRules.call('getCurrentProduct').id;

                cartProductReviewInfo.push({
                    productId,
                    reviewRating,
                    reviewCount
                });

                Insider.storage.localStorage.set({
                    name: cartProductReviewInfoStorageName,
                    value: cartProductReviewInfo,
                    expires: Insider.dateHelper.addDay(90)
                });
            }
        });
    };

    return self.init();
})({});
/* OPT-116796 END */