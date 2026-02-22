/* OPT-182454 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1799 : 1798;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        banner: 'https://web-image.useinsider.com/sporthink/defaultImageLibrary/17acfca7-4aba-4d7a-b521-d81a875e9a00-1738762356.jpeg',
        image: 'https://web-image.useinsider.com/sporthink/defaultImageLibrary/17acfca7-4aba-4d7a-b521-d81a875e9a00-1738762356.jpeg'
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        BannerAppendLocation: '.ems-prd-list-wrapper .ems-main-prd:eq(11)',
        ImageAppendLocation: '.ems-prd-list-wrapper .ems-main-prd:eq(10)',
    });

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.builtImage();
                self.builtBanner();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper } = selectors;

        const customStyle =
        `${ wrapper }  {
            width: 100% !important;
            padding: 10px 0px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.builtImage = () => {
        const { wrapper, goal } = classes;
        let outerHtml = '';

        outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <img src="${ config.image }">
        </div>`;

        Insider.dom(selectors.ImageAppendLocation).after(outerHtml);
    };

    self.builtBanner = () => {
        const { wrapper, goal } = classes;
        let outerHtml = '';

        outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <img src="${ config.banner }">
        </div>`;

        Insider.dom(selectors.BannerAppendLocation).after(outerHtml);
    };

    return self.init();
})({});
/* OPT-182454 END */