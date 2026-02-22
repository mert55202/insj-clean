/* OPT-145319 START */
((self) => {
    'use strict';

    const builderId = 495;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const pathNames = [
        '/dresses', '/blazers', '/shorts', '/tops', '/vests', 'collections/clothing'
    ];

    const classes = {
        underlineEffect: `ins-custom-underline-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: '.sticky.top-16',
        contentWrapper: `ins-content-wrapper-${ variationId }`
    });

    const currentPath = pathNames.find((pathname) => Insider.fns.hasParameter(pathname)) || '';

    self.init = () => {
        if (variationId && !Insider.fns.isEmptyString(currentPath)) {
            Insider.fns.onElementLoaded('#searchspring-init > div > div:first', () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                }

                Insider.campaign.info.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        Insider.dom(selectors.underlineEffect).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.underlineEffect } {
            text-decoration: underline;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.init();
})({});
/* OPT-145319 END */