/* OPT-135919 START */
((self) => {
    'use strict';

    const builderId = 43;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        indexChanged: `ins-index-changed-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            Insider.fns.onElementLoaded(selectors.previewWrapper, () => {
                self.reset();
                self.buildCSS();
                self.addClass();
            }).listen();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }`).remove();
        Insider.dom(selectors.previewWrapper).removeClass(classes.indexChanged);
    };

    self.buildCSS = () => {
        const customStyle =
            `${ selectors.indexChanged } { 
                z-index: 399 !important;
            }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addClass = () => {
        Insider.dom(selectors.previewWrapper).addClass(classes.indexChanged);
    };

    self.init();
})({});

true;
/* OPT-135919 END */