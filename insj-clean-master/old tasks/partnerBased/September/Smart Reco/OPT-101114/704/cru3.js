/* OPT-39326 */
Insider.__external.smartRecoPriceFormatter = function (variationId) {
    Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId + ' .ins-product-price', function () {
        setTimeout(function () {
            Insider.dom('.ins-preview-wrapper-' + variationId +
                ' .ins-product-price:not(.ins-price-formatted)').each(function (index, element) {
                var selectedElement = Insider.dom(element);

                selectedElement.addClass('ins-price-formatted');

                (selectedElement.text((Insider.__external.priceFormatter(selectedElement.text()) / 10000)
                    .toString() || '').replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '萬');
            });
        }, 1750);
    }).listen();
};

true;