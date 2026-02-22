/* OPT-79876 START */
Insider.__external.setOldImages79876 = function (options) {
    var showCampaign = false;
    var config = options || {
        variationId: 0,
        showOnProductPage: false,
        showOnCategoryPage: false
    };

    var products = [{
        productId: '174424+560845',
        images: [
            'https://image.useinsider.com/platypusau/defaultImageLibrary/560845_BLK_05-1642416192.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/560845_BLK_02A-1642416116.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/560845_BLK_03-1642416135.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/560845_BLK_04-1642416149.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/560845_BLK_01-1642416095.jpeg'
        ]
    },
    {
        productId: '18459+11822006',
        images: [
            'https://image.useinsider.com/platypusau/defaultImageLibrary/11822006_BSM_01-1642416280.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/11822006_BSM_02-1642416297.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/11822006_BSM_03-1642416315.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/11822006_BSM_04-1642416349.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/11822006_BSM_05-1642416372.jpeg'
        ]
    },
    {
        productId: '20290+vn-0d3hy28',
        images: [
            'https://image.useinsider.com/platypusau/defaultImageLibrary/VN-0D3HY28_BLK_01-1642416413.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/VN-0D3HY28_BLK_02-1642416441.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/VN-0D3HY28_BLK_03-1642416477.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/VN-0D3HY28_BLK_04-1642416496.jpeg',
            'https://image.useinsider.com/platypusau/defaultImageLibrary/VN-0D3HY28_BLK_05-1642416516.jpeg'
        ]
    }];

    if (config.showOnProductPage && typeof jQuery !== undefined) {
        var frama = jQuery('.fotorama').fotorama();
        var fotorama = frama.data('fotorama');
        var id = Insider.systemRules.call('getCurrentProduct').id;

        products.forEach(function (product) {
            var productId = product.productId.split('+')[0];

            if (id.indexOf(productId) > -1) {
                Insider.dom('#product-addtocart-button').addClass('sp-custom-' + config.variationId + '-1');

                if (!Insider.campaign.isControlGroup(config.variationId)) {
                    var fotoramaConfig = [];

                    product.images.forEach(function (image) {
                        fotoramaConfig.push({
                            img: image,
                            thumb: image,
                        });
                    });

                    fotorama.load(fotoramaConfig);
                }

                showCampaign = true;
            }
        });
    } else if (config.showOnCategoryPage) {
        products.forEach(function (product) {
            var productId = product.productId.split('+')[1];

            Insider.dom('.product-item').accessNodes(function (productItem) {
                var $productItem = Insider.dom(productItem);

                if ($productItem.attr('data-logging-url').indexOf(productId) > -1) {
                    $productItem.addClass('sp-custom-' + config.variationId + '-1');

                    if (!Insider.campaign.isControlGroup(config.variationId)) {
                        Insider.dom('.product-image-photo:eq(0)', productItem).attr('src', product.images[0]);
                        Insider.dom('.product-image-photo:eq(1)', productItem).attr('src', product.images[1]);
                    }

                    showCampaign = true;
                }
            });
        });
    }

    return showCampaign;
};

true;
/* OPT-79876 END */

/* OPT-79876 START */
var showCampaign = false;

if (Insider.fns.isFunction(Insider.__external.setOldImages79876)) {
    var builderId = Insider.browser.isMobile() ? 630 : 628;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    showCampaign = Insider.__external.setOldImages79876({
        variationId: variationId,
        showOnCategoryPage: false,
        showOnProductPage: true
    });
}

showCampaign;
/* OPT-79876 END */