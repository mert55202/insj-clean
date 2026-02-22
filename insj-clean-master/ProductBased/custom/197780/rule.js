/* OPT-197780 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 688 : 689;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-custom-hide-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.sc-hdoUXQ.sc-jFJsbO.gxDBjR.hvAQml',
        badgeSelector: '.sc-rZqKh.cYjPYZ',
    });

    self.init = () => {
        if (variationId &&
            Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            Insider.fns.onElementLoaded(selectors.badgeSelector, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.setDiscountBadge();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { style, goal, hide } = selectors;

        Insider.dom(`${ style }, ${ goal }`).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const { goal, hide } = selectors;

        const customStyle =
        `${ goal } p {
            justify-content: center !important;
            align-items: center !important;
            display: flex !important;
            margin: 0 !important;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setDiscountBadge = () => {
        const { appendLocation, badgeSelector } = selectors;
        const { hide, goal } = classes;

        const $badge =  Insider.dom(badgeSelector);
        const $clonnedBadge = $badge.clone();

        $badge.addClass(hide);
        $clonnedBadge.removeAttr('class').addClass(goal);
        Insider.dom(appendLocation).after($clonnedBadge);
    };

    self.init();
})({});
/* OPT-197780 END */