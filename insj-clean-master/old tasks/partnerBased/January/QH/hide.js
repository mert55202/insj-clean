/* QH-112211 START */
((self) => {
    'use strict';

    const builderId = 217;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        hide: `ins-hide-${ variationId }`,
        padding: `ins-padding-${ variationId }`,
        style: `ins-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.manipulateDOM();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.hide }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.hide } {
            display: none !important;
        }
        ${ selectors.padding } {
            padding: 0 0.75rem !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.manipulateDOM = () => {
        Insider.dom('.vtex-shelf-1-x-shelfContentContainer').addClass(classes.hide);
        Insider.dom('.vtex-shelf-1-x-relatedProducts').addClass(classes.padding);
    };

    self.init();
})({});

true;
/* QH-112211 END */