/* OPT-139334 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 967 : 968;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName =  `ins-coupon-code-${ variationId }`;
    const goalIds = {
        'kulakcik copied': 163,
        'copied': 165,
        'spin wheele': 164
    };

    const config = {
        backgroundColor: '#f63508',
        textColor: 'white',
        copiedBackgroundColor: '#E2FE94',
        couponCodeText: 'KUPON KODUNUZ:',
        copyButtonText: 'Kodu Kopyala',
        copiedText: 'Kopyalandı'
    };

    const classes = {
        couponContainer: `ins-coupon-container-${ variationId }`,
        couponBadge: `ins-coupon-badge-${ variationId }`,
        couponText: `ins-coupon-text-${ variationId }`,
        couponTextArea: `ins-coupon-text-area-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        menuCopyClipBoard: `ins-menu-copy-clipboard-${ variationId }`,
        couponCode: `ins-coupon-code-${ variationId }`,
        buttonArea: `ins-coupon-button-area-${ variationId }`,
        buttonBackground: `ins-copied-background-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        winnerCouponText: '.ins-copy-to-clipboard',
        copyButton: '.ins-preview-wrapper [data-clipboard-target=".ins-copy-to-clipboard"]',
        spinButton: '.ins-preview-wrapper .ins-spin-button'
    });

    self.init = () => {
        if (Insider.storage.session.get(storageName)) {
            self.showCampaign();
        } else {
            Insider.fns.onElementLoaded('.ins-slider-page[data-element-name="Page 2"].ins-active-slide', () => {
                setTimeout(() => {
                    self.showCampaign();

                    Insider.storage.session.set({
                        name: storageName,
                        value: Insider.dom(selectors.winnerCouponText).text()
                    });
                }, 2000);
            }).listen();
        }

        self.setEvents();
    };

    self.showCampaign = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.setCouponText();
        }
    };

    self.reset = () => {
        const { couponContainer, style } = selectors;

        Insider.dom(`${ couponContainer }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { couponContainer, couponBadge, menuCopyClipBoard, couponTextArea, buttonArea,
            buttonBackground } = selectors;
        const { backgroundColor, textColor, copiedBackgroundColor } = config;

        const css =
        `${ couponContainer } {
            position: fixed;
            top: 44%;
            left: ${ isDesktop ? '-93' : '-72' }px;
            height: ${ isDesktop ? '66' : '56' }px;
            width: ${ isDesktop ? '252' : '200' }px;
            background: ${ backgroundColor };
            z-index: 9;
            text-align: center;
            justify-content: center;
            transform: rotate(-90deg);
            color: ${ textColor };
            display: block;
            font-size: ${ isDesktop ? '15' : '13' }px;
        }
        ${ couponBadge } {
            width: 100%;
        }
        ${ menuCopyClipBoard } {
            width: 108px;
            color: red;
            background-color:white;
            margin-top: 7px;
        }
        ${ couponTextArea } {
            width: inherit;
            width: 100%;
            margin-top: 2px;
        }
        ${ buttonArea } {
            display: flex;
            text-align: center;
            justify-content: center;
            cursor: pointer;
        }
        ${ buttonBackground } {
            background-color: ${ copiedBackgroundColor }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(css).appendTo('body');
    };

    self.buildHTML = () => {
        const { couponContainer, couponBadge, couponText, menuCopyClipBoard, couponTextArea, buttonArea,
            couponCode } = classes;
        const { couponCodeText, copyButtonText } = config;

        const html =
        `<div class="${ couponContainer }">
            <div class="${ couponBadge }">
                <div class="${ couponTextArea }">
                    <div class="${ couponText }">${ couponCodeText } <b class="${ couponCode }"> </b></div>
                </div>
                <div class="${ buttonArea }">
                    <div class="${ menuCopyClipBoard }">${ copyButtonText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(html);
    };

    self.setCouponText = () => {
        const { couponCode, winnerCouponText } = selectors;
        const couponStorageData = Insider.storage.session.get(storageName);

        if (couponStorageData) {
            Insider.dom(couponCode).text(couponStorageData);
        } else {
            Insider.dom(couponCode).text(Insider.dom(winnerCouponText).text());
        }
    };

    self.setEvents = () => {
        const { couponCode, menuCopyClipBoard, copyButton, spinButton } = selectors;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.ins:custom:copy:button${ variationId }`,
            `${ menuCopyClipBoard }, ${ copyButton }, ${ spinButton } `, (event) => {
                if (Insider.dom(event.currentTarget).hasClass(classes.menuCopyClipBoard)) {
                    setTimeout(() => {
                        Insider.fns.copyToClipboard(couponCode);

                        Insider.dom(menuCopyClipBoard).text(config.copiedText)
                            .css('background-color', config.copiedBackgroundColor);
                    }, 1000);

                    self.sendGoal(goalIds['kulakcik copied']);
                } else if (Insider.dom(event.currentTarget).attr('data-clipboard-target') ===
                    '.ins-copy-to-clipboard') {
                    self.sendGoal(goalIds['copied']);
                } else if (Insider.dom(event.currentTarget).hasClass('ins-spin-button')) {
                    self.sendGoal(goalIds['spin wheele']);
                }
            });
    };

    self.sendGoal = (goalID) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.(builderId, goalID, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
        }
    };

    self.init();
})({});

true;
/* OPT-139334 END */