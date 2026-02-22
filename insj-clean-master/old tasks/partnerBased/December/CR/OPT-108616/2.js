var smartRecommender;
var templateConfig = { campaign: camp };
/* OPT-108616 START */
var queryString = window.location.search;
var urlParams = new URLSearchParams(queryString);
var selectedBrands = urlParams.getAll('attributes_integration_brand').join('||');
var selectedGenders = urlParams.getAll('attributes_integration_gender').join('||');
/* OPT-108616 END */

/* @returns {boolean}
 */
var templateInit = function () {
    templateConfig.selectors = {
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        previewWrapper: '.ins-preview-wrapper-' + camp.id,
        body: '.ins-web-smart-recommender-body',
        recommendedItems: '[data-recommended-items]',
        boxItem: '.ins-web-smart-recommender-box-item',
        productBox: '.ins-product-box.ins-element-link.ins-add-to-cart-wrapper.ins-sr-api',
        productId: '[ins-product-id]',
        eventCollection: '[event-collection]',
    };
    templateConfig.settings = {};

    Insider.dom(templateConfig.selectors.contentWrapper).closest(templateConfig.selectors.previewWrapper).remove();

    smartRecommender = new Insider.campaign.smartRecommender();
    var endpoint = smartRecommender.getRecommendationUrl(templateConfig);

    if (!endpoint) {
        return false;
    }

    /* OPT-108616 START */
    if (selectedBrands) {
        endpoint += '&filter=([product_attributes.brand][~][' + selectedBrands + '])';
    }

    if (selectedGenders) {
        selectedGenders = selectedGenders.replace('Erkek', 'Male').replace('Kadın', 'Female');

        endpoint += '&filter=([product_attributes.gender][~][' + selectedGenders + '])';
    }
    /* OPT-108616 END */

    Insider.request.get({
        url: endpoint,
        success: function (response) {
            var payload = {
                campaignId: Insider.campaign.getBuilderIdByVariationId(camp.id),
                variationId: camp.id,
                products: response.data,
            };

            Insider.eventManager.dispatch('ins-sr:only-api-campaign:load', payload);
            Insider.eventManager.once('click.check-integration-' + camp.id, function () {
                templateConfig.apiBasedData = response.data;

                smartRecommender.init(templateConfig);
            });
        }.bind(this),
        parse: true,
    });

    return true;
};

if (Insider.fns.isUndefined(Insider.campaign.smartRecommender)) {
    Insider.request.script({
        charset: 'UTF-8',
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);


