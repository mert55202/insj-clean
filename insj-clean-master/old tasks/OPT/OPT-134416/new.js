/* OPT-134416 START */
((self) => {
    'use strict';

    const language = Insider.systemRules.call('getLang');
    const isLanguageEnglish = language === 'en_US';
    const builderId = {
        mobile: isLanguageEnglish ? 514 : 515,
        web: isLanguageEnglish ? 451 : 453
    }[Insider.browser.getPlatform()];

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        customWrapper: `ins-main-wrapper-${ variationId }`,
        popupText: `ins-popup-text-${ variationId }`,
        buttonsWrapper: `ins-buttons-wrapper-${ variationId }`,
        acceptButton: `ins-accept-button-${ variationId }`,
        declineButton: `ins-decline-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: 'body'
    });

    const config = {
        en_US: {
            popupTextContent: 'Enjoy a luxurious and financially independent retirement by exploring the right investment strategy for you',
            acceptButtonText: 'Use Retirement Calculator',
            declineButtonText: 'Later',
            redirectionLink: 'https://tfoco.com/en/financial-tools/retirement-calculator'
        },
        ar_AR: {
            popupTextContent: 'استمتعوا باستقلالية مالية وتقاعد مترف عبر إيجاد الاستراتيجية الاستثمارية المناسبة لكم',
            acceptButtonText: 'استخدموا حاسبتنا المالية',
            declineButtonText: 'لاحقاً',
            redirectionLink: 'https://tfoco.com/ar/financial-tools/retirement-calculator'
        }
    }[language];

    self.init = () => {
        //if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                //self.sendRequest();
                self.reset();
                self.setCss();
                self.buildHtml();
            }
        //}
    };

    self.reset = () => {
        const { customWrapper, style } = selectors;

        Insider.dom(`${ customWrapper }, ${ style }`).remove();
    };

    self.setCss = () => {
        const { customWrapper, popupText, buttonsWrapper, acceptButton, declineButton } = selectors;

        const style =
        `${ customWrapper } {
            display: flex;
            width: 340px;
            padding: 25px;
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
            border-radius: 6px;
            border: 1px solid #2B363B;
            background: linear-gradient(31deg, #1B2123 0%, #283134 100%);
            position: fixed;
            ${ isLanguageEnglish ? 'left: 20px;' : 'right: 20px;' }
            bottom: 20px;
        }
        ${ popupText } {
            color: #ffffff;
            font-family: Gotham Book;
            font-size: 18px;
            font-style: normal;
            font-weight: 400;
            line-height: 20px;
        }
        ${ buttonsWrapper } {
            display: flex;
            align-items: center;
            gap: 20px;
        }
        ${ acceptButton } {
            display: flex;
            padding: 10px 12px;
            justify-content: center;
            align-items: center;
            color: #1A1A1A;
            font-family: Gotham Medium;
            font-size: 14px;
            font-style: normal;
            font-weight: 500;
            line-height: 120%;
            border-radius: 2px;
            background: #B99855;
            text-decoration: none;
        }
        ${ declineButton } {
            display: flex;
            width: 81px;
            padding: 0px 4px;
            justify-content: center;
            align-items: center;
            gap: 8px;
            color: #748387;
            font-family: Gotham Medium;
            font-size: 16px;
            font-style: normal;
            font-weight: 500;
            line-height: 120%;
            text-decoration-line: underline;
            cursor: pointer;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.buildHtml = () => {
        const { customWrapper, popupText, buttonsWrapper, acceptButton, declineButton } = classes;
        const { popupTextContent, acceptButtonText, declineButtonText, redirectionLink } = config;

        const html =
        `<div class="${ customWrapper }">
            <div class="${ popupText }">${ popupTextContent }</div>
            <div class="${ buttonsWrapper }">
                <a href="${ redirectionLink }" class="${ acceptButton }">${ acceptButtonText }</a>
                <div class="${ declineButton }">${ declineButtonText }</div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(html);
    };

    self.init();
})({});

false;
/* OPT-134416 END */