/* OPT-164670 START */
const lastPurchasedProductUrl = Insider.storage.localStorage.get('ins-last-purchased-product-info-43335')?.url;

lastPurchasedProductUrl &&
`${ lastPurchasedProductUrl }${ Insider.fns.has(lastPurchasedProductUrl, '?') ? '&' : '?'}isPopupOpen=review-popup`;

/* OPT-164670 END */
