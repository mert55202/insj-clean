/* OPT-169009 START */
((self) => {
    'use strict';

    const builderId = 4959; /* OPT-172491 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let timer;
    const campaignStorage = `sp-camp-${ variationId }`; /* OPT-172491 */
    const internetProductVisitedStorage = 'ins-internet-product-in-cart-200301'; /* OPT-200301 */
    const storageName = `ins-is-registration-completed-${ variationId }`; /* OPT-177612 */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        mainText: `ins-custom-main-text-${ variationId }`,
        partyFaceIcon: `ins-custom-party-face-${ variationId }`,
        moneyIcon: `ins-custom-money-${ variationId }`,
        elipsShadow: `ins-custom-elips-shadow-${ variationId }`,
        subText: `ins-custom-sub-text-${ variationId }`,
        popupBackground: `ins-custom-popup-background-${ variationId }`,
        footerText: `ins-custom-footer-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        xButtonClose: '.l-mini_nav > .c-btn-close', /* OPT-172491 */
        mobileAuthenticationComplete: '.c-form-area > span',
        registrationCompleted: '#__BVID__65___BV_modal_body_' /* OPT-177612 */
    });

    const config = {
        partFaceIcoUrl: 'https://web-image.useinsider.com/upluscokrprd/defaultImageLibrary/Partying%20face-1725534236.png',
        moneyIconUrl: 'https://web-image.useinsider.com/upluscokrprd/defaultImageLibrary/image%203305-1727065221.png',
        mainTextTop: '이제 마지막 단계예요.',
        mainTextBottomSpan: '’5만원 상품권’',
        mainTextBottom: ' 받아가세요!',
        subText: '바로 결제되지 않으니 안심하세요!',
        footerText: '닫기',
        closeCampaignGoalId: 308,
    };

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.mobileAuthenticationComplete, () => {
                self.setEvents();
            }).listen();
        }
    };

    self.setEvents = () => {
        const { footerText, xButtonClose, registrationCompleted } = selectors;

        /* OPT-177612 START */
        Insider.fns.onElementLoaded(registrationCompleted, () => {
            Insider.storage.session.set({
                name: storageName,
                value: true,
            });
        }).listen();
        /* OPT-177612 END */

        Insider.eventManager.once(`mousemove.moves:to:another:tab:${ variationId }`, (event) => {
            const yThreshold = 5;
            const xThreshold = window.innerWidth;

            if (event.clientY < yThreshold && event.clientX < xThreshold) {
                if (!Insider.storage.localStorage.get(campaignStorage)) { /* OPT-172491 */
                    self.buildCampaign();
                } /* OPT-172491 */
            }
        });

        Insider.eventManager.once(`pointerup.close:button:${ variationId }`, xButtonClose, ({ isPrimary }) => {
            if (isPrimary) {
                self.buildCampaign();
            }
        });

        /* OPT-176831 START */
        Insider.eventManager.once(`click.activity:detection:${ variationId }`, Insider.fns.throttle(() => {
            self.startCampaignTimer();
        }, 200));

        Insider.eventManager.once(`scroll.activity:detection:${ variationId }`, Insider.fns.throttle(() => {
            self.startCampaignTimer();
        }, 200));
        /* OPT-176831 END */

        self.startCampaignTimer();

        Insider.eventManager.once(`click.close:campaign:${ variationId }`, footerText,
            () => {
                self.reset();
                Insider.utils.opt.sendCustomGoal(builderId, config.closeCampaignGoalId, true);
            });

        Insider.eventManager.once(`mouseout.exit:intent:${ variationId }`, window,
            Insider.fns.debounce(({ toElement, relatedTarget, clientY }) => {
                if (!toElement && !relatedTarget && clientY <= 0) {
                    if (!Insider.storage.localStorage.get(campaignStorage)) {
                        self.buildCampaign();
                    } /* OPT-172491 */
                }
            }, 401));
    };

    self.buildCampaign = () => {
        if (!Insider.storage.session.get(storageName) && Insider.storage.session.get(internetProductVisitedStorage)) { /* OPT-200301 */
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();

                /* OPT-200301 START */
                Insider.storage.session.set({
                    name: internetProductVisitedStorage,
                    value: false,
                });
                /* OPT-200301 END */
            }

            Insider.campaign.custom.show(variationId);
        } /* OPT-177612 */
    };

    self.startCampaignTimer = () => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            if (!Insider.storage.localStorage.get(campaignStorage)) { /* OPT-172491 */
                self.buildCampaign();
            } /* OPT-172491 */
        }, 30 * 1000);
    };

    self.reset = () => {
        const { style, wrapper, popupBackground } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ popupBackground }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, mainText, partyFaceIcon, moneyIcon, elipsShadow, subText, popupBackground,
            footerText } = selectors;

        const customStyle =
        `@font-face {
            font-family: 'NanumSquareNeoExtraBold';
            src: url(https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareNeo/NanumSquareNeoTTF-dEb.eot);
            src: url(https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareNeo/NanumSquareNeoTTF-dEb.eot?#iefix) format("embedded-opentype"), url(https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareNeo/NanumSquareNeoTTF-dEb.woff) format("woff"), url(https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareNeo/NanumSquareNeoTTF-dEb.ttf) format("truetype");
        }

        @font-face {
            font-family: 'Pretendard-Regular';
            src: url('https://fastly.jsdelivr.net/gh/Project-Noonnu/noonfonts_2107@1.1/Pretendard-Regular.woff') format('woff');
            font-weight: 400;
            font-style: normal;
        }

        ${ wrapper } {
            display: flex;
            flex-direction: column-reverse;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%,-50%);
            width: 476.6px;
            height: 465.74px;
            background: transparent;
            z-index: 999;
        }
        ${ container } {
            display: flex;
            flex-direction: column;
            alignItems: center;
            width: 476.6px;
            height: 380.38px;
            background: #FFFFFF;
            border-radius: 22.3585px;
            flex: none;
            order: 0;
            align-self: stretch;
            flex-grow: 0;
            top: 47.26px;
            left: 0;
            position: absolute;
        }
        ${ mainText } {
            font-family: 'NanumSquareNeoExtraBold';
            font-size: 32.3941px;
            line-height: 150%;
            text-align: center;
            letter-spacing: -0.06em;
            color: #000000;
            justify-content: center;
        }
        ${ subText } {
            font-family: 'Pretendard-Regular';
            font-style: normal;
            font-weight: 400;
            font-size: 20.3774px;
            line-height: 24px;
            text-align: center;
            letter-spacing: -0.02em;
            color: #000000;
            justify-content: center;
            position: absolute;
            /* left: calc(50% - 261px/2 + 0.57px); */
            top: 322.58px;
            width: 100%;
        }
        ${ partyFaceIcon } {
            position: absolute;
            width: 101px;
            left: calc(50% - 101px/2 + 0.2px);
            top: 0%;
            bottom: 78.28%;
            z-index: 999;
        }
        ${ mainText }:nth-child(1) {
            margin-top: 64.53px;
        }
        ${ mainText } span {
            color: #3d2ab2;
        }
        ${ moneyIcon } {
            box-sizing: border-box;
            position: absolute;
            width: 192.45px;
            height: 86.04px;
            left: calc(50% - 192.45px/2 + 0.57px);
            top: 198.11px;
            /* border: 0.566038px solid #9BA0C8; */
        }
        ${ elipsShadow } {
            position: absolute;
            width: 219.62px;
            height: 18.11px;
            left: 129.06px;
            top: 277.36px;
            background: #E3E5E9;
            filter: blur(4.64151px);
            border-radius: 50%;
        }
        ${ popupBackground } {
            position: fixed;
            width: 100vw;
            height: 100vh;
            background: #000000;
            top: 0;
            left: 0;
            z-index: 998;
            opacity: 0.6;
        }
        ${ footerText } {
            display: flex;
            height: 26px;
            order: 1;   
            font-family: 'Pretendard-Regular';
            font-style: normal;
            font-weight: 500;
            font-size: 20.3774px;
            line-height: 130%;
            text-align: center;
            letter-spacing: -0.02em;
            text-decoration-line: underline;
            color: #FFFFFF;
            justify-content: center;
            cursor: pointer;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, goal, mainText, partyFaceIcon, moneyIcon, elipsShadow, subText, popupBackground,
            footerText } = classes;
        const { mainTextTop, mainTextBottomSpan, mainTextBottom, subText: subTextContent, footerText: footerTextContent,
            partFaceIcoUrl, moneyIconUrl } = config;

        const outerHtml =
        `<div class="${ wrapper }">
            <img class="${ partyFaceIcon }" src=${ partFaceIcoUrl }> </img>
            <div class="${ container } ${ goal }">
                <label class="${ mainText }">${ mainTextTop }</label>
                <label class="${ mainText }"><span>${ mainTextBottomSpan }</span>${ mainTextBottom }</label>
                <div class="${ elipsShadow }"></div>
                <img class="${ moneyIcon }" src=${ moneyIconUrl }></img>
                <label class="${ subText }">${ subTextContent }</label>
            </div>
            <label class="${ footerText }">${ footerTextContent }</label>
        </div>
        <div class="${ popupBackground }"></div>`;

        Insider.dom('body').append(outerHtml);
    };

    self.init();
})({});
/* OPT-169009 END */