/* OPT-109520 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 145 : 144;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const thresholdAmount = 150;
    let cartAmount = Insider.systemRules.call('getTotalCartAmount');

    const classes = {
        wrapper: `ins-progress-bar-wrapper-${ variationId }`,
        title: `ins-progress-bar-title-${ variationId }`,
        content: `ins-progress-bar-content-${ variationId }`,
        leftPrice: `ins-progress-bar-left-price-${ variationId }`,
        progressBarContainer: `ins-progress-bar-container-${ variationId }`,
        progressBar: `ins-progress-bar-${ variationId }`,
        progressBarBackground: `ins-progress-bar-background-${ variationId }`,
        rightPrice: `ins-progress-bar-right-price-${ variationId }`,
        style: `ins-progress-bar-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.listenCartAmountUpdate = () => {
        Insider.eventManager.once(`cart:amount:update.amount:check:for:progress:bar:${ variationId }`, () => {
            cartAmount = Insider.systemRules.call('getTotalCartAmount');

            if (cartAmount < thresholdAmount && Insider.systemRules.call('getCartCount') > 0) {
                Insider.campaign.custom.show(variationId);

                self.init();
            } else if (Insider.storage.localStorage.get(`sp-camp-${ variationId }`)
                && Insider.systemRules.call('getCartCount') === 0) {
                self.reset();
            } else if (Insider.storage.localStorage.get(`sp-camp-${ variationId }`)) {
                self.init();
            }
        });
    };

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.wrapper }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const { wrapper, title, content, leftPrice, progressBarContainer, progressBar, progressBarBackground,
            rightPrice } = selectors;
        const styleText =
        `${ wrapper } {
            ${ isMobile ? 'margin-top: 15px;' : 'margin-bottom: 10px;' }
            font-family: Avenir-Book, Avenir, Helvetica, Arial;
        }
        ${ title } {
            text-align: center;
            padding: 5px;
            font-size: 14px;
        }
        ${ content } {
            display: flex;
            height: 20px;
            font-size: 13px;
        }
        ${ leftPrice } {
            display: flex;
            align-items: center;
            width: 4%;
        }
        ${ progressBarContainer } {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 86%;
        }
        ${ progressBar } {
            height: 60%;
            width: 95%;
            border: 1px solid black;
        }
        ${ progressBarBackground } {
            height: 100%;
            width: ${ self.getProgressBarFillWidth() }%;
            background: black;
        }
        ${ rightPrice } {
            display: flex;
            align-items: center;
            width: 10%;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.getProgressBarFillWidth = () => {
        const fillPercent = (cartAmount * 100) / thresholdAmount;

        if (fillPercent >= 100) {
            return 100;
        }

        return fillPercent;
    };

    self.buildHTML = () => {
        const appendSelector = isMobile ? '.h4.medium-margin-bottom-1x' : '.h4.margin-bottom-1x';
        const { wrapper, title, content, leftPrice, progressBarContainer, progressBar, progressBarBackground,
            rightPrice } = classes;
        const htmlText =
        `<div class="${ wrapper }">
            <div class="${ title }">${ self.getTitleText() }</div>
            <div class="${ content }">
                <div class="${ leftPrice }">$0</div>
                <div class="${ progressBarContainer }">
                    <div class="${ progressBar }">
                        <div class="${ progressBarBackground }"></div>
                    </div>
                </div>
                <div class="${ rightPrice }">$${ thresholdAmount }</div>
            </div>
        </div>`;

        Insider.dom(appendSelector).after(htmlText);
    };

    self.getTitleText = () => {
        let titleText = '';

        if (cartAmount >= thresholdAmount) {
            titleText = 'YOU\'VE QUALIFIED FOR FREE SHIPPING';
        } else {
            const neededCartAmount = (thresholdAmount - cartAmount).toFixed(2);

            titleText = 'YOU\'RE $' + neededCartAmount + ' AWAY FROM FREE SHIPPING';
        }

        return titleText;
    };

    self.listenCartAmountUpdate();
})({});

false;
/* OPT-109520 END */