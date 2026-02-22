/* OPT-139169 START */
setTimeout(() => {
    let builderId = 0;

    if (Insider.browser.isDesktop()) {
        builderId = 591;
    } else if (Insider.browser.isMobile()) {
        builderId = 592;
    } else if (Insider.browser.isTablet()) {
        builderId = 592;
    }

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isUserLoggedIn = !Insider.systemRules.call('isUserLoggedIn');
    const controlGroup = Insider.campaign.isControlGroup(variationId);

    if (!controlGroup && isUserLoggedIn && variationId) {
        Insider.campaign.custom.show(variationId);
    }
}, 3000);

false;
/* OPT-139169 END */