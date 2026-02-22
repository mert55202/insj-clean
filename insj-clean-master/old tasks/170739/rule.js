/* ZEN-185128 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = 3730;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const urlList = ['/pasaj/elektrikli-ev-aletleri',
        '/pasaj/saglik-ve-kisisel-bakim-urunleri'];
    const checkCategory = urlList.some((urlParameter) => Insider.fns.hasParameter(urlParameter));
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const partnerElement = isDesktop ? '.product-detail__title-property' : '.product-detail-top > h1';
    const productNameIncludesDyson = Insider.dom(partnerElement).text().trim().includes('Dyson');
    const price = Insider.systemRules.call('getCurrentProduct').price < 15000;
    const isNotContainsUrl = Insider.fns.hasParameter('/ucretlendirme');

    self.init = () => {
        setTimeout(() => {
            if (variationId && !Insider.storage.localStorage.get(`sp-camp-${ variationId }`) && /* OPT-170739 */
                ((!productNameIncludesDyson && checkCategory) || (productNameIncludesDyson && price)) &&
                !isNotContainsUrl && isOnProductPage ) {
                self.setEvents();
            }
        }, 1000);
    };

    self.setEvents = () => {
        if (isDesktop) {
            Insider.eventManager.once(`mouseout.exit:intent:${ variationId }`, window, (event) => {
                if (!event.toElement && !event.relatedTarget && event.clientY <= 0) {
                    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                    Insider.campaign.info.show(variationId);
                }
            });
        } else {
            const onFastScroll = (callback) => {
                let lastOffset = Insider.dom(window).scrollTop();
                let lastDate = new Date().getTime();
                const listeningScrollDirection = 'Up';
                let isRun = false;
                const scrollEvent = `scroll.ins-${ variationId }`;

                Insider.eventManager.once(scrollEvent, window, (event) => {
                    const delayInMs = event.timeStamp - lastDate;
                    const offset = event.target.scrollingElement.scrollTop - lastOffset;
                    const speedPerMs = offset / delayInMs;

                    if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                        isRun = true;
                        Insider.eventManager.off(scrollEvent);
                        callback();
                    }
                    lastDate = event.timeStamp;
                    lastOffset = event.target.scrollingElement.scrollTop;
                });
            };

            onFastScroll(() => {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                Insider.campaign.info.show(variationId);
            });
        }
    };

    self.init();
})({});
/* ZEN-185128 END */