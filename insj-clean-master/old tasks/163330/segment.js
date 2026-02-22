/* OPT-163330 START */
const storageName = 'ins-is-discount-clicked-163330';
const productStorageName = 'ins-outlet-products-163330';
const selector = '.indirim-menu-sag';
let hasMatch = false;

Insider.eventManager.once('click.discount:163330', selector, () => {
    Insider.storage.localStorage.set({
        name: storageName,
        value: true,
        expires: 30
    });
});

if (Insider.systemRules.call('isOnProductPage') &&
    Insider.utils.getDataFromIO('product', 'custom')?.end_user === 'OUTLET') {
    Insider.utils.opt.ajaxListener((url, response, method) => {
        if (method === 'POST' && Insider.fns.has(url, '/add-to-cart') && response) {
            const { status } = Insider.fns.parse(response);
            const productId = Insider.utils.getDataFromIO('product', 'id');

            if (status === 3) {
                const outletProductsInCart = Insider.storage.localStorage.get(productStorageName);

                if (!outletProductsInCart) {
                    Insider.storage.localStorage.set({
                        name: productStorageName,
                        value: Insider.fns.stringify([productId])
                    });
                } else {
                    const newOutletProductsInCart = Insider.fns.parse(outletProductsInCart);

                    newOutletProductsInCart.push(productId);

                    Insider.storage.localStorage.set({
                        name: productStorageName,
                        value: Insider.fns.stringify(newOutletProductsInCart)
                    });
                }
            }
        }
    });
}

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    const paidProducts = Insider.storage.localStorage.get('paid-products');
    const outletProducts = Insider.storage.localStorage.get(productStorageName);

    if (paidProducts && outletProducts) {
        const ids = Insider.fns.parse(outletProducts);

        hasMatch = paidProducts.some((product) => ids.includes(product.id));
    }

    Insider.storage.localStorage.remove(productStorageName);
}

Insider.storage.localStorage.get(storageName) || hasMatch;
/* OPT-163330 END */