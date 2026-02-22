/* OPT-177135 START */
((self) => {
    const builderId = 400;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isMobile = Insider.browser.isMobile();

    const selectors = {
        closedModal: '.login-modal:not(.open)',
        overlay: '.login-modal-bg',
        closeButton: '.login-modal-close'

    };

    self.init = () => {
        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
            self.checkExitIntent();
        }
    };

    self.checkExitIntent = () => {
        if (!Insider.browser.isMobile()) {
            Insider.utils.onExitIntended(Insider.campaign.get(variationId), () => {
                self.showCampaign();
            });
        } else {
            Insider.utils.onFastScroll(() => {
                self.showCampaign();
            });
        }
    };

    self.showCampaign = () => {
        if (Insider.dom(selectors.closedModal).exists()) {
            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
            Insider.campaign.info.show(variationId);
        } else {
            self.setEvent();
        }
    };

    self.setEvent = () => {
        const { overlay, closeButton } = selectors;

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.close:modal:${ variationId }`,
            `${ overlay }, ${ closeButton } `, () => {
                self.setCustomExitIntent();
            });
    };

    self.setCustomExitIntent = () => {
        if (isMobile) {
            let lastScrollPosition = 0;
            let scrollTimeout;

            Insider.eventManager.once(`scroll.exit:intent:${ variationId }`, window, () => {
                const currentScrollPosition = window.scrollY;

                if (currentScrollPosition < lastScrollPosition && currentScrollPosition < 100) {
                    clearTimeout(scrollTimeout);

                    self.showCampaign();

                    Insider.eventManager.off(`mousemove.exit:intent:${ variationId }`);

                    scrollTimeout = setTimeout(() => {}, 200);
                }

                lastScrollPosition = currentScrollPosition;
            });
        } else {
            let lastMouseY = null;

            Insider.eventManager.once(`mousemove.exit:intent:${ variationId }`, (event) => {
                const mouseY = event.clientY;

                if (lastMouseY !== null && lastMouseY > mouseY && mouseY < 50) {
                    self.showCampaign();
                    Insider.eventManager.off(`mousemove.exit:intent:${ variationId }`);
                }

                lastMouseY = mouseY;
            });
        }
    };

    self.init();
})({});
/* OPT-177135 END */