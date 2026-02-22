/* OPT-172116 START */
const confirmation = Insider.utils.getDataFromIO('page', 'type').toLowerCase() === 'confirmation';
const totalCartAmountStorage = Insider.storageAccessor.totalCartAmount() ?? 0;
const productList = [];
let totalQuantity = 0;
const transactionData = (window.insider_object || {}).transaction || {};
const isSuccessLog = totalCartAmountStorage > 0 || Object.keys(transactionData).length > 0;

if (confirmation) {
    const totalAmount = parseFloat(((parseFloat(transactionData.total) || 0) -
      (parseFloat(transactionData.shipping_cost) || 0)).toFixed(2)) || 0;
    let alternativeTotal = 0;
    const transactionItems = transactionData.line_items;

    if (Insider.fns.isArray(transactionItems)) {
        transactionItems.map((cartItem) => {
            const productObject = cartItem.product || {};
            const price = parseFloat((parseFloat(productObject.unit_sale_price) ||
              parseFloat(productObject.unit_price) || 0).toFixed(2)) || 0;
            const originalPrice = parseFloat((parseFloat(productObject.unit_price) || 0).toFixed(2)) || price;
            const quantity = parseInt(cartItem.quantity) || 1;
            const productName = document.createElement('div');

            productName.innerHTML = (productObject.name || '').toString().replace(/\s+/g, ' ').trim();

            if (price > 0) {
                productList.push({
                    id: (productObject.id || '').toString().trim(),
                    name: encodeURIComponent(Insider.dom(productName).text().trim()),
                    price,
                    originalPrice: originalPrice < price ? price : originalPrice,
                    img: (productObject.product_image_url || '').split('?')[0],
                    url: (productObject.url || '').split('?')[0],
                    cats: (productObject.taxonomy || []).filter(Boolean).reduce((previous, current) => {
                        if (previous.indexOf(current) === -1) {
                            previous.push(current);
                        }

                        return previous;
                    }, []),
                    quantity,
                    time: Insider.dateHelper.now()
                });

                totalQuantity += quantity;
                alternativeTotal += quantity * price;
            }
        });

        Insider.utils.cart.storeCartProductStorage({
            totalQuantity,
            productList
        });

        Insider.storage.localStorage.set({
            name: 'paid-products',
            value: productList
        });

        Insider.storage.localStorage.set({
            name: 'total-cart-amount',
            value: totalAmount || parseFloat(alternativeTotal.toFixed(2)) || 0
        });

        setTimeout(function () {
            Insider.eventManager.dispatch('cart:amount:update');
        }, 250);
    }
}
/* OPT-172116 END */

/* SRTR-20278 START */
return (Insider.utils.getDataFromIO('page', 'type').toLowerCase() === 'confirmation' &&
        !(Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false) && isSuccessLog && /* OPT-172116 */
        window.performance.navigation.type !== 2) || Insider.fns.hasParameter('insTestAfterPayment');
/* SRTR-20278 END */