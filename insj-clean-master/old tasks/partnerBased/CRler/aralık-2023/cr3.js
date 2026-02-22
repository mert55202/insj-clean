/* OPT-145145 START */
const builderId = 340;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

const onFastScroll = (callback) => {
    let lastOffset = Insider.dom(window).scrollTop();
    let lastDate = Insider.dateHelper.getTime();
    const listeningScrollDirection = 'Up';
    let isRun = false;
    const scrollEvent = `scroll.scroll-up-${ variationId }`;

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
    Insider.campaign.info.show(variationId);
});
/* OPT-145145 END */