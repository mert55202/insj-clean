/* OPT-169690 START */
const cartProductList = Insider.storageAccessor.cartProductList()?.productList ?? [];

const searchTerms = ['ห้องน้ำ', 'ห้องครัว'];

const isAllItemsContainCategory = (productList, categories) =>
    productList.every((item) => item.cats.some((category) =>
        Insider.fns.has(categories, category)));

isAllItemsContainCategory(cartProductList, searchTerms);
/* OPT-169690 END */