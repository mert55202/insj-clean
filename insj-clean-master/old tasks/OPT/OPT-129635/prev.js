/* OPT-112922 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 3082 : 3080;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const eventType = isMobile ? 'touchend' : 'click';
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const lastURL = document.referrer;
    const hasSeenBeforeLocalStorageName = 'ins-has-seen-campaign-OPT-112922';
    const hasSeenBefore = Insider.storage.localStorage.get(hasSeenBeforeLocalStorageName) || false;
    const isOnTestGroup = variationId && !Insider.campaign.isControlGroup(variationId);
    const categoryList = Insider.__external.categoryList129635 || {}; /* OPT-129635 */

    const matchedCategory = Object.keys(categoryList).filter(function (element) {
        return lastURL.includes(element);
    });

    const config = {
        campaignImageUrl: (isMobile ?
            'https://image.useinsider.com/sportmaster/defaultImageLibrary/Mobile%20%281%29-1689260742.png' :
            'https://image.useinsider.com/sportmaster/defaultImageLibrary/Desktop%20%2B%20Tablet-1689260679.png'), /* OPT-129635 */
        campaignHref: categoryList[matchedCategory] || ''
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-campaign-wrapper-${ variationId }`,
        linkDirector: `ins-link-director-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        bannerOverlay: `ins-banner-overlay-${ variationId }`,
    };
    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {
        partnerCookieButton: '.sm-cookie-agreement__button' /* OPT-114188 */
    });

    self.init = () => {
        if (categoryList[matchedCategory] && isOnProductPage && !hasSeenBefore) {
            if (isOnTestGroup) {
                self.reset();
                self.setCSS();
                self.buildHTML();
                self.reset();
            }

            self.setEvents();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.wrapper }, ${ selectors.bannerOverlay }, ${ selectors.style }`).remove();
    };

    self.setEvents = () => {
        const $body = Insider.dom('body').nodes[0] || {};
        const $footer = isMobile ? Insider.dom('.sm-seo-tag-list__wrap').nodes[0] || {}
            : Insider.dom('footer').nodes[0] || {};
        let bodyHeight = 0;
        let footerHeight = 0;

        if (typeof $body.getBoundingClientRect === 'function' &&
            typeof $footer.getBoundingClientRect === 'function') {
            bodyHeight = ($body.getBoundingClientRect() || {}).height || 0;
            footerHeight = ($footer.getBoundingClientRect() || {}).height || 0;
        } else {
            Insider.logger.log('getBoundingClientRect is not a function');
        }

        Insider.eventManager.once(`scroll.down:page:${ variationId }`, window, Insider.fns.throttle(() => {
            const heightToScrollDown = isMobile ? bodyHeight - footerHeight - screen.availHeight
                : bodyHeight - footerHeight - screen.availHeight + 150;

            if (window.scrollY > heightToScrollDown) {
                /* OPT-114188 START */
                if (!isMobile && Insider.dom(selectors.partnerCookieButton).exists()) {
                    Insider.eventManager.once('pointerup.cookies:allowed:114188', selectors.partnerCookieButton,
                        ({ isPrimary }) => {
                            if (isPrimary) {
                                if (isOnTestGroup) {
                                    self.setCSS();
                                    self.buildHTML();
                                }

                                self.campaignShow();
                            }
                        });
                } else {
                    if (isOnTestGroup) {
                        self.setCSS();
                        self.buildHTML();
                    }

                    self.campaignShow();
                }
                /* OPT-114188 END */

                Insider.eventManager.off(`scroll.down:page:${ variationId }`, window);
            }
        }, 200));

        Insider.eventManager.once(`${ eventType }.close:button:${ variationId }`, selectors.closeButton, () => {
            Insider.campaign.info.storeCloseLog(variationId);

            self.reset();
        });

        Insider.eventManager.once(`${ eventType }.campaign:box:${ variationId }`, selectors.wrapper, () => {
            self.reset();

            Insider.campaign.custom.storeJoinLog(variationId);

            if (isMobile) {
                open(config.campaignHref, '_blank');
            }
        });
    };

    self.setCSS = () => {
        const { wrapper, linkDirector, closeButton, bannerOverlay } = selectors;
        let styleText =
        `${ wrapper } {
            box-sizing: border-box;
            position: fixed;
            z-index: 999;
            background: url('${ config.campaignImageUrl }');
            background-size: cover;
        }
        ${ linkDirector } {
            cursor: pointer;
            position: absolute;
            top: 13px;
        }
        ${ closeButton } {
            position: absolute;
            width: 22px;
            height: 22px;
            z-index: 1000;
        }`;

        if (isMobile) {
            styleText +=
            `${ wrapper } {
                width: 100%;
                padding-top: 41.3%;
                bottom: 0;
            }
            ${ linkDirector } {
                width: 100%;
                height: 100%;
            }
            ${ closeButton } {
                right: calc(10% - 21px);
                top: calc(26% - 10px);
            }
            ${ bannerOverlay } {
                position: fixed;
                width: 100%;
                height: 100%;
                top: 0;
                left: 0;
                opacity: 0.4;
                background-color: rgb(0, 0, 0);
                z-index: 998;
            }`;
        } else {
            styleText +=
            `${ wrapper } {
                width: 718px;
                bottom: 15px;
                left: 50%;
                transform: translate(-50%);
                height: 100px;
            }
            ${ linkDirector } {
                width: 718px;
                height: 87px;
            }
            ${ closeButton } {
                top: 20px;
                right: 17px;
            }
            ${ bannerOverlay } {
                display: none;
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, linkDirector, closeButton, bannerOverlay } = classes;

        const bannerHtml =
        `<div class="${ wrapper }">
            <a class="${ linkDirector }" target="_blank" href="${ config.campaignHref }">
                <a class="${ closeButton }"></a>
            </a>
        </div>
        <div class="${ bannerOverlay }"></div>`;

        Insider.dom('body').append(bannerHtml);
    };

    self.campaignShow = function () {
        Insider.campaign.custom.show(variationId);

        self.setLocalStorage(hasSeenBeforeLocalStorageName, true, Insider.dateHelper.addDay(1));
    };

    self.setLocalStorage = (name, value, expires) => {
        Insider.storage.localStorage.set({
            name,
            value,
            expires,
        });
    };

    self.init();
})({});

false;
/* OPT-112922 END */