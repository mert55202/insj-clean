/* OPT-140675 START */
((self) => {
    'use strict';

    const builderId = 796;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-style-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        addMargin: `.ins-preview-wrapper-${ variationId } ~ .product-col-2-content .promotion`
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
        }
    };

    self.reset = () => {
        Insider.dom(selectors.style).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.addMargin } {
            margin-bottom: 12rem;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.init();
})({});

true;
/* OPT-140675 END */