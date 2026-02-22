/* OPT-176591 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 111 : 110;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        prices: '[class*="variantPrice"]',
        badges: '[class*="variantLink"]'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                setTimeout(() => {
                    self.showCampaign();
                    self.setEvents();
                }, 999);
            }

            return true;
        }
    };

    self.showCampaign = () => {
        self.reset();
        self.setPrices();
    };

    self.reset = () => {
        const { style, wrapper, goal } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(goal).removeClass(classes.goal);
    };

    self.setPrices = () => {
        Insider.dom(selectors.prices).accessNodes((node) => {
            const $price = Insider.dom(node);

            $price.text($price.text().replace(/[^\d.,]/g, '')).addClass(classes.goal);
        });
    };

    self.setEvents = () => {
        Insider.eventManager.once(`resize.window:${ variationId }`, window,
            Insider.fns.debounce(() => {
                self.showCampaign();
            }, 100));

        Insider.eventManager.once(`touchstart.send:join:goal:${ variationId }`, selectors.badges, () => {
            Insider.campaign.custom.storeJoinLog(variationId);
            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });

        Insider.eventManager.once(`scroll.scroll:page:${ variationId }`, Insider.fns.debounce(() => {
            self.showCampaign();
        }, 50));
    };

    return self.init();
})({});
/* OPT-176591 END */