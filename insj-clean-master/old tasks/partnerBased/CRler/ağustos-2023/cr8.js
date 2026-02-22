/* OPT-131654 END */
Insider.__external.CreateUtmCampaignOpt131654 = function (config) {
    'use strict';

    const self = {};
    const isMobile = Insider.browser.isMobile();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(config.builderId);
    const storageName = `ins-campaign-seen-${ variationId }`;
    const storageData = Insider.storage.localStorage.get(storageName) || false;
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const utmCampaignFirstTouch = Insider.storage.localStorage.get('ins-user-utm-campaign-first-touch-131656') || '';
    const userHasUtmParameter = utmCampaignFirstTouch.includes(config.utmParameter);
    const classes = {
        wrapper: `ins-custom-popup-wrapper-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        questionText: `ins-popup-question-text-${ variationId }`,
        buttonContainer: `ins-custom-button-container-${ variationId }`,
        leftButton: `ins-popup-left-button-${ variationId }`,
        rightButton: `ins-popup-right-button-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((partnerSelectors, key) => {
        partnerSelectors[key] = `.${ classes[key] }`;

        return partnerSelectors;
    }, {});

    self.init = () => {
        if (variationId && userHasUtmParameter) {
            if (!storageData && !isControlGroup) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            (isControlGroup || !storageData) && Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { wrapper, style, overlay } = selectors;

        Insider.dom(`${ wrapper }, ${ overlay }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { overlay, wrapper, buttonContainer, leftButton, rightButton } = selectors;
        const isLanguageEnglish = Insider.systemRules.call('getLang') === 'en_US';
        let leftPosition = 0;

        if (isLanguageEnglish) {
            leftPosition = isMobile ? '50%' : '85%';
        } else {
            leftPosition = isMobile ? '50%' : '15%';
        }

        const style =
        `${ wrapper } {
            display: flex;
            width: ${ isMobile ? '95vw' : '340px' };
            padding:${ isMobile ? '25px' : '30px' };
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
            position: fixed;
            transform: translate(-50%, -50%);
            left: ${ leftPosition };
            bottom: -60px;
            border-radius: 6px;
            border: 1px solid var(--light-slate-grey-light-slate-grey-900, #2B363B);
            background: linear-gradient(31deg, #1B2123 0%, #283134 100%);
            z-index: 99999999999;
        }
        ${ overlay } {
            position: fixed;
            left: 0;
            top: 0;
            width: 100vw;
            height: 100vh;
            background-color: #000000e3;
            z-index: 9999999999;
        }
        ${ buttonContainer } {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: ${ isMobile ? '13px' : '15px' };
        }
        ${ leftButton } {
            display: flex;
            padding: 10px 12px;
            justify-content: center;
            align-items: center;
            gap: 8px;
            border-radius: 2px;
            background: var(--primary-primary-500-brand, #B99855);
            cursor: pointer;
            color: #000000;
        }
        ${ rightButton } {
            display: flex;
            width: 81px;
            padding: 0px 4px;
            justify-content: center;
            align-items: center;
            gap: 8px;
            color: #748387;
            cursor: pointer;
            background-color: transparent;
            text-decoration: underline;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { overlay, wrapper, rightButton, leftButton, buttonContainer, goal, questionText } = classes;

        const html =
        `<div class="${ overlay }"></div>
        <div class="${ wrapper } ${ goal }">
            <div class="${ questionText }">${ config.questionText }</div>
            <div class="${ buttonContainer }">
                <a href="${ config.leftButtonLink }" target="_blank" class="${ leftButton } ${ goal }">${ config.leftButtonText }</a>
                <a class="${ rightButton }">${ config.rightButtonText }</a>
            </div>
        </div>`;

        Insider.dom('body').after(html);
    };

    self.setEvents = () => {
        const { overlay, rightButton, leftButton } = selectors;

        Insider.eventManager.once(`click.overlay:or:close:button:${ variationId }`, `${ overlay }, ${ rightButton }`, () => {
            self.reset();
            self.setStorage();
        });

        Insider.eventManager.once(`click.left:button:${ variationId }`, `${ leftButton }`, () => {
            self.setStorage();
        });
    };

    self.setStorage = () => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 14
        });
    };

    self.init();
};

true;
/* OPT-131654 END */

/* OPT-131654 START */
const isLanguageEnglish = Insider.systemRules.call('getLang') === 'en_US';
const builderId = {
    mobile: isLanguageEnglish ? 448 : 513,
    web: isLanguageEnglish ? 447 : 449
}[Insider.browser.getPlatform()];

const configSolutions = {
    builderId: builderId,
    utmParameter: 'osol',
    questionText: isLanguageEnglish ? 'Which investment solution is the right one for you?' : 'ما الحل الاستثماري المناسب لاحتياجاتكم؟',
    rightButtonText: isLanguageEnglish ? 'Later' : 'لاحقاً',
    leftButtonText: isLanguageEnglish ? 'Explore Our Solutions' : 'تصفحوا حلولنا',
    leftButtonLink: isLanguageEnglish ? 'https://tfoco.com/en/what-we-offer' : 'https://tfoco.com/ar/what-we-offer',
};

setTimeout(() => {
    if (Insider.fns.isFunction(Insider.__external.CreateUtmCampaignOpt131654)) {
        Insider.__external.CreateUtmCampaignOpt131654(configSolutions);
    } else {
        Insider.logger.log('Insider.__external.CreateUtmCampaignOpt131654 is not a function');
    }
}, 2000);

false;
/* OPT-131654 END */

/* OPT-131656 START */
((self) => {
    'use strict';

    const getAttributesPayload = {
        partner_name: Insider.partner.name,
        insider_id: "1b076d02-6e78-46a4-af16-3a7bc9263b2a",//Insider.getUserId(), cbfe933c-d399-42b9-bf70-0de4bb85d061 for osol
        attributes: ['c_utm_campaign_first_touch']
    };

    const attributesStorageName = 'ins-user-utm-campaign-first-touch-131656';

    self.init = () => {
        if (Insider.fns.isNull(Insider.storage.localStorage.get(attributesStorageName))) {
            self.sendRequest();
        }
    };

    self.sendRequest = () => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(getAttributesPayload),
            parse: true,
            success: function (response) {
                self.setAttributes((((response || {}).data || {}).attributes || {}));
            },
            error: function (response) {
                Insider.logger.log(response);
            }
        });
    };

    self.setAttributes = (attributes) => {
        const utmCampaignFirstTouch = attributes.c_utm_campaign_first_touch || '';

        Insider.storage.localStorage.set({
            name: attributesStorageName,
            value: utmCampaignFirstTouch,
            expires: 14
        });
    };

    self.init();
})({});
/* OPT-131656 END */

/* OPT-131656 START */
const isLanguageEnglish = Insider.systemRules.call('getLang') === 'en_US';
const builderId = {
    mobile: isLanguageEnglish ? 514 : 515,
    web: isLanguageEnglish ? 451 : 453
}[Insider.browser.getPlatform()];

const configRetirement = {
    builderId: builderId,
    utmParameter: 'retire',
    questionText: isLanguageEnglish ? 'Enjoy a luxurious and financially independent retirement by exploring the right investment strategy for you'
        : 'استمتعوا باستقلالية مالية وتقاعد مترف عبر إيجاد الاستراتيجية الاستثمارية المناسبة لكم',
    rightButtonText: isLanguageEnglish ? 'Later' : 'لاحقاً',
    leftButtonText: isLanguageEnglish ? 'Use Retirement Calculator' : 'استخدموا حاسبتنا المالية',
    leftButtonLink: isLanguageEnglish ? 'https://tfoco.com/en/what-we-offer' : 'https://tfoco.com/ar/what-we-offer',
};

setTimeout(() => {
    if (Insider.fns.isFunction(Insider.__external.CreateUtmCampaignOpt131654)) {
        Insider.__external.CreateUtmCampaignOpt131654(configRetirement);
    } else {
        Insider.logger.log('Insider.__external.CreateUtmCampaignOpt131654 is not a function');
    }    
}, 2000);

false;
/* OPT-131656 END */