/* OPT-128041 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1116 : 1115;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const goalIds = {
        mobile: {
            addToCart: 135,
            purchase: 136,
        },
        web: {
            addToCart: 137,
            purchase: 138
        }
    }[Insider.browser.getPlatform()];

    const classes = {
        wrapper: `ins-custom-wrapper-${ variationId }`,
        upperContainer: `ins-custom-upper-container-${ variationId }`,
        starsContainer: `ins-custom-stars-container-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        middleContainer: `ins-custom-middle-container-${ variationId }`,
        commentContainer: `ins-custom-comment-container-${ variationId }`,
        userTitle: `ins-custom-user-comment-${ variationId }`,
        lowerContainer: `ins-custom-lower-container-${ variationId }`,
        leftContainer: `ins-custom-left-container-${ variationId }`,
        rightContainer: `ins-custom-right-container-${ variationId }`,
        userName: `ins-custom-user-name-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };
    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        addToCart: '.action.primary.tocart',
        reviewToggle: '.data.switch[href="#reviews"]'
    });

    let isPopupShown = false;
    let previousScrollY = 0;

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.sendPurchaseGoal();

            if (!isMobile) {
                setTimeout(() => {
                    self.reset();
                    self.setCSS();
                    self.setHTML();
                    self.setEvents();
                }, 20000);
            } else {
                self.setEvents();
            }
        } else if (Insider.campaign.isControlGroup(variationId)) {
            self.showCampaign();
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.setCSS = () => {
        const { wrapper, upperContainer, starsContainer, closeButton, middleContainer, commentContainer,
            userTitle, leftContainer, rightContainer } = selectors;
        const style =
        `${ wrapper } {
            position: ${ isMobile ? 'fixed' : 'absolute' };
            bottom: 125px;
            left: 10px;
            z-index: 999;
            width: 450px;
            padding: 15px;
            font-family: 'HelveticaNeue','Helvetica Neue',Helvetica,Arial,sans-serif;
            background-color: #f4f3ec;
            border-radius: 6px;
            box-shadow: 0 0 8px 0 rgba(0,0,0,.5);
        }
        ${ upperContainer } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
        }
        ${ starsContainer } {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ starsContainer } svg {
            width: 24px;
            height: 24px;
            fill: orange;
        }
        ${ closeButton } {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0;
            background-color: #cecece;
        }
        ${ closeButton }:hover {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 0;
            background-color: #cecece
        }
        ${ closeButton } svg {
            height: 16px;
            width: 16px;
            fill: #fff;
            Background-color: #cecece;
        }
        ${ middleContainer } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            height: 35px;
        }
        ${ middleContainer } svg {
            width: 12px;
            height: 12px;
            fill: #827c78;
            padding: 0 5px;
        }
        ${ middleContainer } svg:nth-child(1) {
            align-self: flex-start;
        }
        ${ middleContainer } svg:nth-child(3) {
            align-self: flex-end;
        }
        ${ commentContainer } {
            width: 85%;
        }
        ${ userTitle } {
            width: 100%;
            display: inline-block;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin: 0;
            font-size: ${ isMobile ? 14 : 16 }px;
            color: #827c78;
        }
        ${ leftContainer } {
            display: flex;
            gap: 4px;
            font-size: ${ isMobile ? 12 : 14 }px;
            color: #bcafa8;
        }
        ${ rightContainer } {
            font-size: 12px;
            display: inline-block;
        }
        ${ rightContainer } button {
            text-decoration: underline;
            font-size: ${ isMobile ? 12 : 14 }px;
            font-weight: bold;
            padding: 0;
            font-family: 'HelveticaNeue','Helvetica Neue',Helvetica,Arial,sans-serif;
            color: #bcafa8;
        }
        ${ rightContainer } button:hover {
            background-color: transparent;
        }
        @media (max-width: 1200px) {
            ${ wrapper } {
                top: 55px;
                bottom: unset;
                left: 50%;
                transform: translateX(-50%);
                width: 85%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setHTML = () => {
        const { wrapper, upperContainer, starsContainer, closeButton, middleContainer, commentContainer, userTitle,
            lowerContainer, leftContainer, rightContainer, userName, goal } = classes;
        const outerHTML =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ upperContainer }">
                <div class="${ starsContainer }"></div>
                <button class="${ closeButton }">
                    <svg viewBox="0 0 32 32"><defs><style>.cls-1{fill:none;stroke:#fff;stroke-linecap:round;stroke-linejoin:round;stroke-width:3px;}</style></defs><title/><g id="cross"><line class="cls-1"x1="7" x2="25" y1="7" y2="25"/><line class="cls-1" x1="7" x2="25" y1="25" y2="7"/></g></svg>
                </button>
            </div>
            <div class="${ middleContainer }">
                <svg viewBox="0 0 512 512"><path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z"/></svg>
                <div class="${ commentContainer }">
                    <p class="${ userTitle }"></p>
                </div>
                <svg viewBox="0 0 512 512"><path d="M464 32H336c-26.5 0-48 21.5-48 48v128c0 26.5 21.5 48 48 48h80v64c0 35.3-28.7 64-64 64h-8c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24h8c88.4 0 160-71.6 160-160V80c0-26.5-21.5-48-48-48zm-288 0H48C21.5 32 0 53.5 0 80v128c0 26.5 21.5 48 48 48h80v64c0 35.3-28.7 64-64 64h-8c-13.3 0-24 10.7-24 24v48c0 13.3 10.7 24 24 24h8c88.4 0 160-71.6 160-160V80c0-26.5-21.5-48-48-48z"/></svg>
            </div>
            <div class="${ lowerContainer }">
                <div class="${ leftContainer }">
                    <span class="${ userName }"></span>
                </div>
                <div class="${ rightContainer }">
                    <button>Lees review</button>
                </div>
            </div>
        </div>`;

        Insider.dom(isMobile ? '#maincontent' : '.fotorama-item').append(outerHTML);

        self.changeText();
        self.appendStars();
    };

    self.changeText = () => {
        const { wrapper, userName, userTitle, rightContainer } = selectors;
        const neededReviewIndex = self.getReview();
        const { reviewAuthor, reviewTitle, productName, reviewDistanceY } =
            self.getReviewInformation(neededReviewIndex) || {};

        if (neededReviewIndex) {
            Insider.dom(userName).text(`- ${ reviewAuthor } beveelt ${ productName } aan.`);
            Insider.dom(userTitle).text(reviewTitle);
            Insider.dom(`${ rightContainer } button`).addClass(reviewDistanceY.toString());

            self.showCampaign();
        } else {
            Insider.dom(wrapper).hide();
        }
    };

    self.getReview = () => {
        const $reviewItems = Insider.dom('.item.review-item').nodes;
        let neededReviewIndex;

        $reviewItems.forEach((reviewItem, itemIndex) => {
            let isAllFullRated = true;
            const $ratingItems = Insider.dom(reviewItem).find('span[itemprop="ratingValue"]').nodes;

            $ratingItems.forEach((ratingItem) => {
                const ratingValue = Insider.dom(ratingItem).text();

                if (ratingValue !== '100%') {
                    isAllFullRated = false;
                }
            });

            const { reviewText } = self.getReviewInformation(itemIndex);

            if (isAllFullRated && reviewText.length >= 50) {
                neededReviewIndex = itemIndex;
            }
        });

        return neededReviewIndex;
    };

    self.getReviewInformation = (reviewIndex) => {
        if (reviewIndex === undefined) {
            return;
        }

        Insider.dom(selectors.reviewToggle).getNode(0).getAttribute('aria-expanded') === 'false' &&
            Insider.dom(selectors.reviewToggle).click();

        const $reviewItem = Insider.dom('.item.review-item').getNode(reviewIndex);
        const reviewText = Insider.dom($reviewItem).find('.amreview-text').text();
        const reviewTitle = Insider.dom($reviewItem).find('.amreview-title-review').text();
        const reviewAuthor = Insider.dom($reviewItem).find('.amreview-author').text();
        const productName = Insider.dom('span.base').text();
        const reviewDistanceY = window.pageYOffset + Insider.dom('.item.review-item').getNode(reviewIndex).
            getBoundingClientRect().top;

        return {
            reviewText,
            reviewTitle,
            reviewAuthor,
            productName,
            reviewDistanceY,
        };
    };

    self.appendStars = () => {
        const starSvg = '<svg height="512px" id="Layer_1" style="enable-background:new 0 0 512 512;" version="1.1" viewBox="0 0 512 512" width="512px" xml:space="preserve"><path d="M480,207H308.6L256,47.9L203.4,207H32l140.2,97.9L117.6,464L256,365.4L394.4,464l-54.7-159.1L480,207z"/></svg>';

        for (let i = 0; i < 5; i++) {
            Insider.dom(selectors.starsContainer).append(starSvg);
        }
    };

    self.setEvents = () => {
        const { addToCart, rightContainer, closeButton } = selectors;

        isMobile && Insider.eventManager.once(`scroll.down:page:${ variationId }`, window, () => {
            const deviceHeight = window.innerHeight;

            if (deviceHeight * 0.75 <= window.scrollY && previousScrollY > window.scrollY && !isPopupShown) {
                isPopupShown = true;

                self.reset();
                self.setCSS();
                self.setHTML();
                self.showCampaign();
            } else if (window.scrollY <= 55) {
                self.reset();
            } else {
                previousScrollY = window.scrollY;
            }
        });

        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, addToCart, () => {
            self.sendCustomGoal(goalIds.addToCart);
        });

        Insider.eventManager.once(`click.scroll:to:${ variationId }`, `${ rightContainer } button`, (event) => {
            window.scrollTo(0, Number(event.target.className));

            self.reset();
        });

        Insider.eventManager.once(`click.close:popup:${ variationId }`, closeButton, () => {
            self.reset();
        });
    };

    self.showCampaign = () => {
        Insider.campaign.custom.show(variationId);
    };

    self.sendCustomGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.sendPurchaseGoal = () => {
        if (Insider.storage.localStorage.get(`sp-camp-${ variationId }`) &&
            Insider.systemRules.call('isOnAfterPaymentPage')) {
            self.sendCustomGoal(goalIds.purchase);
        }
    };

    self.init();
})({});

false;
/* OPT-128041 END */