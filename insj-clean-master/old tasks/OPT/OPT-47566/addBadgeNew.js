/* eslint-disable strict */
/* OPT-47566 START */
if (typeof Insider.__external.addProductBadgeOPT47566 !== 'function') {
    Insider.__external.addProductBadgeOPT47566 = function (config) {
        var self = {};
        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(config.builderId);
        var classes = {
            styleWrapper: 'ins-style-wrapper-' + variationId,
            styleBadge: 'ins-style-badge-' + variationId
        };
        var productElements = [];

        self.init = function () {
            if (self.checkCampaignVisibility()) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.addStyle();
                    self.createBadgeElement();
                }

                Insider.dom('.pz-button__add-to-cart.js-add-to-cart.pz-button__action')
                    .addClass('sp-custom-' + variationId + '-1');

                return true;
            }

            return false;
        };

        self.checkCampaignVisibility = function () {
            if (Insider.systemRules.call('isOnCategoryPage')) {
                Insider.dom('.js-product-wrapper.product-wrapper').accessNodes(function (productElement) {
                    var $product = Insider.dom(productElement);

                    config.productIds.indexOf($product.attr('data-sku')) > -1 && productElements.push($product);
                });
            } else if (Insider.systemRules.call('isOnProductPage')) {
                var productId = (Insider.dom('.product__code').text().trim().split(':') || [])[1] || 0;

                config.productIds.indexOf(productId) > -1 && productElements.push(Insider.dom('.product-slider__item'));
            }

            return productElements.length > 0;
        };

        self.reset = function () {
            Insider.dom('.' + classes.styleBadge + ', .' + classes.styleWrapper).remove();
        };

        self.addStyle = function () {
            var styleHtml = '' +
                '<style class="' + classes.styleWrapper + '">' +
                '   .product-secondary-navbar  {' +
                '       position: absolute;' +
                '       top:' + config.top + ';' +
                '       left:' + config.left + ';' +
                '       width:' + config.width + ';' +
                '       height:' + config.height + ';' +
                '       z-index: 9999;' +
                '   }' +
                '</style>';

            Insider.dom('head').append(styleHtml);
        };

        self.createBadgeElement = function () {
            productElements.forEach(function ($product) {
                $product.append('<img class="' + classes.styleBadge + '"' +
                    'src="' + config.badgeUrl + '">');
            });
        };

        return self.init();
    };
}

true;
/* OPT-47566 END */

/* OPT-47566 START */
if (typeof Insider.__external.addProductBadgeOPT47566 === 'function') {
    Insider.__external.addProductBadgeOPT47566({
        builderId: 168,
        productIds: ['2211400711', '2211400691', '2211400710', '2211400770', '2211400734', '2211400716', '9100037854',
            '9100037856', '9100037859', '9100037860', '9100039780', '9100039778', '9100039771', '2211400783',
            '2211400069', '2211400070', '2211400349', '9100036743', '9100034371', '1830007567', '1830007347',
            '4100000258'],
        top: '10px',
        left: '0px',
        width: '80px',
        height: '80px',
        badgeUrl: 'https://image.useinsider.com/tefal/defaultImageLibrary/Online-1603459683.jpeg'
    });
}
/* OPT-47566 END */