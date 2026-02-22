/* OPT-127560 START */
Insider.__external.ajaxListener127560 = function (callback) {
    'use strict';

    const oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (data) {
        function handler() {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, (this.responseText || ''), data);
            }
        }

        this.removeEventListener('readystatechange', handler);
        this.addEventListener('readystatechange', handler.bind(this));

        oldSend.apply(this, arguments);
    };
};
/* OPT-127560 END */

/* OPT-127576 START */
((self) => {
    'use strict';

    const storageName = 'ins-users-behaviors-127576';
    const storageData = Insider.storage.localStorage.get(storageName) || {
        isFreeShipping: false,
        isVisitProduct: false,
        isLuxLikers: false,
        isShopped: false,
        isKetenler: false,
        isElbise: false,
        isIndirim: false,
    };

    self.init = () => {
        self.checkFreeShipping();
        self.checkVisitProduct();
        self.checkLuxLikers();
        self.checkShopped();
        self.updateCategories();
    };

    self.checkFreeShipping = () => {
        if (Insider.systemRules.call('isOnCartPage')) {
            storageData.isFreeShipping = Insider.dom('.SeciliKargoBilgisi').text().trim() === 'Ücretsiz';

            self.saveStorage();
        }
    };

    self.saveStorage = () => {
        Insider.storage.set({
            name: storageName,
            value: storageData,
            expires: 30
        });
    };

    self.checkVisitProduct = () => {
        if (!storageData.isVisitProduct) {
            storageData.isVisitProduct = Insider.systemRules.call('isOnProductPage');

            self.saveStorage();
        }
    };

    self.checkLuxLikers = () => {
        storageData.isLuxLikers = Insider.systemRules.call('getTotalCartAmount') > 2499;

        self.saveStorage();
    };

    self.checkShopped = () => {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            storageData.isShopped = Insider.systemRules.call('isOnAfterPaymentPage');

            self.saveStorage();
        }
    };

    self.updateCategories = () => {
        const categories = ['ketenler', 'elbise', 'indirim'];

        categories.forEach((category) => {
            if (Insider.fns.hasParameter(category)) {
                const isCategory = {
                    ketenler: 'isKetenler',
                    elbise: 'isElbise',
                    indirim: 'isIndirim',
                }[category];

                storageData[isCategory] = true;
            }
        });

        self.saveStorage();
    };

    self.init();
})({});
/* OPT-127576 END */

/* OPT-145185 START */
(() => {
    'use strict';

    const storageName = 'ins-profile-145185';
    const userId = Insider.getUserId();
    const storage = Insider.storage.localStorage.get(storageName) || {};
    const payload = {
        partner_name: Insider.partner.name,
        insider_id: userId,
        attributes: ['pkg']
    };

    if (!storage[userId]) {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const attributes = ((response || {}).data || {}).attributes || {};

                storage[userId] = {
                    pkg: Boolean(attributes.pkg || ''),
                };

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: storage,
                    expires: Insider.dateHelper.addHour(1)
                });
            },
            error(err) {
                Insider.logger.log(err);
            }
        });
    }
})();
/* OPT-145185 END */
/* OPT-145943 START */
(() => {
    if (Insider.systemRules.call('isOnProductPage')) {
        Insider.storage.localStorage.set({
            name: 'ins-last-visited-item-id-145943',
            value: `p-${ Insider.utils.getDataFromIO('product', 'ProductID') }`, /* OPT-146739 */
            expires: 365
        });
    }
})({});
/* OPT-145943 END */

/* OPT-145929 START */
((self) => {
  	'use strict';

    const isMobile = Insider.browser.isMobile();
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');

    const storageNames = {
        lastFavoriteProductId: 'ins-last-favorite-product-id-145929',
        lastPurchaseProductId: 'ins-last-purchase-product-id-145929'
    };

    self.init = () => {
        if (Insider.systemRules.call('isUserLoggedIn')) {
            if (Insider.systemRules.call('isOnAfterPaymentPage')) {
                self.saveLastPurchaseProduct();
            } else {
                self.saveLastFavoriteProduct();
            }
        }
    };

    self.saveLastPurchaseProduct = () => {
        const purchaseProducts = Insider.utils.getDataFromIO('transaction', 'line_items');

        if (purchaseProducts.length) {
            let lastPurchaseProductId = purchaseProducts[purchaseProducts.length - 1]?.product?.last_purchase_product_id
                ?? '';

            if (lastPurchaseProductId && purchaseProducts.length === 1) {
                lastPurchaseProductId = `p-${ lastPurchaseProductId }`;
            }

            lastPurchaseProductId && self.setStorage(storageNames.lastPurchaseProductId, lastPurchaseProductId);
        }
    };

    self.saveLastFavoriteProduct = () => {
        if (isOnProductPage || isOnCategoryPage) {
            Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.last:favorite:product:145929`,
                '.passiveFavorite', (event) => {
                    const favoriteProductCode = Insider.dom(event.currentTarget).attr('data-productcode') ?? '';
                    const favoriteProductId = `p-${isOnProductPage ?
                        Insider.utils.getDataFromIO('product', 'ProductID') :
                        Insider.dom(event.currentTarget).attr('data-productidlike') ?? ''}`; /* OPT-146739 */

                    if (favoriteProductId && favoriteProductCode && !self.isFavoriteProduct(favoriteProductCode)) {
                        self.setStorage(storageNames.lastFavoriteProductId, favoriteProductId);
                    }
                });
        }

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.last:favorite:product:for:basket:145929`,
            '#addFavorite', (event) => {
                const favoriteProductId = Insider.dom(event.currentTarget).attr('data-productid') ?? '';
                const favoriteProductCode = Insider.dom(event.currentTarget).attr('data-productcode') ?? '';

                if (favoriteProductId && favoriteProductCode && !self.isFavoriteProduct(favoriteProductCode)) {
                    self.setStorage(storageNames.lastFavoriteProductId, `p-${ favoriteProductId }`); /* OPT-146739 */
                }
            });
    };

    self.isFavoriteProduct = (productCode) => Insider.storageAccessor.wishlistProducts().some((product) =>
        Insider.fns.has(product.id, productCode));

    self.setStorage = (name, value) => {
        Insider.storage.localStorage.set({
            name,
            value,
            expires: Insider.dateHelper.ONE_YEAR_AS_DAY
        });
    };

    self.init();
})({});
/* OPT-145929 END */