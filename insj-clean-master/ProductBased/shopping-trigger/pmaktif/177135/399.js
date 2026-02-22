/* OPT-177135 START */
((self) => {
    const builderId = 399;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        closedModal: '.login-modal:not(.open)',
        overlay: '.login-modal-bg',
        closeButton: '.login-modal-close'

    };

    self.init = () => {
        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
            self.checkUserData();
        }
    };

    self.checkUserData = () => {
        /* OPT-173602 START */
        if (Insider.fns.isObject(Insider.__external.cp)) {
            delete Insider.__external.cp.payload.identifiers;
            Insider.__external.cp.payload.insider_id = Insider.getUserId();

            Insider.__external.cp.getEvent('confirmation_page_view');

            Insider.eventManager.once(`contact-profile:sent.confirmation:page:view:${ variationId }`, (event) => {
                const { events } = event.detail ?? {};

                if (!events?.confirmation_page_view.length || events?.confirmation_page_view.length === 0) { /* OPT-177135 */
                    setTimeout(() => {
                        self.showCampaign();
                    }, 1000);
                }
            });

            Insider.__external.cp.sendRequest();
        } else {
            Insider.logger.log('[Error][OPT-173602] Contact Profile: not defined');
        }
        /* OPT-173602 END */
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

        Insider.eventManager.once(`${ Insider.browser.isMobile() ? 'touchend' : 'click' }.close:modal:${ variationId }`,
            `${ overlay }, ${ closeButton } `, () => {
                setTimeout(() => {
                    self.showCampaign();
                }, 2000);
            });
    };

    self.init();
})({});
/* OPT-177135 END */