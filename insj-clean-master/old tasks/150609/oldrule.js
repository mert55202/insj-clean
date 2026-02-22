/* OPT-135773 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 3783 : 3784;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-seat-map-seen-${ variationId }`;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, { deleteElements: '.seat_passenger_data span.ng-star-inserted' });

    self.init = () => {
        if (variationId && !Insider.storage.localStorage.get(storageName)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.setDisplay();
            }

            return true;
        }
    };

    self.reset = () => {
        const { hide } = classes;
        const { deleteElements } = selectors;

        Insider.dom(deleteElements).removeClass(hide);
    };

    self.buildCSS = () => {
        const { style } = classes;
        const { hide } = selectors;

        const customStyle =
        `${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.setDisplay = () => {
        const { hide } = classes;
        const { deleteElements } = selectors;

        Insider.fns.onElementLoaded(deleteElements, () => {
            Insider.dom(deleteElements).addClass(hide);

            self.setStorage();
        }).listen();
    };

    self.setStorage = () => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true
        });
    };

    return self.init();
})({});
/* OPT-135773 END */