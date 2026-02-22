/* OPT-176399 START */
((self) => {
    'use strict';

    const builderId = 36;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        banners: '.levelTwo-root a',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setGoal();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        Insider.dom(selectors.goal).removeClass(classes.goal);
    };

    self.setGoal = () => {
        Insider.dom(selectors.banners).addClass(classes.goal);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.banner:${ variationId }`, selectors.banners, (event) => {
            window.location.href = Insider.dom(event.currentTarget).attr('href');
        });
    };

    return self.init();
})({});
/* OPT-176399 END */