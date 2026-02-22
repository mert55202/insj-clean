/* OPT-111270 START */
((self) => {
    'use strict';

    const builderId = 46;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wholeBox: `ins-whole-box-${ variationId }`,
        image: `ins-image-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        hideElement: `ins-hide-element-${ variationId }`,
        campaignLink: `ins-campaign-link-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };
    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});
    const isOnMainPage = Insider.systemRules.call('isOnMainPage');
    const partnerPreviousElementSelector = '.sticky-banner.sm-sticky';

    self.init = () => {
        self.reset();

        if (!Insider.campaign.isControlGroup(variationId) && variationId && isOnMainPage) {
            self.buildCSS();
            self.buildHTML();
            self.setButtonActions();
        }

        return isOnMainPage;
    };

    self.reset = () => {
        Insider.dom(`${ selectors.wholeBox }, ${ selectors.style }`).remove();
        Insider.dom(partnerPreviousElementSelector).removeClass(classes.hideElement);
    };

    self.buildCSS = () => {
        const { wholeBox, image, closeButton, hideElement } = selectors;
        const style =
        `${ wholeBox } {
            position: fixed;
            right: 28px;
            bottom: 165px;
            z-index: 99;
        }
        ${ image } {
            width: 80px;
        }
        ${ closeButton } {
            display: flex;
            align-items: center;
            justify-content: center;
            background: #2327be;
            border-radius: 50%;
            color: #fff;
            font-size: 12px;
            height: 20px;
            width: 20px;
            position: absolute;
            right: -12px;
            top: -16px;
            border: none;
            cursor: pointer;
        }
        ${ hideElement } {
            display: none;
        }
        @media screen and (min-width: 768px) {
            ${ wholeBox } {
                right: 35px;
            }
            ${ image } {
                width: 110px;
            }
            ${ closeButton } { 
                height: 22px;
                width: 22px;
            }
        }
        @media screen and (min-width: 1200px) {
            ${ wholeBox } {
                right: 50px;
            }
            ${ image } {
                width: 148px;
            }
            ${ closeButton } { 
                height: 24px;
                width: 24px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { wholeBox, campaignLink, join, image, closeButton, hideElement } = classes;
        const campaignLinkDirect = 'https://www.facebook.com/events/1117792332236340?ref=newsfeed%3Farea%3DhomeFloating';
        const campaignImage = 'https://image.useinsider.com/nocnocth/61/4yLsH2QK6RXuLazWGtxi1671432442.gif';
        const campaignBox =
            `<div class="${ wholeBox }">
                <a class="${ campaignLink } ${ join }" href="${ campaignLinkDirect }">
                    <img class="${ image }" src="${ campaignImage }" alt="banner carousle image">
                </a>
                <button class="${ closeButton }">
                    <i class="icon-close-new"></i>
                </button>
            </div>`;

        Insider.fns.onElementLoaded(partnerPreviousElementSelector, () => {
            Insider.dom(partnerPreviousElementSelector).addClass(hideElement);
        }).listen();

        Insider.dom('body').append(campaignBox);
    };

    self.setButtonActions = () => {
        Insider.eventManager.once('click.hide:close', selectors.closeButton, () => {
            Insider.dom(selectors.wholeBox).hide();

            if (!((Insider.storage.localStorage.get('sp-camp-101') || {}).closed || false)) {
                Insider.campaign.info.storeCloseLog(variationId);
            }
        });

        Insider.eventManager.once('click.hide:join', selectors.campaignLink, () => {
            if (!((Insider.storage.localStorage.get('sp-camp-101') || {}).joined || false)) {
                Insider.campaign.info.storeJoinLog(variationId);
            }
        });
    };

    return self.init();
})({});
/* OPT-111270 END */