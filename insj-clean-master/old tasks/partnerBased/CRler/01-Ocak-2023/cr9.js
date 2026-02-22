/* OPT-147874 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 418 : 419;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const remainingTimeStorageName = `ins-five-minute-click-storage-${ variationId }`;
    const remainingTimeStorage = Insider.storage.session.get(remainingTimeStorageName) || { isClicked: false };
    const $partnerButtonElement = Insider.dom('.click-to-call-btn');
    const goalClass = `sp-custom-${ variationId }-1`;

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId) && !remainingTimeStorage.isClicked) {
                self.reset();
                self.checkTime();
            }

            return true;
        }
    };

    self.reset = () => {
        $partnerButtonElement.removeClass(goalClass);
    };

    self.checkTime = () => {
        const fiveMinutes = 5 * 60 * 1000;

        setTimeout(() => {
            remainingTimeStorage.isClicked = true;

            self.setStorage(remainingTimeStorageName, remainingTimeStorage);

            $partnerButtonElement.addClass(goalClass).click();
        }, fiveMinutes);
    };

    self.setStorage = (name, value) => {
        Insider.storage.session.set({
            name,
            value
        });
    };

    return self.init();
})({});
/* OPT-147874 END */