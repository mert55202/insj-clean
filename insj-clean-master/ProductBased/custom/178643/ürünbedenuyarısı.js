/* OPT-138352 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1834 : 1833; /* OPT-178643 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const productSKU = window?.productDetailModel?.stockCode ?? ''; /* OPT-164364 */

    /* QH-140392 START */
    const bigSizeProducts = Insider.__external.bigSizeProducts164364 || [];
    const smallSizeProducts = Insider.__external.smallSizeProducts164364 || [];
    /* OPT-140392 END */

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        badgeWrapper: `ins-badge-wrapper-${ variationId }`,
        badgeText: `ins-badge-text-${ variationId }`,
        badgeIcon: `ins-badge-icon-${ variationId }`,
    };

    const config = {
        text: {
            bigSizeText: 'Kullanıcıların çoğu 1 beden küçük almanızı öneriyor.',
            smallSizeText: 'Kullanıcıların çoğu 1 beden büyük almanızı öneriyor.',
        },
        imageUrl: 'https://image.useinsider.com/armine/defaultImageLibrary/bedenicon-1698065200.png',
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerAppendElement: '#divUrunEkSecenek', /* ZEN-167440 */
        secondPartnerAppendElement: '.TopList',
    });

    self.init = () => {
        if (variationId && (bigSizeProducts.includes(productSKU.split('-')[0]) || smallSizeProducts.includes(productSKU.split('-')[0]))) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.checkProductSize();
                self.buildCSS();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, badgeWrapper } = selectors;

        Insider.dom(`${ style }, ${ badgeWrapper }`).remove();
    };

    self.checkProductSize = () => {
        const { smallSizeText, bigSizeText } = config.text;

        /* OPT-164364 START */
        if (Insider.fns.has(smallSizeProducts, productSKU)) {
            self.buildHTML(smallSizeText);
        } else if (Insider.fns.has(bigSizeProducts, productSKU)) {
            self.buildHTML(bigSizeText);
        } else if (smallSizeProducts.some((productId) => productId.split('-')[0] === productSKU.split('-')[0])) {
            self.buildHTML(smallSizeText);
        } else if (bigSizeProducts.some((productId) => productId.split('-')[0] === productSKU.split('-')[0])) {
            self.buildHTML(bigSizeText);
        }
        /* OPT-164364 END */
    };

    self.buildCSS = () => {
        const { badgeWrapper, badgeIcon, badgeText } = selectors;

        const customStyle =
        `${ badgeWrapper } {
            float: left;
            width: 100%;
            background: #eeeeee;
            color: #000;
            font-size: 12px;
            border-radius: 10px;
            line-height: 31px;
            font-weight: 500;
            margin-top: 15px;
            height: 30px;
            text-align: center;
            justify-content: center;
            display: flex;
            align-items: center;
        }
        ${ badgeIcon } {
            float: left;
            background: url(${ config.imageUrl })no-repeat center center;
            background-size: 25px;
            width: 35px;
            height: 35px;
            border-radius: 6px;
            font-size: 0;
            padding: 0;
        }
        @media (max-width: 1300px) {
            ${ badgeText } {
                font-size: 10px;
            }
        }
        @media (max-width: 330px) {
            ${ badgeText } {
                font-size: 9px;
            }
        }
        @media (min-width: 600px) and (max-width: 1160px) {
            ${ badgeWrapper } {
                line-height: 12px;
                height: 35px;
            }
            ${ badgeText } {
                margin-top: 5px;
            }
        }
        @media (max-width: 768px) {
            .BedenT {
                top: 50px !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (text) => {
        const { badgeWrapper, badgeText, badgeIcon, goal } = classes;
        const { partnerAppendElement, secondPartnerAppendElement } = selectors;
        const $partnerAppendElement = Insider.dom(partnerAppendElement);

        const html =
        `<div class="${ badgeWrapper } ${ goal }">
            <div class="${ badgeIcon }"></div>
            <div class="${ badgeText }">${ text }</div>
        </div>`;

        $partnerAppendElement.exists() ? $partnerAppendElement.prepend(html) : Insider.dom(secondPartnerAppendElement)
            .after(html);
    };

    return self.init();
})({});
/* OPT-138352 END */