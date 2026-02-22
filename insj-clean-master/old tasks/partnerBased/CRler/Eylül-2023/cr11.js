/* OPT-126132 START */
const currencySymbol = Insider.currencyService.from === 'GBP' ? '£' : '€';

/* OPT-136024 START */
Insider.dom('.product-add-to-cart__price-container .price__save-price:first')
    .text().trim().replace(`Save ${ currencySymbol }`, '');
/* OPT-136024 END */
/* OPT-126132 END */