/* OPT-157251 START */
((self) => {
    'use strict';

    const builderId = 3969; /* OPT-192555 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let clickedButton = ''; /* OPT-192555 */
    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        overlay: `ins-overlay-${ variationId }`,
        toast: `ins-toast-${ variationId }`,
        image: `ins-image-${ variationId }`,
        buttons: `ins-buttons-${ variationId }`,
        left: `ins-left-button-${ variationId }`,
        seperator: `ins-seperator-${ variationId }`,
        right: `ins-right-button-${ variationId }`,
        /* OPT-192555 START */
        customBackButton: `ins-back-button-${ variationId }`,
        customMenuButton: `ins-menu-button-${ variationId }`
        /* OPT-192555 END */
    };
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        /* OPT-192555 START */
        backButton: '.c-btn-prev',
        menuButton: '.c-btn-menu',
        topBanner: '.top-banner',
        topBannerCloseButton: '.c-btn-close-2'
        /* OPT-192555 END */
    });
    const toastConfig = {
        leftButton: '하루간 보지 않기',
        rightButton: '닫기',
        imageLink: 'https://web-image.useinsider.com/upluscokrprd/defaultImageLibrary/250508_MO_toast-1747025579.gif',
        imageAltText: '캠페인 템플릿',
        redirectUrl: 'https://www.lguplus.com'
    };
    const goals = {
        oneDay: 249,
        defaultClose: 248,
        imageClick: 247
    };
    /* OPT-192555 START */
    const storageNames = {
        oneDayControl: 'ins-one-day-control-192555',
        reEligibility: 'ins-session-re-eligibility-192555',
        imageClicked: 'ins-image-clicked-192555'
    };
    /* OPT-192555 END */

    self.init = () => {
        const { oneDayControl, reEligibility, imageClicked } = storageNames;

        if (variationId && !Insider.storage.localStorage.get(oneDayControl) &&
            !Insider.storage.localStorage.get(reEligibility) && !Insider.storage.localStorage.get(imageClicked)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                /* OPT-192555 START */
                self.reset();
                self.setButtons();
                self.buildCSS();
                self.setEvent();
                /* OPT-192555 END */
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, overlay, toast, customBackButton, customMenuButton } = selectors;

        Insider.dom(`${ style }, ${ toast }, ${ overlay }, ${ customBackButton }, ${ customMenuButton }`).remove();
    };

    /* OPT-192555 START */
    self.setButtons = () => {
        const { backButton, menuButton } = selectors;
        const { customBackButton: customBackButtonClass, customMenuButton: customMenuButtonClass } = classes;

        const customMenuButton = `<div class="${ customMenuButtonClass }"></div>`;
        const customBackButton = `<div class="${ customBackButtonClass }"></div>`;

        Insider.dom(backButton).after(customBackButton);
        Insider.dom(menuButton).after(customMenuButton);
    };
    /* OPT-192555 END */

    self.buildCSS = () => {
        /* OPT-192555 START */
        const { overlay, toast, image, buttons, left, seperator, right, customBackButton,
            customMenuButton, topBanner } = selectors;

        const isTopBannerExist = Insider.dom(topBanner).exists();
        /* OPT-192555 END */

        const customStyle =
        `${ overlay } {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #000000;
            opacity: 0.6; 
            z-index: 999; 
        }
        /* OPT-192555 START */
        ${ customBackButton },
        ${ customMenuButton } {
            position: absolute;
            width: 40px;
            height: 40px;
            background-color: #000000;
            opacity: 0; 
            z-index: 999; 
        }
        ${ customBackButton } {
            top: ${ isTopBannerExist ? 53 : 5 }px;
            left: 3px;
        }
        ${ customMenuButton } {
            top: ${ isTopBannerExist ? 53 : 5 }px;
            right: 3px;
        }
        /* OPT-192555 END */
        ${ toast } {
            display: flex;
            position: fixed;
            bottom: 0;
            flex-direction: column;
            width: 100%;
            z-index: 1000;
        }
        ${ image } {
            border-radius: 30px 30px 0px 0px;
        }
        ${ buttons } {
            display: flex;
            flex-direction: row;
            background: white;
            color: gray;
            height: 52px;
            text-align: center;
            align-items: center;
        }
        ${ left } {
            width: 50%;
            height: 52px;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #3f3f3f;
            font-weight: bold;
        }
        ${ seperator } {
            color: gray !important;
            border: 1px solid gray;
            height: 15px !important;
            margin: auto;
        }
        ${ right } {
            width: 50%;
            height: 52px;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #3f3f3f;
            font-weight: bold;
        }
        @media (orientation: landscape) {
            ${ overlay }, ${ toast } {
              display: none !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setEvent = () => {
        const { left, right, image, customBackButton, customMenuButton, topBannerCloseButton } = selectors;
        const { oneDayControl, reEligibility, imageClicked } = storageNames;
        const { oneDay, defaultClose, imageClick } = goals;
        const { customBackButton: customBackButtonClass, customMenuButton: customMenuButtonClass } = classes;

        /* OPT-192555 START */
        Insider.eventManager.once(`click.navigation:button:${ variationId }`,
            `${ customBackButton }, ${ customMenuButton }`, (event) => {
                self.buildHtml();

                const $target = Insider.dom(event.target);

                if ($target.hasClass(customBackButtonClass)) {
                    clickedButton = 'back';
                } else if ($target.hasClass(customMenuButtonClass)) {
                    clickedButton = 'menu';
                }
            });

        Insider.eventManager.once(`touchend.banner:close:${ variationId }`, topBannerCloseButton, () => {
            self.reset();
            self.setButtons();
            self.buildCSS();
        });
        /* OPT-192555 END */

        Insider.eventManager.once(`click.left:button:${ variationId }`, left, () => {
            Insider.utils.opt.sendCustomGoal(builderId, oneDay, false);

            self.reset();

            Insider.storage.set({
                name: oneDayControl,
                value: true,
                expires: Insider.dateHelper.addDay(1)
            }, 'localStorage', false);

            self.nativeButtonClick(); /* OPT-192555 */
        });

        Insider.eventManager.once(`click.right:button:${ variationId }`, right, () => {
            Insider.utils.opt.sendCustomGoal(builderId, defaultClose, false);

            self.reset();

            Insider.storage.set({
                name: reEligibility,
                value: true,
                expires: new Date(Date.now() + 30 * 60 * 1000) // 30분
            }, 'localStorage', false);

            self.nativeButtonClick(); /* OPT-192555 */
        });

        Insider.eventManager.once(`click.image:button:${ variationId }`, image, () => {
            Insider.utils.opt.sendCustomGoal(builderId, imageClick, false);

            Insider.storage.set({
                name: imageClicked,
                value: true,
                expires: Insider.dateHelper.addDay(30)
            }, 'localStorage', false);

            setTimeout(() => {
                window.location.href = toastConfig.redirectUrl; /* OPT-192555 */
            }, 500);
        });
    };

    /* OPT-192555 START */
    self.nativeButtonClick = () => {
        const { menuButton, backButton } = selectors;

        if (clickedButton === 'menu') {
            Insider.dom(menuButton).click();
        } else {
            Insider.dom(backButton).click();
        }
    };
    /* OPT-192555 END */

    self.buildHtml = () => {
        const { overlay, toast, goal, image, buttons, left, seperator, right } = classes;
        const { leftButton, rightButton, imageLink, imageAltText } = toastConfig;

        const toastHtml =
        `<div class="${ overlay }"></div>
        <div class="${ toast } ${ goal }">
            <img class="${ image }" src="${ imageLink }" alt="${ imageAltText }">
            <div class="${ buttons }">
                <div class="${ left }">${ leftButton }</div>
                <div class="${ seperator }"></div>
                <div class="${ right }">${ rightButton }</div>
            </div>
        </div>`;

        Insider.dom('body').after(toastHtml);
    };

    return self.init();
})({});
/* OPT-157251 END */
