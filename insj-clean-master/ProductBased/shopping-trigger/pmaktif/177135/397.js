/* OPT-177135 START */
((self) => {
    const builderId = 397;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        closedModal: '.login-modal:not(.open)',
        overlay: '.login-modal-bg',
        closeButton: '.login-modal-close'

    };

    self.init = () => {
        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
            self.showCampaign();
        }
    };
    self.showCampaign = () => {
        setTimeout(() => {
            if (Insider.dom(selectors.closedModal).exists()) {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(variationId);
            } else {
                self.setEvents();
            }
        }, 10000);
    };

    self.setEvents = () => {
        const { overlay, closeButton } = selectors;

        Insider.eventManager.once(`${ Insider.browser.isMobile() ? 'touchend' : 'click' }.close:modal:${ variationId }`,
            `${ overlay }, ${ closeButton } `, () => {
                self.showCampaign();
            });
    };

    self.init();
})({});
/* OPT-177135 END */

