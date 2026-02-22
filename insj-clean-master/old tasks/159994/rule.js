/* OPT159994 START */
const builderId = 5010;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const requestData = {
    partnerName: Insider.partner.name,
    lists: {
        productlist_opt159994: [Insider.systemRules.getCurrentProduct().id];
    }
};

Insider.request.post({
    url: 'https://cronus.useinsider.com/api/inone/product-list/check',
    data: requestData,
    success(response) {
        if (response.success) {
            if(response.data.productlist_opt159994.length > 0){
                Insider.campaign.custom.show(variationId);
            }
        }
    },
    error(error) {
        Insider.logger.log(`${ error } - variationId: ${ variationId }`);
    },
    parse: true
});

Insider.systemRules.call('isOnCartPage')
/* OPT159994 END */