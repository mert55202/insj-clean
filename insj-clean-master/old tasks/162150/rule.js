/* OPT-157888 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 764 : 763;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        redirectionLink: 'https://www.mitre10.com.au/mighty-rewards',
        imageSource: 'https://image.useinsider.com/mitre10/defaultImageLibrary/loyalty-icon%20%281%29-1713784639.png',
        wrapperText: 'Mighty Rewards',
        loggedInGoalId: 717,
        registeredGoalId: 720
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        icon: `ins-custom-icon-${ variationId }`,
        text: `ins-custom-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: isMobile ? '.header-content__left > a' : '.header-content__centre.algoliaSearch',
        registeredBadge: 'div:contains("Your loyalty account has been successfully created."):visible'
    });

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                    self.setEvents();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();

            self.sendCustomGoals();
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, text, icon } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            cursor: pointer;
            justify-content: center;
            width: max-content;
            align-items: center;
        }
        ${ text } {
            color: white;
            font-size: 14px;
            margin-left: 3px;
        }
        ${ icon } {
            width: 26%;
        }
        @media screen and (max-width: 375px) {
            ${ text } {
                font-size: 7.7px;
            }
            ${ wrapper } {
                width: 100%;
            }
        }
        @media screen and (min-width: 376px) and (max-width: 481px) {
            ${ text } {
                font-size: 9px;
            }
            ${ wrapper } {
                width: 100%;
            }
        }
        @media screen and (orientation: landscape) {
            @media screen and (max-height: 481px) {
                ${ wrapper } {
                    justify-content: start;
                    width: 100%;
                }
                ${ icon } {
                    width: unset;
                }
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, text, icon } = classes;
        const { wrapperText, imageSource } = config;

        const htmlText =
        `<div class="${ wrapper }">
            <div class="${ icon }">
                <img src="${ imageSource }">
            </div>
            <div class="${ text }">${ wrapperText }</div>
        </div>`;

        Insider.dom(selectors.appendLocation).after(htmlText);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.redirection:${ variationId }`, selectors.wrapper, () => {
            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

            window.location.href = config.redirectionLink;
        });
    };

    self.sendCustomGoals = () => {
        if (Insider.systemRules.call('isUserLoggedIn')) {
            Insider.utils.opt.sendCustomGoal(builderId, config.loggedInGoalId, true);

            if (Insider.dom(selectors.registeredBadge).exists()) {
                Insider.utils.opt.sendCustomGoal(builderId, config.registeredGoalId, true);
            }
        }
    }

    self.init();
})({});
/* OPT-157888 END */