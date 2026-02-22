const copyFromWindow = require('copyFromWindow');
const setInWindow = require('setInWindow');
const log = require('logToConsole');

const insiderObject = copyFromWindow('insider_object') || {};
const dataLayer = copyFromWindow('dataLayer');

var getNestedData = function (parentData, dataFieldPath) {
    if (typeof dataFieldPath === 'string') {
        dataFieldPath = dataFieldPath.split('.');
    }

    if (typeof parentData !== 'undefined') {
        dataFieldPath.forEach(function (field) {
            parentData = parentData[field];
        });
    }
  
    log('parent data', parentData);
  
    return parentData;
};

var getData = function (data) {
    var dataFieldPath = data.split('.');
    var parentDataName = dataFieldPath[0];
    var parentData;

    dataFieldPath.shift();

    dataLayer.some(function (windowData) {
        if (typeof windowData[parentDataName] !== 'undefined') {
            parentData = windowData[parentDataName];

            return true;
        }
    });

    return getNestedData(parentData, dataFieldPath);
};

insiderObject.basket = insiderObject.basket || {};
insiderObject.basket.line_items = insiderObject.basket.line_items || [];
insiderObject.basket.currency = getData(data.basketCurrency);
insiderObject.basket.total = getData(data.basketTotal);
insiderObject.basket.vouchers = getData(data.vouchers);
insiderObject.basket.voucher_discount = getData(data.voucherDiscount);
insiderObject.basket.voucher_discount_ratio = getData(data.voucherDiscountRatio);
insiderObject.basket.promotions = getData(data.promotions);
insiderObject.basket.promotion_discount = getData(data.promotionDiscount);
insiderObject.basket.promotion_discount_ratio = getData(data.promotionDiscountRatio);
insiderObject.basket.shipping_cost = getData(data.shippingCost);

(getData(data.cartProducts) || []).forEach(function (product) {
    insiderObject.basket.line_items.push({
        product: {
            id: getNestedData(product, data.id),
            name: getNestedData(product, data.name),
            taxonomy: getNestedData(product, data.taxonomy),
            currency: getNestedData(product, data.currency),
            unit_price: getNestedData(product, data.unitPrice),
            unit_sale_price: getNestedData(product, data.unitSalePrice),
            url: getNestedData(product, data.url),
            stock: getNestedData(product, data.stock),
            color: getNestedData(product, data.color),
            size: getNestedData(product, data.size),
            product_image_url: getNestedData(product, data.imageUrl),
            custom: getNestedData(product, data.customFields)
        },
        quantity: getNestedData(product, data.quantity),
        subtotal: getNestedData(product, data.subTotal)
    });
});

setInWindow('insider_object', insiderObject, true);

data.gtmOnSuccess();

