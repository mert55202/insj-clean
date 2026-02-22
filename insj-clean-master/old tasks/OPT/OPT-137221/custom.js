/* OPT-137221 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 394 : 395;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const visitedPageStorage = `ins-visited-page-number-${ variationId }`;
    const hasClosedStorageName = `ins-has-closed-${ variationId }`;
    const language = Insider.systemRules.call('getLang');
    let pageType = '';

    const classes = {
        wrapper: `ins-custom-wrapper-${ variationId }`,
        logo: `ins-logo-${ variationId }`,
        title: `ins-title-${ variationId }`,
        detail: `ins-detail-${ variationId }`,
        emailWrapper: `ins-email-wrapper-${ variationId }`,
        emailLabel: `ins-email-label-${ variationId }`,
        emailInput: `ins-email-input-${ variationId }`,
        emailAgreement: `ins-email-agreement-${ variationId }`,
        createButton: `ins-create-button-${ variationId }`,
        laterButton: `ins-later-button-${ variationId }`,
        overlay: `ins-overlay-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        accountCreatedDiv: 'div:contains(Thank you, check your emails)'
    });

    const config = {
        title: 'Create your free account',
        detail: 'Join euronews community and manage your newsletters. It will only take a few seconds, you just need to click on the button below.',
        emailLabel: 'Email',
        emailPlaceholder: 'Enter your email',
        emailAgreement: 'By subscribing to our newsletters, you confirm that you have read, understood and agree to our privacy policy',
        createButton: 'Create your account',
        laterButton: 'Please, ask me later',
        logos: {
            watch: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/image%20%2810%29-1695931516.png',
            today: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/image%20%2810%29-1695931516.png',
            culture: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/image%20%2810%29-1695931516.png',
            travel: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/Travel_2line_color-1695824703.png',
            next: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/image%20%2810%29-1695931516.png',
            green: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/image%20%2810%29-1695931516.png',
            briefing: 'https://image.useinsider.com/euronewsfr/defaultImageLibrary/image%20%2810%29-1695931516.png'
        }
    };

    self.init = () => {
        variationId && !self.checkExcludedPage() && self.getCampaignVisiblity();
    };

    self.checkExcludedPage = () => {
        const excludedList = [
            'BreakingNews',
            '/tag',
            '/live',
            '/partnercontent',
            '/special',
            '/login',
            '/weather',
            '/just-in',
            '/register'
        ];

        return excludedList.some((parameter) => Insider.fns.hasParameter(parameter));
    };

    self.getCampaignVisiblity = () => {
        const pageCount = Number(Insider.storage.localStorage.get(visitedPageStorage)) || 1;
        const hasClosedBefore = Insider.storage.session.get(hasClosedStorageName);

        if (pageCount <= 2) {
            Insider.storage.localStorage.set({
                name: visitedPageStorage,
                value: pageCount + 1,
                expires: Insider.dateHelper.addDay(90)
            });
        }

        if (pageCount >= 2 && !hasClosedBefore && !Insider.utils.getDataFromIO('user', 'email')) {
            if (Insider.fns.hasParameter('/register')) {
                Insider.fns.onElementLoaded(selectors.accountCreatedDiv, () => {
                    self.getPageCategory();
                    self.sendCustomGoal();
                }).listen();
            }

            Insider.eventManager.once(`scroll.page:${ variationId }`, window, Insider.fns.debounce(() => {
                const $window = Insider.dom(window);
                const scroll = $window.scrollTop();
                const windowHeight = $window.height();
                const documentHeight = Insider.dom(document).height();

                const scrollPercent = (scroll / (documentHeight - windowHeight)) * 100;

                if (scrollPercent >= 20) {
                    Insider.eventManager.off(`scroll.page:${ variationId }`, window);

                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.reset();
                        self.getPageCategory();
                        self.buildCss();
                        self.buildHtml();
                        self.setEvents();
                    }

                    Insider.campaign.custom.show(variationId);
                }
            }, 100));
        }
    };

    self.getPageCategory = () => {
        const pageTypes = {
            '/video': 'watch',
            '/bulletin': 'today',
            '/culture': 'culture',
            '/travel': 'travel',
            '/next': 'next',
            '/green': 'green',
            '/my-europe': 'briefing'
        };

        pageType = pageTypes[Insider.fns.keys(pageTypes).find((key) => Insider.fns.hasParameter(key))] || 'today';
    };

    self.reset = () => {
        const { wrapper, overlay, style } = selectors;

        Insider.dom(`${ wrapper }, ${ overlay }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { wrapper, logo, title, detail, emailWrapper, emailLabel, emailInput, emailAgreement, createButton,
            laterButton, overlay, closeButton } = selectors;

        let style =
        `${ wrapper } {
            position: fixed;
            z-index: 999999999;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            padding: 48px;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            gap: 24px;
            background-color: #ffffff;
            font-family: Inter;
            align-items: center;
            width: 578px;
        }
        ${ logo } {
            width: 50px;
        }
        ${ title } {
            font-family: Inter;
            font-size: 24px;
            font-weight: 800;
            line-height: 32px;
            letter-spacing: -1px;
            color: #1A1B1B;
        }
        ${ detail } {
            font-family: Inter;
            font-size: 14px;
            font-weight: 400;
            line-height: 16px;
            letter-spacing: -0.02em;
            color: #2F3030;
            text-align: center;
        }
        ${ emailLabel } {
            font-family: Inter;
            font-size: 12px;
            font-weight: 400;
            line-height: 16px;
            letter-spacing: 0px;
            text-align: left;
            color: #1A1B1B;
        }
        ${ emailWrapper } span {
            color: #ED0E05;
        }
        ${ emailInput } {
            padding: 16px;
            border-radius: 4px;
            border: 0.5px solid #D7DADB;
            color: #00558780;
            font-size: 14px;
            font-weight: 400;
            line-height: 12px;
            letter-spacing: 0px;
            margin: 8px 0;
        }
        ${ emailAgreement } {
            color: #7C7D7D;
            font-size: 11px;
            font-weight: 400;
            line-height: 16px;
            letter-spacing: -0.02em;
        }
        ${ createButton } {
            border-radius: 6px;
            padding: 16px;
            color: #ffffff;
            background-color: #0172F0;
            font-size: 18px;
            font-weight: 500;
            line-height: 24px;
            letter-spacing: -0.02em;
            cursor: pointer;
            text-align: center;
            width: 100%;
        }
        ${ laterButton } {
            color: #0172F0;
            cursor: pointer;
            margin: 0 auto;
            width: fit-content;
        }
        ${ overlay } {
            position: fixed;
            width: 100%;
            height: 100%;
            z-index: 999999998;
            top: 0;
            -webkit-backdrop-filter: blur(5px);
            backdrop-filter: blur(2px);
            background: rgba(0,0,0,0.3);
        }
        ${ closeButton } {
            position: absolute;
            top: 12px;
            right: 15px;
            font-size: 21px;
            color: #2F3030;
            cursor: pointer;
        }
        @media screen and (max-width: 768px) {
            ${ wrapper } {
                width: 87%;
                padding: 24px;
            }
        }`;

        if (!isDesktop) {
            style +=
            `@media screen and (orientation: landscape) {
                ${ wrapper } {
                    max-width: 578px;
                    max-height: 90%;
                    justify-content: space-between;
                    padding: 24px;
                    gap: unset;
                }
                ${ createButton } {
                    margin-bottom: 5px;
                }
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, logo, title, detail, emailWrapper, emailLabel, emailInput, emailAgreement, createButton,
            laterButton, overlay, closeButton } = classes;

        const html =
        `<div class="${ wrapper }">
            <img class="${ logo }" src="${ config.logos[pageType] }">
            <div class="${ title }">${ config.title }</div>
            <div class="${ detail }">${ config.detail }</div>
            <div class="${ emailWrapper }">
                <div class="${ emailLabel }">${ config.emailLabel }<span>*</span></div>
                <input class="${ emailInput }" placeholder="${ config.emailPlaceholder }" type="email">
                <div class="${ emailAgreement }">${ config.emailAgreement }</div>
            </div>
            <div class="${ createButton }">${ config.createButton }</div>
            <div class="${ laterButton }">${ config.laterButton }</div>
            <div class="${ closeButton }">&#10005;</div>
        </div>
        <div class="${ overlay }"></div>`;

        Insider.dom('body').append(html);
    };

    self.setEvents = () => {
        const { createButton, closeButton, overlay, laterButton } = selectors;
        const eventType = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventType }.create:button:${ variationId }`, createButton, () => {
            const email = Insider.dom(selectors.emailInput).val();

            if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            }

            window.location.href = `https://www.euronews.com/register?newsletters=${ pageType }_${ language.split('_')[0] }&email=${ email }`;
        });

        Insider.eventManager.once(`${ eventType }.close:button:${ variationId }`,
            `${ closeButton }, ${ overlay }, ${ laterButton }`, () => {
                Insider.storage.session.set({
                    name: hasClosedStorageName,
                    value: true
                });

                self.reset();
            });
    };

    self.sendCustomGoal = () => {
        const newslatterGoals = {
            watch: 34,
            today: 33,
            culture: 38,
            travel: 39,
            next: 40,
            green: 37,
            briefing: 35
        };
        const allNewslattersGoalId = 51;

        const goalId = newslatterGoals[Insider.fns.keys(newslatterGoals).find((key) => Insider.fns.hasParameter(key))] || 'today';

        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
            Insider.__external.sendCustomGoal(builderId, allNewslattersGoalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
        }
    };

    self.init();
})({});

false;
/* OPT-137221 END */