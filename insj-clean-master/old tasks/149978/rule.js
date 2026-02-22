/* OPT-149978 START */
((self) => {
    'use strict';

    const builderId = 658;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        banner: `ins-banner-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
    };

    const config = {
        href: 'https://www.samsungebiz.com/welfare/familymall/galaxybook4_review?cid=allbanner',
        image: 'https://image.useinsider.com/samsungebizcom/defaultImageLibrary/%ED%94%8C%EB%A1%9C%ED%8C%85%20PC_all-1706512985.png',
        imageText: 'Galaxy Book4 구매하신 고객님! 추가 선물을 드려요 지금 바로 확인하기',
        closeButton: '&#10005;'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocaiton: '.order-process.circle-steps'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setEvent();
                self.buildCSS();
                self.buildHTML();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, banner } = selectors;

        Insider.dom(`${ style }, ${ banner }`).remove();
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.close:button:${ variationId }`, selectors.closeButton, () => {
            Insider.campaign.info.storeCloseLog(variationId);

            self.reset();
        });
    };

    self.buildCSS = () => {
        const { banner, closeButton } = selectors;

        const customStyle =
        `${ banner } {
            position: fixed;
            top: 40%;
            right: 0px;
            z-index: 3;
        }${ closeButton } {
            position: absolute;
            top: 30px;
            border-radius: 30px;
            background: gray;
            color: #ffffff;
            padding: 5px;
            cursor: pointer;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { banner, closeButton, goal } = classes;
        const { href, imageText, image, closeButton: closeButtonConfig } = config;

        const customBanner =
        `<div class="${ banner }">
            <a class="${ goal }" href="${ href }" data-omni-type="microsite_insider" >
                <img src="${ image }" alt="${ imageText }">
            </a>
            <div class="${ closeButton }">${ closeButtonConfig }</div>
        </div>`;

        Insider.dom(selectors.appendLocaiton).append(customBanner);
    };

    return self.init();
})({});
/* OPT-149978 END */