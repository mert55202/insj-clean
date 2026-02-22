/* OPT-172658 START */
(() => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 569 : 589;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const inBasketCountSelector = `.ins-preview-wrapper-${ variationId } span[data-dynamic-attribute="@inBasketCount"]`;
    const previewWrapper =  `.ins-preview-wrapper-${ variationId }`;

    if (variationId === '1150' || variationId === '1191') {
        Insider.request.post({
            url: 'https://abacus.api.useinsider.com/get-purchase-stats',
            headers: {
                'Content-Type': 'text/plain'
            },
            parse: true,
            data: Insider.fns.encode(Insider.fns.stringify({
                partner: Insider.partner.name,
                basket: true,
                campId: variationId,
                rv: {},
                ms: {},
                noi: {},
                uniqueId: Insider.systemRules.call('getCurrentProduct').id,
            })),
            success: (data) => {
                if (data.inBasketCount) {
                    Insider.campaign.info.show(variationId);

                    Insider.fns.onElementLoaded(inBasketCountSelector, () => {
                        Insider.dom(inBasketCountSelector).text(data.inBasketCount);

                        setTimeout(() => {
                            Insider.dom(previewWrapper).remove();
                        }, 10000);
                    }).listen();
                }
            }
        });
    } else {
        return true;
    }
})();
/* OPT-172658 END */