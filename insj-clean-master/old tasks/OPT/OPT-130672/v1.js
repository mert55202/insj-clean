/* OPT-130654 START */
(function (self) {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 104 : 107; /* OPT-130672 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const productsStorageName = `ins-clicked-products-${ variationId }`;
    const sendGoalStorageName = `ins-send-sales-goal-${ variationId }`;
    const isOnAfterPaymentPage = Insider.systemRules.call('isOnAfterPaymentPage');
    let visibility = false;

    const goalIds = {
        /* OPT-130672 START */
        productSale: 17,
        productPageView: 18
        /* OPT-130672 END */
    };

    const classes = {
        freeDelivery: `ins-free-delivery-${ variationId }`,
        style: `ins-custom-button-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        categoryItems: 'product__listing > div'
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
                self.setMutationObserver();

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
            /* OPT-130672 START */
            background-color: #FFD300;
            color: #191919;
            font-weight: 400;
            /* OPT-130672 END */
            width: calc(100% - 16px);
            height: ${ isDesktop ? '25px;' : '20px;' }
            font-family: "Montserrat", sans-serif;
            font-size: ${ isDesktop ? '14px;' : '12px;' }
            border-bottom-left-radius: 3px;
            border-bottom-right-radius: 3px;
            display: flex;
            align-items: center;
            justify-content: center;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setEvents = () => {
        if (isDesktop) {
            Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.category:element:${ variationId }`,
                selectors.categoryItems, (element) => {
                    self.sendPageViewGoal(element);
                });
        } else {
            let startCoordinates = '';

            Insider.eventManager.once(`touchstart.category:item-${ variationId }`, selectors.categoryItems, (event) => {
                startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
            });

            Insider.eventManager.once(`touchend.category:item-${ variationId }`, selectors.categoryItems, (event) => {
                const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

                if (startCoordinates === endCoordinates) {
                    self.sendPageViewGoal(event);
                }
            });
        }
    };

    self.sendPageViewGoal = (element) => {
        const $productBox = Insider.dom(element.target).closest(selectors.categoryItems);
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
        Insider.dom(selectors.categoryItems).accessNodes((element) => {
            const $item = Insider.dom(element);
            const productPrice = Number(($item.find('.price:last .amount').text().trim().split('-')[0] || 0)
                .replace(/[^\d.-]/g, ''));

            if (productPrice >= 100) {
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

    self.setMutationObserver = () => {
        if (Insider.dom('.product__listing').exists()) {
            Insider.__external.mutationObserver130654 && Insider.__external.mutationObserver130654.disconnect();

            Insider.__external.mutationObserver130654 = new MutationObserver(() => {
                if (!isControlGroup) {
                    self.reset();
                    self.buildCss();
                    self.setEvents();
                }

                self.addFreeDeliveryBanner();
            });

            Insider.__external.mutationObserver130654.observe(
                Insider.dom('.product__listing').nodes[0],
                {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: false
                });
        }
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