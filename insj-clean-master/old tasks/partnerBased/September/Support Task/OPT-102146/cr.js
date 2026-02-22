/* OPT-97543 START */
var builderId = 1697;
var variationId = Insider.campaign.userSegment.segments[builderId];
var dailyVisitCount = 0;
var productId = Insider.systemRules.getCategories().join('-');

if (!Insider.campaign.isControlGroup(variationId)) {
    Insider.campaign.info.show(variationId);

    (fetch('https://abacus.api.useinsider.com/view-stats', {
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
        body: btoa('{"partner":"airastana","isUniqueView":false,"campId":' + variationId + ',"daily":true,"rv":' + /* OPT-102146 */
        '{"daily":{"start":2,"end":20}},"ms":{},"noi":{"daily":10},"uniqueId":"' + productId + '"}'),
        method: 'POST',
        mode: 'cors',
        credentials: 'omit'
    }).then(function (response) {
        return response.text();
    }).then(function (data) {
        setTimeout(function () {
            dailyVisitCount = JSON.parse(data)['daily'];

            Insider.fns.onElementLoaded('.ins-preview-wrapper.ins-preview-wrapper-' + variationId, function () { /* OPT-102146 */
                Insider.dom('.ins-dynamic-element-tag.ins-dynamic-attribute').text(dailyVisitCount);
            }).listen();
        }, 1000);
    }));
}

true;
/* OPT-97543 END */