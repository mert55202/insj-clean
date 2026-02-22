Insider.__external.createCustomBadgeForCategory = function (builderId, rate) {
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var discountPercentage = 100 - rate;
    var discountText = 'Sepette %' + rate + ' İndirim:';

    Insider.dom('.ins-detay-exstra-s.ins-' + rate).remove();

    sQuery('.col-xs-4.col-sm-4.col-md-4.col-lg-4').each(function () {
        sQuery(this).find('.product__inside').addClass('sp-custom-' + variationId + '-1');

        var price = sQuery(this).find('.product-price-general').text().replace('.', ',');
        var extraPrice = ((Number(price.replace(/[^0-9,]/g, '').replace(',', '.')) * discountPercentage) / 100)
            .toFixed(2);

        if ((Insider.__external['matchedIds' + rate] || []).indexOf(sQuery(this).attr('data-productid')) > -1) {
            sQuery(this).find('.insider-integration')
                .append('<div class="ins-detay-exstra-s ins-' + rate + '">' +
                    ' <span class="ins-indirim-text-s">' + discountText + '</span> ' + extraPrice + ' TL');
        }
    });
};

true;
