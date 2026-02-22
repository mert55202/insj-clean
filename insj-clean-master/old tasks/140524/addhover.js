/* OPT-140524 START */
((self) => {
    'use strict';

    const builderId = 797;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        customHover: `ins-custom-hover${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-hover-style${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.banner-container .banner-image',
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCss();
            self.addClass();
        }

        self.addGoal();
    };

    self.reset = () => {
        const { customHover, style, goal } = selectors;
        const { customHover: hoverClass, goal: goalClass } = classes;

        Insider.dom(`${ customHover }, ${ goal } `).removeClass(`${ hoverClass }, ${ goalClass } `);
        Insider.dom(`${ style }`).remove();
    };

    self.buildCss = () => {

        const style =
        `${ selectors.customHover }:hover {
            opacity: .75;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.addClass = () => {
        Insider.dom(selectors.appendLocation).addClass(`${ classes.customHover }`);
    };

    self.addGoal = () => {
        Insider.dom(selectors.appendLocation).addClass(`${ classes.goal }`);
    };

    self.init();
})({});

true;
/* OPT-140524 END */