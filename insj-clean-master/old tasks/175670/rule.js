/* OPT-175472 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 567 : 576;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        changedVisiblity: `ins-changed-visiblity-${ variationId }`
    };
    const selectors = {
       
    };


    self.init =() => {
        if (variationId) {
            self.reset();
            self.buildHtml();
        }
    }

    self.
    

    return self.init();
})({});
/* OPT-175472 END */