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
        var products = [];

        self.init = function () {
            self.collectCampaignProducts();

            if (products.length > 0) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.addStyle();
                    self.addHtml();
                }

                Insider.dom('.pz-button__add-to-cart.js-add-to-cart.pz-button__action')
                    .addClass('sp-custom-' + variationId + '-1');

                return true;
            }

            return false;
        };

        self.collectCampaignProducts = function () {
            if (Insider.systemRules.call('isOnCategoryPage')) {
                products = Insider.dom('.js-product-wrapper.product-wrapper').toArray().map(function (productElement) {
                    return {
                        productId: Insider.dom(productElement).attr('data-sku'),
                        $container: Insider.dom(productElement).find('.product-wrapper__favourite')
                    };
                });
            } else if (Insider.systemRules.call('isOnProductPage')) {
                products = [
                    {
                        productId: Insider.dom('.product__code').text().trim().split(':')[1],
                        $container: Insider.dom('.product-slider__item .swiper-slide.swiper-slide-active')
                    }
                ];
            }

            products = products.filter(function (product) {
                return config.productIds.indexOf(product.productId) !== -1;
            });
        };

        self.reset = function () {
            Insider.dom('.' + classes.styleBadge + ', .' + classes.styleWrapper).remove();
        };

        self.addStyle = function () {
            var styleHtml = '' +
                '<style class="' + classes.styleWrapper + '">' +
                '   .' + classes.styleBadge + ' {' +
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

        self.addHtml = function () {
            products.forEach(function (product) {
                product.$container.after('<img class="' + classes.styleBadge + '"' +
                    'src="' + config.badgeUrl + '">');
            });
        };

        return self.init();
    };
}

true;
/* OPT-47566 END */