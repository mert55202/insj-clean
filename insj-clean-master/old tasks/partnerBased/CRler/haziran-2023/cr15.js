/* OPT-117699 START */
((self) => {
    'use strict';

    const builderId = 983;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        bannerWrapper: `ins-banner-wrapper-${ variationId }`,
        bannerContainer: `ins-banner-container-${ variationId }`,
        style: `ins-custom-banner-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCss();
            self.buildHtml();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        Insider.dom(`${ selectors.bannerWrapper }, ${ selectors.style }`).remove();
    };

    self.buildCss = () => {
        const { bannerWrapper, bannerContainer } = selectors;
        const style =
        `${ bannerWrapper } {
            width: 100%;
            display: flex;
            cursor: pointer;
            grid-column: span 3;
            justify-content: center;
            align-items: center;
        }
        ${ bannerContainer } {
            display: flex !important;
            position: relative !important;
            align-items: center;
            justify-content: center;
        }
        ${ bannerContainer } img {
            width: 100%;
            padding: 6px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const bannerImage = 'https://image.useinsider.com/kroton/defaultImageLibrary/kroton_unopar_aon_generica_pim_ENEM-inscritos_360x416-1677772396.jpeg';
        const redirectLink = 'https://www.vestibulares.com.br/unopar/area-candidato/login';
        const { bannerWrapper, bannerContainer, join } = classes;

        const html =
        `<div class="${ bannerWrapper } ${ join }">
            <a class="${ bannerContainer }" href="${ redirectLink }">
                <img src="${ bannerImage }">
            </a>
        </div>`;

        Insider.dom('.home-banners div:eq(0)').after(html);
    };

    variationId && self.init();
})({});

false;
/* OPT-117699 END */