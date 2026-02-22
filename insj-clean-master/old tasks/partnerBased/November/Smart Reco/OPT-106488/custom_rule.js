/* OPT-106488 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 221 : 217;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var mainSelector = '.ins-preview-wrapper-' + variationId;

Insider.__external.BundleConfiguration99511 = [];

Insider.fns.onElementLoaded(mainSelector, function () {
    setTimeout(function () {
        Insider.dom(mainSelector + ' li').each(function (index, element) {
            var $selectedElement = Insider.dom(element);
            var productId = (Insider.dom(mainSelector + ' .ins-product-price-area-single-line')
                .attr('data-recommended-items') || '').split('"')[index * 2 + 1] || '';

            Insider.__external.BundleConfiguration99511.push({
                id: productId,
                payload: {
                    id: productId,
                    img: ($selectedElement.find('.ins-image-box').attr('style') || '').split('"')[1] || '',
                    name: $selectedElement.find('.ins-product-name').text(),
                    originalPrice: $selectedElement.find('.ins-product-price').text().split('Reg: $')[1] || 0,
                    price: $selectedElement.find('.ins-product-discount').text().split('$')[1] || 0,
                    url: $selectedElement.find('.ins-product-link').attr('href') || '',
                    product_attributes: {
                        product_alternative_url: $selectedElement.find('.ins-product-link')
                            .attr('alternative-url') || '',
                    }
                }
            });
        });
    }, 2000);
}).listen();

true;
/* OPT-106488 END */