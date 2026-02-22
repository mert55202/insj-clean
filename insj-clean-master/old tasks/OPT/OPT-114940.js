/* OPT-114940 START */
var productList = [
    '80083340',
    '80083352',
    '02537100',
    '00648100',
    '80076239',
    '80077133',
    '80062049',
    '80062052',
    '80071909',
    '80062050',
    '80062051',
    '80025863',
];

productList.indexOf(Insider.systemRules.call('getCurrentProduct').id) > -1;
/* OPT-114940 END */