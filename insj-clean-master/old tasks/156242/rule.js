/* OPT-156242 START */
((self) => {
    'use strict';

    const builderId = 942;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        customOverlay: `ins-custom-overlay-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        eurekaWrapper: `.ins-preview-wrapper-${ variationId }:visible`,
        pageWrapper: '.page-wrapper',
        searchIcon: '.header-search',
        searchInput: '#insider-search-input'
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            Insider.dom(selectors.eurekaWrapper).exists() ? self.buildHTML() : self.reset();
            self.setEvent();

            return true;
        }
    };

    self.reset = () => {
        const { customOverlay, style } = selectors;

        Insider.dom(`${ customOverlay }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.customOverlay } {
            background-color: black;
            opacity: 0.6;
            width: 100%;
            height: 100%;
            position: fixed;
            top: 0;
            left: 0;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { customOverlay } = classes;

        const html =
        `<div class="${ customOverlay }"></div>`;

        Insider.dom('body').append(html);
    };

    self.setEvent = () => {
        const { pageWrapper, customOverlay, searchIcon } = selectors;

        Insider.eventManager.once(`click.ins:page:${ variationId }`,
            `${ pageWrapper }, ${ customOverlay }, ${ searchIcon }`, () => {
                setTimeout(() => {
                    self.init();
                }, 100);
            });

        Insider.eventManager.once(`click.ins:search:icon:${ variationId }`, `${ searchIcon }`, () => {
            Insider.dom(selectors.searchInput).click();
        });
    };

    return self.init();
})({});
/* OPT-156242 END */