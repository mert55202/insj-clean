/* OPT-153554 START */
const cartItems = Insider.storageAccessor.cartProductList();

if (cartItems.totalQuantity !== 0) {
    cartItems.productList?.every((product) => product.price === product.originalPrice);
}
/* OPT-153554 END */