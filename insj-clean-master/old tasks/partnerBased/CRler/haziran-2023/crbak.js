/* OPT-115426 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1320 : 1319;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const popupDoneStorageName = 'ins-popup-done-opt-115426';
    const formFilledStorageName = 'ins-form-filled-opt-115426';
    const urlParameters = ['/kamera-sistemleri', '/ev-guvenligi', '/urun/akilli-video',
        'urun/kamerali-hareket-dedektoru'];

    const classes = {
        overlay: `ins-overlay-${ variationId }`,
        popup: `ins-popup-${ variationId }`,
        join: `sp-custom-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        self.listenFormFilled();
        self.checkExitIntent();
    };

    self.listenFormFilled = () => {
        urlParameters.some((urlParameter) => {
            if (Insider.fns.hasParameter(urlParameter)) {
                Insider.fns.onElementLoaded('.success', () => {
                    self.setStorage(formFilledStorageName);
                }).listen();

                return true;
            }
        });
    };

    self.setStorage = (storageName) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 365
        });
    };

    self.checkExitIntent = () => {
        if (isMobile) {
            const onFastScroll = function (callback) {
                let lastOffset = Insider.dom(window).scrollTop();
                let lastDate = new Date().getTime();
                let isRun = false;
                const listeningScrollDirection = 'Up';
                const scrollEvent = `scroll.ins-${ variationId }`;

                Insider.eventManager.once(scrollEvent, window, (event) => {
                    const delayInMs = event.timeStamp - lastDate;
                    const offset = event.target.scrollingElement.scrollTop - lastOffset;
                    const speedPerMs = offset / delayInMs;

                    if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                        isRun = true;
                        Insider.eventManager.off(scrollEvent);
                        callback();
                    }

                    lastDate = event.timeStamp;
                    lastOffset = event.target.scrollingElement.scrollTop;
                });
            };

            onFastScroll(() => {
                !Insider.storage.localStorage.get(formFilledStorageName) && self.createPopup();
            });
        } else {
            Insider.utils.onExitIntended(true, function () {
                !Insider.storage.localStorage.get(formFilledStorageName) && self.createPopup();
            });
        }
    };

    self.createPopup = () => {
        if (variationId && !Insider.storage.localStorage.get(popupDoneStorageName)) {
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
        Insider.dom(`${ selectors.overlay }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.overlay } {
            background-color: rgba(0,0,0,0.6);
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 100%;
            position: fixed;
            z-index: 9999999;
            top: 0px;
            left: 0px;
        }
        ${ selectors.popup } {
            position: fixed;
            z-index: 99999999;
            width: ${ isMobile ? '338px;' : '500px;' }
            height: ${ isMobile ? '178px;' : '260px;' }
            border: 0px none rgb(51, 51, 51);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 3px 1px;
            background-image: url(https://image.useinsider.com/pronet/defaultImageLibrary/Pronet_PopUp_2-1676964472.png);
            background-size: cover;
        }
        ${ selectors.closeButton } {
            position: absolute;
            top: 7px;
            right: 7px;
            cursor: pointer;
            color: black;
            font-size: ${ isMobile ? '4.5rem;' : '3rem;' }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const htmlText =
        `<div class="${ classes.overlay }"></div>
        <div class="${ classes.popup } ${ classes.join }">
            <div class="${ classes.closeButton }">✕</div>
        </div>`;

        Insider.dom('body').append(htmlText);
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.pop:up:close:${ variationId }`,
            `${ selectors.overlay }, ${ selectors.closeButton }`, () => {
                if (typeof Insider.__external.sendCustomGoal === 'function') {
                    Insider.__external.sendCustomGoal(builderId, 101, true);
                } else {
                    Insider.logger.log('sendCustomGoal is not a function');
                }

                self.setStorage(popupDoneStorageName);
                self.reset();
            });
    };

    self.init();
})({});

false;
/* OPT-115426 END */


