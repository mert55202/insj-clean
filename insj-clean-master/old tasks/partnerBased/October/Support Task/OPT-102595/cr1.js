/* OPT-89342 START */
setTimeout(function () {
    var builderId = 816; /* OPT-102595 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var classes = {
        label: 'ins-custom-label-' + variationId,
        custom: 'sp-custom-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId
    };

    Insider.dom('.sp-custom-' + variationId).remove();

    if (typeof Insider.__external.productIdsOPT89342 === 'object' && !Insider.campaign.isControlGroup(variationId)) {
        Object.keys(Insider.__external.productIdsOPT89342).some(function (productId) {
            if (window.location.href.indexOf(productId) > -1) {
                var itemUrl = Insider.__external.productIdsOPT89342[productId] || '';
                var imageUrl = 'https://image.useinsider.com/iciparisxlnl/defaultImageLibrary/arrow-1635777560.png';

                Insider.dom('.e2-cta__container').before(
                    '<div class="' + classes.custom + ' ' + classes.wrapper + '" style="color: #FFF;height: 37px !important;background-color: #F2F2F2; padding: 20px 0px 0px 6px;font-size: 16px;font-family: Arial;margin: 15px 0;width: auto;">' +
                        '<a style="text-decoration: none; margin-top:20px !important;" href="https://www.iciparisxl.nl/p/BP_' + itemUrl + '">' +
                            '<span class="' + classes.label + '" style="color: #7c7c7c; background-color: #F2F2F2;">OOK BESCHIKBAAR ALS SET' +
                            '<img src="' + imageUrl + '" style="float:right;margin-right:10px;"></span>' +
                        '</a>' +
                    '</div>'
                );

                return true;
            }
        });
    } else {
        Insider.logger.log('Insider.__external.productIdsOPT89342 is not an object');
    }
}, 250);
/* OPT-89342 END */

true;