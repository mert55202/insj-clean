/* OPT-120639 START */
const flags = ['flag-new', 'flag-bestseller', 'flag-flashsale', 'bo-client'];
const productFlags = [];

Insider.dom('.main-image .imageLink:first .flag[style*="background-image"]').accessNodes((node) => {
    productFlags.push(flags.find((flag) => Insider.dom(node).hasClass(flag)));
});

Insider.fns.stringify(productFlags);
/* OPT-120639 END */

Insider.dom('.main-swipe .bottomimg:first').attr('src') || ''; /* OPT-120639 START */