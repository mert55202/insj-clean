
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

https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=en_AU&partnerName=10007430&currency=AUD&productId=SM21WT8X_3UW_S,SM21WT8X_3UW_M,SM21WT8X_3UW_L,SM21WT8X_3UW_XL,SM21WT8X_3UW_2XL,SM21WT8X_3UW_3XL,SM21WT8X_3UW_XS&

const productIds = ['SM21WT8X_3UW_XS', 'SM21WT8X_3UW_S', 'SM21WT8X_3UW_M', 'SM21WT8X_3UW_L', 'SM21WT8X_3UW_XL', 'SM21WT8X_3UW_2XL', 'SM21WT8X_3UW_3XL'];

Insider.request.get({
    url: `https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=${ Insider.systemRules.call('getLocale') }&partnerName=${ Insider.partner.partnerId }&currency=${ Insider.systemRules.call('getCurrency') }&productId=${ productIds.toString() }`,
    success(response) {
        (response.data || []).forEach((product) => {
            config.product.push({
                product_attributes: product.product_attributes || {},
                quantity: product.in_stock || 0,
                size: (product.item_id || '').split('_').slice(-1)[0]
            })
        });
    },
    error(error) {
        Insider.logger.log(error);
    },
    parse: true,
});