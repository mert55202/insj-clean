/* OPT-173882 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 258 : 259;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const platform = Insider.browser.getPlatform();

    const config = {
        informationText: 'Log in or create a free account to enjoy all the benefits',
        redirectionLink: 'https://www.lancome.com.my/en_MY/account-login',
        signInButtonText: 'SIGN IN',
        createAccountButtonText: 'CREATE AN ACCOUNT',
        signInGoalId: 34,
        createAccountGoalId: 35,
        closeGoalId: 9, /* OPT-174503 */
        styles: {
            web: {
                popupWidth: '300px',
                verticalButtonPadding: '22px',
                fontSize: '18px'
            },
            mobile: {
                popupWidth: '55%',
                verticalButtonPadding: '10px',
                fontSize: '12px'
            }
        }[platform]
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        upperArrow: `ins-upper-arrow-${ variationId }`,
        signInButton: `ins-sign-in-button-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`, /* OPT-174503 */
        createAccountButton: `ins-create-account-button-${ variationId }`,
        buttonContainer: `ins-button-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.experience-component .c-carousel:first'
    });

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                    self.setEvents();

                    /* OPT-174503 START */
                    setTimeout(() => {
                        self.closeCampaing();
                    }, 10000);
                    /* OPT-174503 END */
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, upperArrow, signInButton, createAccountButton, buttonContainer, closeButton } = selectors; /* OPT-174503 */
        const { popupWidth, verticalButtonPadding, fontSize } = config.styles;

        const customStyle =
        `${ wrapper } {
            display: flex;
            flex-direction: column;
            position: absolute;
            border: 1px solid #ccc;
            background-color: #fff;
            box-shadow: 0 2px 10px #0000001a;
            border-radius: 8px;
            z-index: 7;
            font-family: HelveticaNeue, sans-serif;
        }
        ${ upperArrow } {
            position: absolute;
            top: -10px;
            left: 23%; /* OPT-174503 START */
            width: 20px;
            height: 20px;
            background-color: #fff;
            border-left: 1px solid #ccc;
            border-top: 1px solid #ccc;
            transform: translateX(-50%) rotate(45deg);
        }
        /* OPT-174503 START */
        ${ closeButton } {
            position: relative;
            top: -6px;
            left: 98%;
            height: 16px;
            font-size: 16px !important;
            cursor: pointer;
        }
        /* OPT-174503 END */
        ${ wrapper } p {
            margin: 10px 0;
            font-weight: 500;
            color: #333;
            text-align: center;
        }
        ${ signInButton },
        ${ createAccountButton } {
            display: block;
            width: 90%;
            margin: 8px auto;
            text-align: center;
            text-decoration: none;
            box-sizing: content-box;
            border-radius: 12px;
            letter-spacing: 1px;
        }
        ${ signInButton } {
            background-color: #000;
            color: #fff;
        }
        ${ createAccountButton } {
            background-color: #fff;
            color: #000;
            border: 1px solid #000;
        }
        ${ signInButton }:hover {
            background-color: #000000cc;
            color: #fff;
        }
        ${ createAccountButton }:hover {
            background-color: #f0f0f0cc;
            color: #000;
        }
        @media (max-width: 1199px) {
            ${ wrapper } {
                width: ${ popupWidth };
                top: 15px;
                left: 72%;
                transform: translateX(-50%);
                padding: 8px;
                font-size: ${ fontSize };
            }
            ${ upperArrow } {
                left: 96% !important;
            }
            ${ signInButton },
            ${ createAccountButton } {
                padding: ${ verticalButtonPadding } 6px;
            }
            ${ buttonContainer } {
                margin-top: 0;
            }
        }
        /* OPT-174503 START */
        @media (max-width: 450px) {
            ${ upperArrow } {
                left: 90% !important;
            }
        }
        /* OPT-174503 END */
        @media (orientation: landscape), (min-width: 1200px) {
            ${ wrapper } {
                width: ${ popupWidth };
                top: 25px;
                right: 60px;
                padding: 15px;
                font-size: ${ fontSize };
            }
            ${ signInButton },
            ${ createAccountButton } {
                padding: ${ verticalButtonPadding } 5px;
            }
            ${ buttonContainer } {
                margin-top: 10px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, upperArrow, signInButton, createAccountButton, buttonContainer, goal, closeButton } = classes; /* OPT-174503 */
        const { informationText, redirectionLink, signInButtonText, createAccountButtonText } = config;

        /* OPT-174503 START */
        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ upperArrow }"></div>
            <div class="${ closeButton }">X</div> 
            <p>${ informationText }</p>
            <div class="${ buttonContainer }">
                <a href="${ redirectionLink }" class="${ signInButton }">${ signInButtonText }</a>
                <a href="${ redirectionLink }" class="${ createAccountButton }">${ createAccountButtonText }</a>
            </div>
        </div>`;
        /* OPT-174503 END */

        Insider.dom(selectors.appendLocation).prepend(outerHtml);
    };

    self.setEvents = () => {
        const { signInButton, createAccountButton, closeButton } = selectors;
        const { signInGoalId, createAccountGoalId } = config;

        Insider.eventManager.once(`pointerup.common:${ variationId }`, `${ signInButton }, ${ createAccountButton }`,
            (event) => {
                const { isPrimary, currentTarget } = event;

                if (isPrimary) {
                    const $currentTarget = Insider.dom(currentTarget);

                    if ($currentTarget.is(signInButton)) {
                        self.sendCustomGoal(signInGoalId);
                    } else if ($currentTarget.is(createAccountButton)) {
                        self.sendCustomGoal(createAccountGoalId);
                    }
                }
            });

        /* OPT-174503 START */
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.common:${ variationId }`,
            closeButton, () => {
                self.closeCampaing();
            });
        /* OPT-174503 END */
    };

    self.sendCustomGoal = (goalId) => Insider.utils.opt.sendCustomGoal(builderId, goalId, false);

    /* OPT-174503 START */
    self.closeCampaing = () => {
        self.sendCustomGoal(config.closeGoalId);
        setTimeout(() => {
            self.reset();
        }, 333);
    };
    /* OPT-174503 END */

    self.init();
})({});
/* OPT-173882 END */