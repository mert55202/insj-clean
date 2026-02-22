/* OPT-145872 START */
((self) => {
    'use strict';

    const builderId = 237;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-user-actions-${ variationId }`;

    const userActions = Insider.storage.localStorage.get(storageName) ?? {
        copiedCouponCode: false,
        usedCouponCode: false,
        lastShownDate: 0
    };

    const config = {
        couponCode: 'TMZ01100',
        copyImage: 'https://image.useinsider.com/avansas/defaultImageLibrary/blobid4-1703162410.png',
        copiedImage: 'https://image.useinsider.com/avansas/defaultImageLibrary/blobid5-1703162424.png',
        sideBarImage: 'https://image.useinsider.com/avansas/defaultImageLibrary/blobid6-1703051875.jpeg',
        sideBarPopupImage: 'https://image.useinsider.com/avansas/defaultImageLibrary/blobid3%20%281%29-1703161664.jpeg',
        popupImage: 'https://image.useinsider.com/avansas/defaultImageLibrary/blobid2-1703184392.jpeg',
        redirectUrl: 'https://www.avansas.com/temizlik-ve-saglik-c-95'
    };

    const goalIds = {
        sideBar: 14,
        closePopup: 16,
        copiedCoupon: 17,
        purchasedWithCouponCode: 18,
        redirectLink: 22
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        sideBar: `ins-custom-sidebar-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        popupOverlay: `ins-custom-popup-overlay-${ variationId }`,
        popupWrapper: `ins-custom-popup-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        closeButton: `ins-custom-close-${ variationId }`,
        text: `ins-custom-text-${ variationId }`,
        copyButton: `ins-custom-copy-${ variationId }`,
        copiedButton: `ins-custom-copied-${ variationId }`,
        couponText: `ins-custom-coupon-text-${ variationId }`,
        buttonContainer: `ins-custom-button-container-${ variationId }`,
        button: `ins-custom-button-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        promotion: '.cart-summary-item.promotion-row .text-end'
    });

    self.init = () => {
        if (variationId) {
            if (self.checkConditions()) {
                //self.checkSellerIdExists();
                self.buildCampaign();
            }

            self.checkPurchasedWithCoupon();
        }
    };

    self.checkConditions = () => {
        const { usedCouponCode, lastShownDate } = userActions;

        const hour = Insider.dateHelper.getUTCHour() - Insider.dateHelper.getTimezoneOffsetAsHours();

        const isOnTime = hour >= 8 && hour <= 18;

        return !Insider.systemRules.call('isOnCartPage') && !Insider.fns.hasParameter('/login') &&
            !Insider.fns.hasParameter('/register') && !Insider.fns.hasParameter('/checkout') &&
            !usedCouponCode && Insider.dateHelper.daysPastUntilNow(lastShownDate) > 7 && isOnTime;
    };

    /*self.checkSellerIdExists = () => {
        const customerId = parseInt(((
            Insider.utils.getDataFromDataLayer('userInfo') ?? {}).companyCode ?? ''), 10).toString();
        const requestData = {
            partnerName: Insider.partner.name,
            lists: {
                customerIdList_OPT145872: [customerId]
            }
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/product-list/check',
            data: requestData,
            parse: true,
            success: (response) => {
                if ((((response ?? {}).data ?? {}).customerIdList_OPT145872 ?? []).length) {
                    self.buildCampaign();
                }
            },
            error: (error) => {
                Insider.logger.log(`Error occurred variationId:${ variationId } ${ error }`);
            }
        });
    };*/

    {
        "partnerName": "avansas",
        "listName": "temizlikUserList_OPT147961",
        "-data": [],
        "fileUrl": "https://gist.githubusercontent.com/yasir-useinsider/deb623406cf5c577d2de9481531d9ffe/raw/e88905dcb28868318c7703d568dab8c8dd005f0c/temizlikUserList.csv"
    }

    {
        "partnerName": "avansas",
        "listName": "ofisUserList_OPT147961",
        "-data": [],
        "fileUrl": "https://gist.githubusercontent.com/yasir-useinsider/240ecacbad243ae11253a9603d1e7f98/raw/c85f207d9c7ad5bd56e6a0a8af27b8c1a9602c76/ofisUserList.csv"
    }

    self.buildCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildPopupHTML();
            self.buildSiderBarHTML();
            self.setEvents();
        }

        self.showCampaign();
    };

    self.reset = () => {
        const { style, sideBar, wrapper, popupOverlay, popupWrapper } = selectors;

        Insider.dom(`${ style }, ${ sideBar }, ${ wrapper }, ${ popupOverlay }, ${ popupWrapper }`).remove();
    };

    self.buildCSS = () => {
        const {
            wrapper, popupOverlay, sideBar, popupWrapper, container, closeButton, text, couponText, buttonContainer,
            hide, copyButton, copiedButton, button
        } = selectors;
        const { popupImage, sideBarImage, sideBarPopupImage, copyImage, copiedImage } = config;

        const customStyle =
        `${ wrapper } {
            position: fixed;
            bottom: 0px;
            right: 0px;
            z-index: 9999999999;
            background-color: #0039a6;
            animation-duration: 300ms;
            animation-iteration-count: 1;
            animation-fill-mode: forwards;
            box-shadow: 0 0 35px 2px #00000036;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
        }
        ${ popupOverlay } {
            z-index: 99999;
            background-color: rgba(0,0,0,0.4);
            position: fixed;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ popupWrapper } {
            position: fixed;
            z-index: 999999;
            background-color: #0039a6;
            animation-duration: 300ms;
            animation-iteration-count: 1;
            animation-fill-mode: forwards;
            box-shadow: 0 0 35px 2px #00000036;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) !important;
        }
        ${ popupWrapper } ${ container } {
            text-align: center;
            color: #FFFFFF;
            width: 450px;
            background-image: url("${ popupImage }");
            height: 450px;
            background-size: contain;
            background-repeat: no-repeat;
        }
        ${ popupWrapper } ${ buttonContainer } {
            bottom: 30px;
        }
        ${ popupWrapper } ${ button } {
            width: 215px;
            height: 40px;
        }
        ${ popupWrapper } ${ couponText } {
            width: 116px;
            font-size: 19px;
            bottom: 109px;
            right: 77px;
        }
        ${ sideBar } {
            background-image: url("${ sideBarImage }");
            background-size: contain;
            background-repeat: no-repeat;
            position: fixed;
            bottom: 0;
            height: 50px;
            width: 251px;
            right: 0px;
            z-index: 9999999999;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            cursor: pointer;
        }
        ${ container } {
            text-align: center;
            color: #FFFFFF;
            width: 440px;
            background-image: url("${ sideBarPopupImage }");
            height: 220px;
            background-size: contain;
            background-repeat: no-repeat;
        }
        ${ closeButton } {
            right: 3px;
            position: absolute;
            top: 5px;
            font-size: 25px;
            font-weight: 700;
            line-height: 25px;
            width: 27px;
            height: 27px;
            cursor: pointer;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
            color: #FFFFFF;
            padding: 0 7px;
        }
        ${ text } {
            font-family: Swis721 Cn BT;
            font-weight: 700;
            font-size: 17px;
            letter-spacing: 0.5px;
            line-height: 24px;
        }
        ${ couponText } {
            width: 116px;
            border-radius: 4px;
            color: #2445aa !important;
            font-size: 17px;
            font-family: Swis721 Cn BT;
            font-weight: 700;
            line-height: 24px;
            cursor: default;
            position: absolute;
            bottom: 53px;
            right: 91px;
        }
        ${ buttonContainer } {
            display: flex;
            flex-direction: column;
            gap: 5px;
            position: absolute;
            bottom: 9px;
            left: 50%;
            transform: translate(-50%, 0) !important;
        }
        ${ copyButton } {
            background-image: url("${ copyImage }");
        }
        ${ copiedButton } {
            background-image: url("${ copiedImage }");
        }
        ${ button } {
            width: 187px;
            height: 32px;
            background-size: contain;
            background-repeat: no-repeat;
            cursor: pointer;
        }
        ${ hide } {
            display: none;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildPopupHTML = () => {
        const { popupOverlay, popupWrapper, closeButton } = classes;

        const popupHTML =
        `<div class="${ popupOverlay }"></div>
        <div class="${ popupWrapper }">
            <div class="${ closeButton }">×</div>    
            ${ self.buildInnerHTML() }
        </div>`;

        Insider.dom('body').append(popupHTML);
    };

    self.buildSiderBarHTML = () => {
        const { sideBar, wrapper, hide, closeButton, goal } = classes;

        const sideBarHTML =
        `<div class="${ sideBar } ${ goal } ${ hide }"></div>
        <div class="${ wrapper } ${ hide }">
            <div class="${ closeButton }">×</div>    
            ${ self.buildInnerHTML() }
        </div>`;

        Insider.dom('body').append(sideBarHTML);
    };

    self.buildInnerHTML = () => {
        const { container, copyButton, copiedButton, button, couponText, buttonContainer, hide, goal
        } = classes;
        const { couponCode } = config;

        const innerHTML =
        `<div class="${ container } ${ goal }">
            <div class="${ couponText }">${ couponCode }</div>
            <div class="${ buttonContainer }">
                <div class="${ copyButton } ${ button }"></div>
                <div class="${ copiedButton } ${ button } ${ hide }"></div>
            </div>
        </div>`;

        return innerHTML;
    };

    self.setEvents = () => {
        const { hide, button } = classes;
        const { couponCode, redirectUrl } = config;
        const { closePopup, copiedCoupon, sideBar: sideBarGoal, redirectLink } = goalIds;
        const { sideBar, wrapper, closeButton, popupWrapper, popupOverlay, copyButton, copiedButton, container
        } = selectors;

        Insider.eventManager.once(`click.close:button:${ variationId }`, closeButton, (event) => {
            if (Insider.dom(event.target).parents(popupWrapper).exists()) {
                Insider.dom(`${ popupWrapper }, ${ popupOverlay }`).remove();

                Insider.dom(wrapper).removeClass(hide);
            } else {
                Insider.dom(sideBar).removeClass(hide);
                Insider.dom(wrapper).addClass(hide);
            }

            Insider.utils.opt.sendCustomGoal(builderId, closePopup, true);
        });

        Insider.eventManager.once(`click.copy:button:${ variationId }`, copyButton, () => {
            window.navigator.clipboard.writeText(couponCode);

            Insider.dom(copyButton).addClass(hide);
            Insider.dom(copiedButton).removeClass(hide);

            userActions.copiedCouponCode = true;

            self.setStorage(userActions);

            Insider.utils.opt.sendCustomGoal(builderId, copiedCoupon, true);
        });

        Insider.eventManager.once(`click.side:bar:${ variationId }`, sideBar, () => {
            Insider.dom(sideBar).addClass(hide);
            Insider.dom(wrapper).removeClass(hide);

            Insider.utils.opt.sendCustomGoal(builderId, sideBarGoal, true);
        });

        Insider.eventManager.once(`click.redirect:page:${ variationId }`, container, (event) => {
            if (!Insider.dom(event.target).hasClass(button)) {
                Insider.utils.opt.sendCustomGoal(builderId, redirectLink, true);

                setTimeout(() => {
                    window.location.href = redirectUrl;
                }, 500);
            }
        });
    };

    self.setStorage = (value) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value,
            expires: 365
        });
    };

    self.showCampaign = () => {
        userActions.lastShownDate = Insider.dateHelper.getTime();

        self.setStorage(userActions);

        Insider.campaign.custom.show(variationId);
    };

    self.checkPurchasedWithCoupon = () => {
        if (Insider.systemRules.call('isOnAfterPaymentPage') &&
            Insider.dom(selectors.promotion).text().trim().includes(config.couponCode)) {
            Insider.utils.opt.sendCustomGoal(builderId, goalIds.purchasedWithCouponCode, true);

            userActions.usedCouponCode = true;

            self.setStorage(userActions);
        }
    };

    self.init();
})({});
/* OPT-145872 END */