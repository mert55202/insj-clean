/* OPT-146612 START */
((self) => {
    'use strict';

    const storageName = 'ins-insider-object-information-146612';
    const customInsiderObject = Insider.storage.localStorage.get(storageName) || {
        user: {}
    };
    const { user } = customInsiderObject;

    self.init = () => {
        self.setLastPurchasedProducts();
        self.setLastVisitedCategory();
        self.setLastVisitedProduct();
        self.setBasketProducts();
        self.setInsiderObject();

        user.bonusRouble = 0;
        user.location = (Insider.storage.localStorage.get('userLocation') || {}).city || '';

        self.setStorage(customInsiderObject);
    };

    self.setLastPurchasedProducts = () => {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            const lastPurchasedProduct = Insider.storageAccessor.userPurchased()[0] || {};

            user.lastPurchasedDate = lastPurchasedProduct.time || '';
            user.lastPurchasedProductName = decodeURIComponent(lastPurchasedProduct.name || '');
            user.lastPurchasedProductImage = lastPurchasedProduct.img || '';
        }
    };

    self.setLastVisitedCategory = () => {
        if (Insider.systemRules.call('isOnCategoryPage')) {
            user.lastVisitedCategory = (Insider.storage.localStorage.get('ins-default-attributes') || {})
                .last_visited_category_name || '';
        }
    };

    self.setLastVisitedProduct = () => {
        if (Insider.systemRules.call('isOnProductPage')) {
            const defaultAttributes = Insider.storage.localStorage.get('ins-default-attributes') || {};

            user.lastVisitedProductName = decodeURIComponent(defaultAttributes.last_visited_product_name || '');
            user.lastVisitedProductImage = defaultAttributes.last_visited_product_img || '';
        }
    };

    self.setBasketProducts = () => {
        const lastBasketProduct = (Insider.utils.cart.getCartProductStorage() || [])[0] || {};

        user.basketItemName = decodeURIComponent(lastBasketProduct.name || '');
        user.basketItemImage = lastBasketProduct.img || '';
        user.basketItemCategory = lastBasketProduct.cats || [];
        user.totalBasketAmount = Insider.storageAccessor.totalCartAmount() || 0;
        user.basketItemCount = Insider.systemRules.call('getCartCount') || 0;
    };

    self.setInsiderObject = () => {
        if (window.insider_object) {
            insider_object.user = Insider.fns.assign(insider_object.user || {}, customInsiderObject.user);
        } else {
            window.insider_object = customInsiderObject;
        }
    };

    self.setStorage = (value) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value,
            expires: 15
        });
    };

    self.init();
})({});
/* OPT-146612 END */