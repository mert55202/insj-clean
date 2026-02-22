/* OPT-130654 START */
(function (self) {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 281 : 286; /* OPT-130663 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const productsStorageName = `ins-clicked-products-${ variationId }`;
    const sendGoalStorageName = `ins-send-sales-goal-${ variationId }`;
    const isOnAfterPaymentPage = Insider.systemRules.call('isOnAfterPaymentPage');
    let visibility = false;

    const goalIds = {
        /* OPT-130663 START */
        productSale: 93,
        productPageView: 94
        /* OPT-130663 END */
    };

    const classes = {
        freeDelivery: `ins-free-delivery-${ variationId }`,
        style: `ins-custom-button-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (variationId) {
            if (Insider.systemRules.call('isOnCategoryPage')) {
                if (!isControlGroup) {
                    self.reset();
                    self.buildCss();
                    self.setEvents();
                }

                self.addFreeDeliveryBanner();

                visibility && Insider.campaign.custom.show(variationId);
            } else if (isOnAfterPaymentPage) {
                if (!isControlGroup) {
                    self.detectCampaignProductSales();
                }
            }

            if (!isControlGroup && !isOnAfterPaymentPage && !!Insider.storage.get(sendGoalStorageName)) {
                self.sendCustomGoal(goalIds.productSale);
                self.setLocalStorage(sendGoalStorageName, false);
            }
        }
    };

    self.reset = () => {
        const { freeDelivery, style } = selectors;

        Insider.dom(`${ freeDelivery }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const style =
        `${ selectors.freeDelivery } {
            position: absolute;
            bottom: 0;
            background-color: #005AAB;
            color: #FFFFFF;
            width: calc(100% - 16px);
            height: ${ isDesktop ? '25px;' : '20px;' }
            font-family: "Montserrat", sans-serif;
            font-size: ${ isDesktop ? '14px;' : '12px;' }
            font-weight: 300;
            border-bottom-left-radius: 3px;
            border-bottom-right-radius: 3px;
            display: flex;
            align-items: center;
            justify-content: center;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setEvents = () => {
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.scroll:to:${ variationId }`,
            'div[itemprop="itemListElement"]', (element) => {
                const $productBox = Insider.dom(element.target).parents('div[itemprop="itemListElement"]');
                const clickedProductList = Insider.storage.get(productsStorageName) || [];

                if ($productBox.find(selectors.freeDelivery).exists()) {
                    const productGroupCode = $productBox.attr('data-gtm-product-code') || '';

                    clickedProductList.push(productGroupCode);

                    if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                        Insider.campaign.custom.storeJoinLog(variationId);

                        Insider.campaign.updateCampaignCookie({
                            joined: true
                        }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
                    }

                    self.setLocalStorage(productsStorageName, clickedProductList);
                    self.sendCustomGoal(goalIds.productPageView);
                }
            });
    };

    self.setLocalStorage = function (name, value) {
        Insider.storage.set({
            name,
            value,
            expires: 90
        });
    };

    self.sendCustomGoal = function (goalId) {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.addFreeDeliveryBanner = () => {
        Insider.dom('div[itemprop="itemListElement"]').accessNodes((element) => {
            const $item = Insider.dom(element);
            const productPrice = Number(($item.find('.price:last .amount').text().trim().split('-')[0] || 0)
                .replace(/[^\d.-]/g, ''));

            if (productPrice >= 96) { /* OPT-130663 */
                !isControlGroup && $item.find('> div').append(self.buildHtml());

                visibility = true;
            }
        });
    };

    self.buildHtml = () => {
        const { freeDelivery, join } = classes;
        const bannerText = 'FREE DELIVERY!*';

        return `<div class="${ freeDelivery } ${ join }">${ bannerText }</div>`;
    };

    self.detectCampaignProductSales = () => {
        setTimeout(() => {
            const clickedProductList = Insider.storage.get(productsStorageName) || [];
            const purchasedProductIds = [];

            Insider.storageAccessor.userPurchased().forEach(function (product) {
                purchasedProductIds.push(product.id || 0);
            });

            if (purchasedProductIds.length > 0) {
                Insider.request.get({
                    url: `https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=${ Insider.systemRules.call('getLocale') }&partnerName=${ Insider.partner.partnerId }&currency=${ Insider.systemRules.call('getCurrency') }&productId=${ purchasedProductIds.toString() }`,
                    success(response) {
                        (response.data || []).forEach((product) => {
                            const productIndex = clickedProductList.indexOf(product.groupcode || '-1');

                            if (productIndex > -1) {
                                clickedProductList.splice(productIndex, 1);

                                self.setLocalStorage(sendGoalStorageName, true);
                            }
                        });

                        self.setLocalStorage(productsStorageName, clickedProductList);
                    },
                    error(error) {
                        Insider.logger.log(error);
                    },
                    parse: true,
                });
            }
        }, 1500);
    };

    self.init();
})({});

false;
/* OPT-130654 END */