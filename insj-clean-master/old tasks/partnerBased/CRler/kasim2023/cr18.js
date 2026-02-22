/* OPT-142717 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 2736 : 2628;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const sessionStorageName = `ins-user-made-query-${ variationId }`;

    self.init = () => {
        self.checkExitIntent();
        self.setEvent();
    };

    self.checkExitIntent = () => {
        if (isMobile) {
            Insider.utils.onFastScroll(() =>
                !self.checkEventStatus() && !Insider.storage.session.get(sessionStorageName)
                    && Insider.campaign.info.show(variationId));
        } else {
            Insider.utils.onExitIntended(variationId, () =>
                !self.checkEventStatus() && !Insider.storage.session.get(sessionStorageName)
                    && Insider.campaign.info.show(variationId));
        }
    };

    self.checkEventStatus = () => (window.dataLayer || []).some((element) =>
        element.eventAction === 'Adres Sorgulama' && element.eventLabel === 'Success');

    self.setEvent = () => {
        Insider.eventManager.once(`click.query:button:${ variationId }`, '#address-query', () => {
            setTimeout(() => {
                if (self.checkEventStatus()) {
                    Insider.storage.session.set({
                        name: sessionStorageName,
                        value: true
                    });
                }
            }, 2000);
        });
    };

    self.init();
})({});

false;
/* OPT-142717 END */