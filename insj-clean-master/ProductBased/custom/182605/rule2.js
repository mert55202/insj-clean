/* OPT-177144 START */
((self) => {
    'use strict';

    /* OPT-180545 START */
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 578 : 579;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-180545 END */

    const config = {
        secondMessage: 'Bonne nouvelle! Le forfait Connect Access passe de 50€ à 40€',
        thirdMessage: 'Bonne nouvelle ! Le forfait Connect Plus passe de 85€ à 65€',
        /* OPT-180545 START */
        initialText: 'En ce moment, jusqu’à 100 € HT remboursés sur votre Box Fibre',
        linkText: 'Voir les conditions',
        /* OPT-180545 END */
        redirectLink: `${ Insider.fns.parseURL().protocol }://static.s-sfr.fr/media/BOL-ODR.pdf`, /* ZEN-144720 */
        /* OPT-182605 START */
        closeButton: 'X',
        closeGoalId: 2
        /* OPT-182605 END */
    };

    const classes = {
        style: `ins-style-${ variationId }`,
        otherSubText: `ins-subtext-${ variationId }`,
        messageText: `ins-message-text-${ variationId }`,
        active: `ins-active-${ variationId }`,
        prev: `ins-prev-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        /* OPT-180545 START */
        helloBarWrapper: `ins-custom-hello-bar-wrapper-${ variationId }`,
        subText: `ins-custom-subtext-${ variationId }`,
        boldText: `ins-custom-bold-${ variationId }`,
        link: `ins-custom-link-${ variationId }`,
        close: `ins-custom-close-${ variationId }`, /* OPT-182605 */

        /* OPT-180545 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        helloBarAppendLocation: 'header app-header .navbar.fixed-top', /* OPT-178669 */
    });

    /* OPT-180545 START */
    const slideMessagesIntervalKey = 'slideMessages180545';

    self.init = () => {
        setTimeout(() => {
            if (Insider.segmentModules.newReturningUser('new') &&
            (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] :
                variationId)) {
                self.reset();

                if (Insider.fns.hasParameter('boutique-en-ligne/internet-haut-debit-pro/detail/internet-connect-access')
                || Insider.fns.hasParameter('boutique-en-ligne/internet-haut-debit-pro/detail/internet-connect-plus')) {
                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.buildCampaign();
                    }

                    Insider.campaign.custom.show(variationId);
                }
            }
        }, 2000);
    };
    /* OPT-180545 END */

    self.buildCampaign = () => {
        self.buildCSS();
        self.buildHtml();
        self.setEvents(); /* OPT-180545 */
    };

    self.reset = () => {
        /* OPT-180545 START */
        const { style, otherSubText, bannerText, helloBarWrapper, close } = selectors; /* OPT-182605 */

        Insider.dom(`${ style }, ${ close }, ${ helloBarWrapper }, ${ otherSubText }:not(${ bannerText })`).remove(); /* OPT-182605 */
        /* OPT-180545 END */
        clearInterval(Insider.__external[slideMessagesIntervalKey]);
    };

    self.buildCSS = () => {
        const { otherSubText, messageText, active, prev, subText, helloBarWrapper, link, boldText, close } = selectors; /* OPT-182605 */

        const customStyle =
        `${ otherSubText } {
            position: absolute;
            opacity: 0;
            transform: translateY(100%);
            transition: transform 0.3s ease-out, opacity 0.2s ease-in; /* OPT-178669 */
            width: 100%;
            text-align: center;
            font-family: 'SFR-BLACK';
            letter-spacing: 0em;
            font-size: 14px;
            font-weight: 700;
            line-height: unset;
        }
        ${ active } {
            opacity: 1;
            transform: translateY(0);
        }
        /* OPT-182605 START */
        ${ close } {
            cursor: pointer;
            position: fixed;
            right: 8px;
            top: 80px;
            z-index: 999999;
            font-size: 20px;
        }
        /* OPT-182605 END */
        ${ prev } {
            opacity: 0;
            transform: translateY(-100%);
        }
        ${ subText } {
            font-family: 'SFR-BOLD';
            font-size: 12px;
            font-weight: 900;
            line-height: 14px;
            letter-spacing: 0em;
            text-align: center;
        }
        /* OPT-180545 START */
        ${ link } {
            font-family: 'SFR-REGULAR';
            color: #222;
            text-decoration-line: underline;
            display: block;
            font-size: 11px;
            font-weight: 400;
            line-height: 14px;
            letter-spacing: 0em;
            text-align: left;
        }
        ${ active } ${ link } {
            cursor: pointer;
        }
        ${ link }:hover {
            color: #222;
        }
        ${ helloBarWrapper } {
            position: fixed;
            top: 80px;
            z-index: 1003;
            align-items: center;
            margin-bottom: 16px;
            width: 100%;
            background: #FFD43C;
            padding: 13px;
            height: 46px;
            display: flex;
            justify-content: center;
        }
        ${ helloBarWrapper } ${ link } {
            display: inline-block;
            margin-left: 6px;
            font-size: 11px;
            line-height: 22px;
        }
        ${ helloBarWrapper } ${ subText } {
            font-size: 14px;
            font-weight: 700;
            line-height: unset;
        }
        ${ boldText } {
            font-weight: 700;
            font-family: 'SFR-BLACK';
            display: inline-block;
        }
        @media screen and (min-width: 768px) and (max-width: 1000px) {
            ${ helloBarWrapper } {
                height: 46px  !important;
            }
            ${ helloBarWrapper } ${ subText } {
                display: flex !important;
                flex-direction: row !important;
                justify-content: center; /* OPT-178669 */
            }
        }
        @media screen and (max-width: 1000px) {
            ${ helloBarWrapper } {
                height: 75px;
            }
            ${ helloBarWrapper } ${ subText } {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center; /* OPT-178669 */
            }
            ${ helloBarWrapper } ${ link } {
                line-height: 19px;
                font-size: 11px;
            }
            ${ helloBarWrapper } ${ boldText } {
                text-align: center;
                font-size: 13px;
                line-height: 16px;
                white-space: break-spaces; /* OPT-178669 */
            }
        }
        @media screen and (max-width: 355px) {
            ${ helloBarWrapper } ${ boldText } {
                font-size: 12px;
                white-space: break-spaces; /* OPT-178669 */
            }
        }
        /* OPT-180545 END */
        @media screen and (max-width:700px) {
            ${ otherSubText } {
                font-size: 13px;
            }
            ${ messageText } {
                width: 70%;
                height: 70%;
                display: flex;
                justify-content: center;
                align-items: center;
            }
        }
        @media screen and (max-height:500px) and (orientation:landscape),
        screen and (min-width:700px) and (max-width:1200px) {
            ${ messageText } {
                justify-content: center;
            }
            ${ otherSubText } {
                font-size: 13px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { otherSubText, active, goal, messageText, helloBarWrapper, subText, boldText, link, close } = classes; /* OPT-182605 */
        const { helloBarAppendLocation, active: activeSelector, subText: subTextSelector } = selectors;
        const { secondMessage, thirdMessage, initialText, linkText, closeButton } = config; /* OPT-182605 */

        /* OPT-180545 START */
        const helloBarHTML =
        `<div class="${ helloBarWrapper } ${ goal }"> <!-- OPT-178669 -->
            <div class="${ subText } ${ active }">
                <div class="${ boldText }">${ initialText }</div>
                <a class="${ link }">
                    ${ linkText }
                </a>
            </div>
        </div>
        ${ !isDesktop ? `<div class="${ close }">${ closeButton }</div>` : '' }`; /* OPT-182605 */

        /* OPT-180545 END */

        const outerHtml =
        `<div class="${ otherSubText } ${ messageText } ${ goal }">${ secondMessage }</div>
        <div class="${ otherSubText } ${ messageText } ${ goal }">${ thirdMessage }</div>`;

        /* OPT-180545 START */
        Insider.dom(helloBarAppendLocation).after(helloBarHTML);

        setTimeout(() => {
            Insider.dom(activeSelector).removeClass(active);
            Insider.dom(subTextSelector).addClass(otherSubText).addClass(active).after(outerHtml);

            self.startAnimation();
        }, 5000);
        /* OPT-180545 END */
    };

    self.startAnimation = () => {
        const { active, prev } = classes;

        let currentIndex = 1;
        let prevIndex = 0;
        const $messageSubtexts = Insider.dom(selectors.otherSubText);

        $messageSubtexts.removeClass(`${ active } ${ prev }`).eq(prevIndex).addClass(prev);

        $messageSubtexts.eq(currentIndex).addClass(active);

        Insider.__external[slideMessagesIntervalKey] = setInterval(() => {
            currentIndex = (currentIndex + 1) % 3;
            prevIndex = (currentIndex - 1 + 3) % 3;

            $messageSubtexts.removeClass(`${ active } ${ prev }`).eq(prevIndex).addClass(prev);

            $messageSubtexts.eq(currentIndex).addClass(active);
        }, 5000);
    };

    /* OPT-180545 START */
    self.setEvents = () => {
        const eventType = isDesktop ? 'click' : 'touchend';

        const { active, link, close } = selectors; /* OPT-182605 */

        Insider.eventManager.once(`${ eventType }.redirect:${ variationId }`, `${ active } ${ link }`, () => {
            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

            setTimeout(() => {
                window.open(config.redirectLink, '_blank');
            }, 250);
        });

        /* OPT-182605 START */
        Insider.eventManager.once(`${ eventType }.close:${ variationId }`, close, () => {
            self.reset();

            Insider.utils.opt.sendCustomGoal(builderId, config.closeGoalId, true);
        });
        /* OPT-182605 END */
    };

    self.init();
})({});
/* OPT-177144 END */