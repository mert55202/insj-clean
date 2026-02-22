/* OPT-200301 START */
const internetProductExists =  Insider.fns.has(Insider.dom('span.info-tit:not(.font-m):eq(0)').text(), '인터넷');
const storageKey = 'ins-internet-product-in-cart-200301';

if (Insider.fns.hasParameter('apply/select-plan')) {
    if (internetProductExists) {
        Insider.storage.session.set({
            name: storageKey,
            value: true,
        });
    } else {
        Insider.storage.session.remove(storageKey);
    }
}

true;
/* OPT-200301 END */