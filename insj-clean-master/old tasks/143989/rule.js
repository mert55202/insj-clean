/* OPT-143989 START */
((self) => {
    'use strict';

    const builderId = 36;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    self.init = () => {
        if (variationId) {
            self.setEvents();
        }
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.open:form:${ variationId }`, '[data-insider-modal-target="insider-modal"]',
            () => {
                self.addJoinClass();
                self.listenLeadsSend();

                Insider.campaign.custom.show(variationId);
            });
    };

    self.addJoinClass = () => {
        Insider.fns.onElementLoaded('#insider-modal button[type="submit"]', ($submitButton) => {
            $submitButton.addClass(`sp-custom-${ variationId }-1`);
        }).listen();
    };

    self.listenLeadsSend = () => {
        Insider.utils.opt.ajaxListener((url, response, method) => {
            if (method === 'POST' && url.includes('/PostForm')) {
                Insider.eventManager.dispatch('init-manager:re-initialize');
            }
        });
    };

    self.init();
})({});
/* OPT-143989 END */