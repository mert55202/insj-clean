/* OPT-119777 START */
const builderId = 88;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const partnerSelector = '.main-container';

const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        (mutation.removedNodes || []).forEach((node) => {
            if (((node || {}).nodeName || '') === 'APP-HOME-PAGE') {
                Insider.dom(`.ins-preview-wrapper-${ variationId }`).hide();

                observer.disconnect();
            }
        });
    });
});

if (Insider.dom(partnerSelector).exists()) {
    observer.observe(Insider.dom(partnerSelector).nodes[0],
        {
            attributes: false,
            childList: true,
            characterData: false,
            subtree: true
        });
} else {
    Insider.logger.log(`${ partnerSelector } is not exists.`);
}

true;
/* OPT-119777 END */