/* OPT-115380 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1980 : 1979;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const clickEvent = isMobile ? 'touchend' : 'click';
    const goalId =  isMobile ? 245 : 246;
    const leadCollectionBuilderId = 1994;
    const leadCollectionVariationId = Insider.campaign.userSegment.
        getActiveVariationByBuilderId(leadCollectionBuilderId);

    const configImageSource = {
        desktop: 'https://image.useinsider.com/petihtiyac/defaultImageLibrary/400x200-1677662335.jpeg',
        mobile: 'https://image.useinsider.com/petihtiyac/defaultImageLibrary/300x150-1677662356.jpeg'
    };

    const classes = {
        style: `ins-information-image-style-${ variationId }`,
        wrapper: `ins-information-image-wrapper-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        flexRow: `ins-display-flex-column-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    const partnerSelectors = {
        appendLocationDesktop: '#productLeft',
        appendAfterLocationMobile: '.priceAlertLink',
    };

    self.init = () => {
        if (Insider.fns.hasParameter('/nd')) {
            if (!isControlGroup && variationId ) {
                self.reset();
                self.buildCss();
                self.buildHtml();
                self.setEvents();
            }
              
            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { appendAfterLocationMobile, appendLocationDesktop } = partnerSelectors;
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();

        Insider.dom(appendAfterLocationMobile).parent().parent().removeClass(classes.flexRow);

        Insider.dom(appendLocationDesktop).removeClass(classes.flexRow);
    };

    self.buildCss = () => {
        const { desktop, mobile } = configImageSource;

        const { flexRow, wrapper } = selectors;

        const imageStyle =
        `${ wrapper } {
            display: block;
            background-image:url("${ isMobile ? mobile : desktop }");
            height: ${ isMobile ? 150 : 200 }px;
            width: ${ isMobile ? 300 : 400 }px;
            cursor: pointer;
            margin: ${ isMobile ? 'auto' : '0 0 0 30px' };
            position: relative;
            top: ${ isMobile ? '10px' : '20px' };
            z-index: 1;
        }
        ${ flexRow } {
            display: flex;
            flex-direction: column;  
        }`;

        Insider.dom('<style>').addClass(classes.style).html(imageStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, join } = classes;
        const { appendLocationDesktop, appendAfterLocationMobile } = partnerSelectors;

        const imageHtml = `<div class="${ wrapper } ${ join }"></div>`;

        if (isMobile) {
            Insider.dom(appendAfterLocationMobile).parent().parent().addClass(classes.flexRow);

            Insider.dom(appendAfterLocationMobile).parent().after(imageHtml);
        } else {
            Insider.dom(appendLocationDesktop).addClass(classes.flexRow);

            Insider.dom(appendLocationDesktop).append(imageHtml);
        }
    };

    self.setEvents = () => {
        Insider.eventManager.once(`${ clickEvent }.open:lead:collection:from:image:${ variationId }`, selectors.wrapper,
            () => {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                Insider.campaign.info.show(leadCollectionVariationId);
            });

        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (method === 'POST' && url.indexOf('/petihtiyac') > -1) {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, goalId, true);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                    }
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function.');
        }
    };

    self.init();
})({});

false;
/* OPT-115380 END */

/* OPT-101065 START */
if (typeof Insider.__external.sendCustomGoal === 'function') {
    var isOnMainPage = Insider.systemRules.call('isOnMainPage');
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');

    if (isOnMainPage || isOnProductPage) {
        var backToTopButtonSelector = '#btn-back-to-top';
        var builderId = Insider.browser.isMobile() ? 1315 : 1314;
        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        var eventName = isOnMainPage ? 'main:page' : 'article:page';
        var goalId = isOnMainPage ? 123 : 124;

        Insider.eventManager.once('touchend.back:to:etop:' + eventName + ':' + variationId,
            backToTopButtonSelector, function () {
                Insider.__external.sendCustomGoal(builderId, goalId, true);
            });
    }

    true;
} else {
    Insider.logger.log('sendCustomGoal is not a function');
}
/* OPT-101065 END */