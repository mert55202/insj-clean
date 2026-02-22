/* OPT-144924 START */
((self) => {
    'use strict';

    const builderId = 2359;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        redirectLink: 'https://web.hh-online.jp/fashion/special.html?fkey=hf_special_sale',
        bannerImage: 'https://image.useinsider.com/hankyuhyakkaten/defaultImageLibrary/banner-1701866072.png'
    };
    const classes = {
        wrapper: `ins-custom-wrapper-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        bannerImage: `ins-banner-image-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`
    };
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector ), {});

    self.init = () => {
        if (variationId && !((Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).closed)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, closeButton, bannerImage } = selectors;

        const customStyle =
        `${ wrapper } {
            width: 300px;
            position: fixed;
            right: 0;
            z-index: 999999999999999;
            top: calc(50% - 14px);
        }
        ${ closeButton } {
            font-size: 32px;
            position: absolute;
            right: 0px;
            top: -9px;
            font-weight: bold;
            cursor: pointer;
            color: #ffffff;
            font-family: 'Times New Roman';
        }
        ${ bannerImage } {
            width: 100%;
            opacity: 1 !important;
        }
        ${ wrapper } a {
            display: block;
            width: 100%;
            height: 100%;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, join, closeButton, bannerImage: bannerImageClass } = classes;
        const { redirectLink, bannerImage } = config;

        const html =
        `<div class="${ wrapper } ${ join }">
            <div class="${ closeButton }">×</div>
            <a href="${ redirectLink }"><img class="${ bannerImageClass }" src="${ bannerImage }"></a>
        </div>`;

        Insider.dom('body').after(html);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.close:pop:up:${ variationId }`, selectors.closeButton, () => {
            Insider.campaign.info.storeCloseLog(variationId);

            self.reset();
        });
    };

    return self.init();
})({});
/* OPT-144924 END */