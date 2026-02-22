/* OPT-161868 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 3 : 5;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        searchContainer: `ins-custom-search-container-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: '.search-template',
        eurekaWrapper: `.ins-preview-wrapper-${ variationId }`,
        notificationContent: `.ins-notification-content-${ variationId }`,
        showButton: '.ins-show-button',
        hideEureka: '.ins-eureka-hide'
    });

    self.init = () => {
        if (variationId ) {
            if (!Insider.campaign.isControlGroup(variationId)){
                self.reset();
                self.buildCSS();
                self.adjustEureka();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, searchContainer } = selectors;
        const { searchContainer: containerClass} = classes;

        Insider.dom(style).remove();
        Insider.dom(searchContainer).removeClass(containerClass)
    };

    self.buildCSS = () => {
        const { searchContainer, showButton, hideEureka } = selectors;

        let customStyle =
        `${ searchContainer } {
            display: block !important;
         }
        ${ showButton } {
                display: block !important;
        }
        ${ hideEureka } {
            display: none !important;
            visibility: hidden !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.adjustEureka = () => {
        const { appendLocation, eurekaWrapper, notificationContent } = selectors;

        Insider.fns.onElementLoaded(appendLocation, () => {
            Insider.fns.onElementLoaded(eurekaWrapper, () => {
                Insider.dom(eurekaWrapper).appendTo(appendLocation);
                Insider.dom(appendLocation).addClass(classes.searchContainer);
                Insider.dom(notificationContent).css('box-shadow','none');
            }).listen();
        }).listen();

    };

     return self.init();
})({});
/* OPT-161868 END */