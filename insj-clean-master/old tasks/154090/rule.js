/* OPT-152551 START */
/* OPT-154090 START */
const config = {
    minCartTotal: 0,
    maxCartTotal: 3999
};

let products = Insider.utils.getDataFromDataLayer('products');

products = !Insider.fns.isEmptyString(products) ? products : [];
/* OPT-154090 END */

const newSeasonProducts = products?.filter((product) => product.dimension8 === product.dimension10) ?? [];
const totalCartPrice = newSeasonProducts.reduce((total, product) =>
    total + (parseFloat(product?.price ?? 0) * (product?.quantity ?? 1)), 0);

config.minCartTotal < totalCartPrice && totalCartPrice < config.maxCartTotal; /* OPT-154090 */
/* OPT-152551 END */