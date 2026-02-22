/* OPT-171067 START */
(() => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 2781 : 2780;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const productStorageName = `ins-last-clicked-out-of-stock-product-${ variationId }`;
    const clickedSize = `ins-last-clicked-out-of-stock-size-${ variationId }`;
    const sizeSelector = '.size';

    if (variationId) {
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.size:${ variationId }`, sizeSelector,
            (event) => {
                const $size = Insider.dom(event.currentTarget);
                const productDetail = Insider.systemRules.call('getCurrentProduct');
                const size = $size.data('size');
                const sizeArray = Insider.storage.localStorage.get(clickedSize) ?? [];
                const isInArray = !Insider.fns.has(sizeArray, size);

                productDetail.size = size;

                if ($size.hasClass('not-available') && isInArray) {
                    Insider.storage.localStorage.set({
                        name: productStorageName,
                        value: productDetail,
                        expires: Insider.dateHelper.addDay(365)
                    });

                    if (isInArray) {
                        sizeArray.push(size);
                    }

                    Insider.storage.localStorage.set({
                        name: clickedSize,
                        value: sizeArray,
                        expires: Insider.dateHelper.addDay(365)
                    });

                    Insider.campaign.info.removeCampaign(variationId);

                    setTimeout(() => {
                        Insider.campaign.info.show(variationId);
                    }, 2000);
                }
            });
    }
})();
/* OPT-171067 END */