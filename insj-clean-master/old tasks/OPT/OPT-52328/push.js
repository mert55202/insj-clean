/* OPT-52328 Start */
(function () {
    if (Insider.fns.hasParameter('shipment-packages')) {
        var sum = 0;

        Insider.dom('#shipment-packages ul li p').accessNodes(function (element) {
            sum += Number(Insider.dom(element).text().trim().split(' ')[0]);
        });

        if (sum === 0) {
            Insider.storage.set({
                name: 'ins-sum-shipping-OPT-52328',
                value: {
                    isZeroShipping: true,
                    sellerId: Insider.storage.cookie.get('sellerID')
                },
                expires: 365
            });
        }
    }
})({});
/* OPT-52328 End */

/* OPT-52328 Start */
var storageData = Insider.storage.get('ins-sum-shipping-OPT-52328') || {};
var sum = 0;

Insider.dom('#shipment-packages ul li p').accessNodes(function (element) {
    sum += Number(Insider.dom(element).text().trim().split(' ')[0]);
});

sum > 0 && storageData.isZeroShipping && Insider.storage.cookie.get('sellerID') === storageData.sellerId;
/* OPT-52328 End */

/* OPT-52932 Start */
var storageName = 'ins-visited-count-OPT52932';
var storageData = (Insider.storage.get(storageName) || 0) + 1;

Insider.storage.set({
    name: storageName,
    value: storageData,
    expires: 365
});

storageData;
/* OPT-52932 End */

/* OPT-52643 Start */
Insider.eventManager.once('click.insert:change:size:OPT52643', '.dropdown.events-dropdown.events-size-dropdown', function () {

});
/* OPT-52643 End */