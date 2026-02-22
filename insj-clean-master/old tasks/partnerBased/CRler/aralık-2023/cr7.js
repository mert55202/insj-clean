/* OPT-145260 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1731 : 1732;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const wrapper = `.ins-content-wrapper-${ variationId }`;
    const storyScrollTime = 20 * 1000;
    let storyInterval;

    const selectors = {
        storyWrapper: `${ wrapper } .ins-stories.ins-sortable-container`,
        storySelector: `${ wrapper } .ins-wrap-story .ins-story`,
        wrapStory: `${ wrapper } .ins-stories.ins-sortable-container .ins-wrap-story`
    };

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setStoryInterval();
                self.clearStoryInterval(storyScrollTime);
                self.setEvents();
            }

            return true;
        }
    };

    self.setStoryInterval = () => {
        const { storyWrapper, wrapStory } = selectors;

        storyInterval = setInterval(() => {
            const itemWidth = Insider.dom(`${ wrapStory }`).outerWidth();
            const storyWrapperSettings = Insider.dom(storyWrapper).nodes[0];
            const scrollPosition = storyWrapperSettings.scrollLeft;
            const storyScrollWidth = storyWrapperSettings.scrollWidth;
            const storyClientWidth = storyWrapperSettings.clientWidth;
            const isScrollable = (storyScrollWidth !== scrollPosition + storyClientWidth);
            const scrollAmount = (scrollPosition === 0 ? scrollPosition + 15 : scrollPosition) + itemWidth;

            Insider.dom(storyWrapper).animate({
                scrollLeft: self.listenScroll(isScrollable, scrollAmount)
            }, 200);
        }, 3 * 1000);
    };

    self.listenScroll = (isScrollable, scrollAmount) => {
        if (isScrollable) {
            return scrollAmount;
        }

        self.clearStoryInterval(0);

        return 0;
    };

    self.clearStoryInterval = (timeout) => {
        setTimeout(() => clearInterval(storyInterval), timeout);
    };

    self.setEvents = () => {
        const { storyWrapper, storySelector } = selectors;
        const eventType = isMobile ? 'touchstart' : 'click';

        Insider.eventManager.once(`${ eventType }.stop:story:${ variationId }`, storyWrapper, () => {
            self.clearStoryInterval(0);
        });

        Insider.eventManager.once(`orientationchange.orientation:change:${ variationId }`, window,
            Insider.fns.debounce(() => {
                window.innerWidth < 768 && Insider.dom(storySelector).css('width', '112.5px', 'important');
            }, 333));
    };

    return self.init();
})({});
/* OPT-145260 END */