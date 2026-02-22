/* OPT-97543 START */
var builderId = 1697;
var variationId = Insider.campaign.userSegment.segments[builderId];
var dailyVisitCount = 0;
var productId = Insider.systemRules.getCategories().join('-');
/* OPT-105395 START */
var isControlGroup = variationId === '3402';
var minimumValue = 0;
var addRandomValues = false;
var minRandomValue = 0;
var maxRandomValue = 0;
var randomValue = 0;
var multiplyOriginalNumber = false;
var multiplyNumber = 0;
var addToOriginalNumber = false;
var addNumber = 0;
var attributeType = '';
var linkParameter = '';

if (variationId === '3403' || isControlGroup) {
    attributeType = 'instant';
    linkParameter = 'view-stats';
    minimumValue = 8;
    addRandomValues = false;
    minRandomValue = 2;
    maxRandomValue = 10;
    multiplyOriginalNumber = true;
    multiplyNumber = multiplyOriginalNumber ? 10 : 1;
    addToOriginalNumber = false;
    addNumber = addToOriginalNumber ? 10 : 0;
} else if (variationId === '3404') {
    attributeType = 'daily';
    linkParameter = 'view-stats';
    minimumValue = 15;
    addRandomValues = false;
    minRandomValue = 2;
    maxRandomValue = 10;
    multiplyOriginalNumber = true;
    multiplyNumber = multiplyOriginalNumber ? 10 : 1;
    addToOriginalNumber = false;
    addNumber = addToOriginalNumber ? 10 : 0;
} else if (variationId === '3433') {
    attributeType = 'daily';
    linkParameter = 'get-purchase-stats';
    minimumValue = 10;
    addRandomValues = false;
    minRandomValue = 2;
    maxRandomValue = 10;
    multiplyOriginalNumber = true;
    multiplyNumber = multiplyOriginalNumber ? 10 : 1;
    addToOriginalNumber = false;
    addNumber = addToOriginalNumber ? 10 : 0;
}
/* OPT-105395 END */

(fetch('https://abacus.api.useinsider.com/' + linkParameter, {
    headers: {
        'accept': '*/*',
        'accept-language': 'ru',
        'content-type': 'text/plain',
        'sec-ch-ua': '" Not A;Brand";v="99", "Chromium";v="99", "Google Chrome";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"macOS"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'cross-site'
    },
    referrer: window.location.origin,
    referrerPolicy: 'strict-origin-when-cross-origin',
    body: btoa('{"partner":"airastana","isUniqueView":false,"campId":' + variationId + ',' + /* OPT-102146 */
    '"' + attributeType + '":true,"rv":{},"ms":{},"noi":{},"uniqueId":"' + productId + '"}'), /* OPT-105395 */
    method: 'POST',
    mode: 'cors',
    credentials: 'omit'
}).then(function (response) {
    return response.text();
}).then(function (data) {
    setTimeout(function () {
        /* OPT-105395 START */
        var parseData = Insider.fns.parse(data) || {};
        var originalValue = parseData['daily'] || parseData['instant'] || parseData['dailyPurchase'];

        if (originalValue >= minimumValue) {
            Insider.campaign.info.show(variationId);
        } else if (originalValue < minimumValue && addRandomValues) {
            randomValue = Math.floor(Math.random() * (maxRandomValue - minRandomValue) + minRandomValue);
            originalValue = randomValue;

            Insider.campaign.info.show(variationId);
        }

        dailyVisitCount = originalValue * multiplyNumber + addNumber;
        /* OPT-105395 END */

        Insider.fns.onElementLoaded('.ins-preview-wrapper.ins-preview-wrapper-' + variationId, function () { /* OPT-102146 */
            !isControlGroup && Insider.dom('.ins-dynamic-element-tag.ins-dynamic-attribute').text(dailyVisitCount); /* OPT-105395 */
        }).listen();
    }, 1000);
}));

true;
/* OPT-97543 END */