/* OPT-148283 START */
((self) => {
    'use strict';

    const builderId = 213;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const socialProofConfig = {
        imageUrl: 'https://image.useinsider.com/default/action-builder/last-purchase.png',
        textPart1: 'Şu an bu sayfayı',
        textPart2: 'kişi inceliyor.'
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        contentWrapper: `ins-content-wrapper-${ variationId }`,
        imageWrapper: `ins-image-wrapper-${ variationId }`,
        textWrapper: `ins-text-wrapper-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        image: `ins-image-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce( (createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        partnerBanner: '.banner'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCSS();
                self.buildHTML();
                self.setEvent();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { style, previewWrapper } = selectors;

        Insider.dom(`${ style }, ${ previewWrapper }`).remove();
    };

    self.setCSS = () => {
        const { previewWrapper, contentWrapper, imageWrapper, textWrapper, closeButton, image } = selectors;
        const { style } = classes;

        const socialProofStyle =
        `${ previewWrapper } {
            z-index: 2147483647;
            box-sizing: border-box;
            width: 100%;
            height: 80px;
            position: relative;
        }
        ${ contentWrapper } {
            height: 100%;
            width: 100%;
            display: flex;
            flex-direction: row;
        }
        ${ imageWrapper } {
            background-color: #b7a5a5;
            width: 25%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ image } {
            width: 80px;
            height: 80px;
        }
        ${ textWrapper } {
            height: 100%;
            width: 100%;
            padding: 10px;
            display: flex;
            align-items: center;
            font-size: 12px;
            width: 75%;
        }
        ${ closeButton } {
            position: absolute;
            right: 10px;
            top: 10px;
            cursor: pointer;
            font-weight: bold;
            color: #2C3546;
            font-size: 14px;
            font-family: sans-serif !important;
        }`;

        Insider.dom('<style>').addClass(style).html(socialProofStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { previewWrapper, goal, contentWrapper, imageWrapper, textWrapper, closeButton, image } = classes;
        const { partnerBanner } = selectors;
        const { imageUrl, textPart1, textPart2 } = socialProofConfig;

        const socialProofHtml =
        `<div class="${ previewWrapper } ${ goal }">
            <div class="${ contentWrapper }">
                <div class="${ imageWrapper }">
                    <img class="${ image }" src="${ imageUrl }">
                </div>
                <div class="${ textWrapper }">
                    ${ textPart1 } ${ self.getRandomViewValue(6, 15) } ${ textPart2 }
                </div>
            </div>
            <div class="${ closeButton }">x</div>
        </div>`;

        Insider.dom(partnerBanner).after(socialProofHtml);
    };

    self.getRandomViewValue = (minValue, maxValue) => Math.floor(Math.random() * (maxValue - minValue + 1) + minValue);

    self.setEvent = () => {
        const { previewWrapper, closeButton } = selectors;

        Insider.eventManager.once(`click.social:proof:${ variationId }`, previewWrapper, () => {
            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });

        Insider.eventManager.once(`click.close:social:proof:${ variationId }`, closeButton, () => {
            Insider.utils.opt.sendCustomGoal(builderId, 166, false);

            setTimeout(() => {
                Insider.dom(previewWrapper).remove();
            }, 500);
        });
    };

    return self.init();
})({});
/* OPT-148283 END */