Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var locationConfig = ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId) ?
        changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).variationId) :
        changeLocation(activeVariationId);

    return true;
};

/* OPT-94862 Start */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};
/* OPT-94862 End */

/* OPT-94862 Start */
if (typeof Insider.__external.ajaxListener === 'function') {
    var storageName = 'ins-user-vouchers-94862';

    Insider.__external.ajaxListener(function (url, response) {
        if (url.indexOf('/vouchers/money?page=1&status=active') > -1) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: ((JSON.parse(response || '{}').data || {}).vouchers || {}),
                expires: 60
            });
        }
    });
} else {
    Insider.logger.log('Insider.__external.ajaxListener is not found');
}
/* OPT-94862 End */

/* OPT-98412 START */
var visitedProductList = Insider.storage.get('visited-product-list-97153') || {};

if (Insider.systemRules.call('isOnProductPage')) {
    var currentProduct = Insider.systemRules.call('getCurrentProduct');
    var productId = currentProduct.id;

    setTimeout(function () {
        if (visitedProductList[productId] >= 1) {
            Insider.track('events', [{
                "event_name": "produto_foi_visitado_mais_de_duas_vezes",
                "event_params": {
                    "custom": {
                        "product_name": currentProduct.name,
                        "product_image": currentProduct.img,
                      	"product_url": currentProduct.url
                    }
                }
            }]);
        }
    }, 1000);
}
/* OPT-98412 END */

/* OPT-99120 START */
if (typeof Insider.__external.ajaxListener === 'function') {
    Insider.__external.ajaxListener(function (url, response) {
        if (url.indexOf('advantages?page=1&status=active') > -1) {
            var data = (JSON.parse(response || '{}').data || {});

            if ((data.vouchers || []).length > 0) {
                Insider.storage.localStorage.set({
                    name: 'ins-activated-promotion-99120',
                    value: data.vouchers[data.vouchers.length - 1],
                    expires: 60
                });
            }
        }
    });
} else {
    Insider.logger.log('Insider.__external.ajaxListener is not found');
}
/* OPT-99120 END */


