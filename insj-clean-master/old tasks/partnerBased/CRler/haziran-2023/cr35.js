/* OPT-117444 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 53 : 52;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let offsetValue = 0; /* OPT-119293 */

    const classes = {
        stickyHeader: `ins-sticky-header-${ variationId }`,
        filter: `ins-filter-${ variationId }`,
        style: `ins-custom-banner-style-${ variationId }`,
        topStyle: `ins-top-style-${ variationId }`,
        backgroundStyle: `ins-background-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const partnerSelectors = {
        navigationBar: '#bc-transparent-nav',
        navigationBarContainer: '#navbar-container',
        stickyBar: '.uk-sticky',
        logo: isMobile ? 'a#ec-logo-mobile' : 'a#ec-logo-desktop' /* OPT-121142 */
    };

    /* OPT-119293 START */
    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});
    /* OPT-119293 END */

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCss();
            self.setEvent();

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { stickyHeader, style } = selectors;

        Insider.dom(`${ stickyHeader }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { stickyHeader, topStyle, backgroundStyle, filter } = selectors;

        /* OPT-121142 START */
        Insider.fns.onElementLoaded(
            Insider.dom('.ins-sticky-wrapper #ins-responsive-banner').parents('.ins-preview-wrapper'), () => {
                offsetValue = Insider.dom('.ins-sticky-wrapper #ins-responsive-banner')
                    .parents('.ins-preview-wrapper').height();
            }).listen();
        /* OPT-121142 END */

        const style =
        `${ stickyHeader } {
            position: fixed !important;
        }
        ${ topStyle } {
            top: ${ offsetValue }px !important; /* OPT-119293 */
            z-index: 9 !important;
            background-color: #ffff !important;
            width: 100%;
        }
        ${ backgroundStyle } {
            background-color: unset !important;
        }
        ${ filter } {
            filter: brightness(0%) !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setEvent = () => {
        Insider.eventManager.once(`scroll.page:behaviour:${ variationId }`, window, Insider.fns.throttle(() => {
            /* OPT-121142 START */
            Insider.dom(selectors.style).remove();

            self.buildCss();
            /* OPT-121142 END */
            self.addRemoveStyleClasses();
        }, 50));
    };

    self.addRemoveStyleClasses = () => {
        const { stickyHeader, topStyle, backgroundStyle, filter, join } = classes;
        const { navigationBar, navigationBarContainer, stickyBar, logo } = partnerSelectors; /* OPT-121142 */

        Insider.dom(navigationBar).addClass(stickyHeader);

        if ((Insider.dom(navigationBar).offset() || {}).top !== offsetValue) { /* OPT-119293 */
            Insider.dom(navigationBar).addClass(topStyle);
            Insider.dom(navigationBarContainer).addClass(join);
            Insider.dom(`${ navigationBar } ${ stickyBar }`).addClass(backgroundStyle);
            Insider.dom(`${ logo }, ${ stickyBar } li a`).addClass(filter); /* OPT-121142 */
        } else {
            Insider.dom(navigationBar).removeClass(`${ topStyle } ${ stickyHeader }`);
            Insider.dom(`${ logo }, ${ stickyBar } li a`).removeClass(filter); /* OPT-121142 */
            Insider.dom(`${ navigationBar } ${ stickyBar }`).removeClass(backgroundStyle);
        }
    };

    variationId && setTimeout(() => self.init(), 500); /* OPT-119293 */
})({});

false;
/* OPT-117444 END */