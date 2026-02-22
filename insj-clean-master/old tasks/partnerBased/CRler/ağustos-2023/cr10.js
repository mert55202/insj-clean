/* OPT-133001 START */
Insider.__external.listenHomePageServiceElementsOPT133001 = (config) => {
    'use strict';

    const self = {};
    const { builderId, clickGoalId, wrapperSelector, arrowSelector } = config;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const $serviceWrapper = Insider.dom('.serve');
    let isShownCampaign = false;

    self.init = () => {
        if (variationId) {
            self.setEvents();
        }
    };

    self.setEvents = () => {
        const isMobile = Insider.browser.isMobile();
        const eventType = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(`scroll.service:area:${ variationId }`, window, Insider.fns.throttle(() => {
            const scrollLimit = ((($serviceWrapper.offset() || []).top || 0) +
                ($serviceWrapper.height() || 0)) - window.innerHeight;

            if (window.scrollY > scrollLimit) {
                if (isMobile) {
                    Insider.fns.onElementLoaded(wrapperSelector, () => {
                        self.isShownCampaign();
                    }).listen();
                } else {
                    self.isShownCampaign();
                }
            }
        }, 200));

        Insider.eventManager.once(`${ eventType }.click:banner:${ variationId }`,
            `${ wrapperSelector }, ${ arrowSelector }`, () => {
                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, clickGoalId, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }
            });
    };

    self.isShownCampaign = () => {
        isShownCampaign && Insider.campaign.custom.show(variationId);

        isShownCampaign = true;
    };

    self.init();
};

true;
/* OPT-133001 END */

/* OPT-133001 START */
if (Insider.fns.isFunction(Insider.__external.listenHomePageServiceElementsOPT133001)) {
    Insider.__external.listenHomePageServiceElementsOPT133001({
        builderId: Insider.browser.isMobile() ? 427 : 426,
        clickGoalId: 77,
        wrapperSelector: '.serve__item > a:eq(0)',
        arrowSelector: '.serve__item .serve__item-link:eq(0)'
    });
} else {
    Insider.logger.log('Insider.__external.listenHomePageServiceElementsOPT133001 is not a function!!');
}

false;
/* OPT-133001 END */