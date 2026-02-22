/* OPT-141013 START */
((self) => {
    'use strict';
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1188 : 1189;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    // const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const isControlGroup = false; /* Should be changed */
    const appendElement = 'nav[aria-label="Breadcrumbs navigation"]';
    const config = {
        spendGoalValue: [3, 6, 9, 12, 15],
        spendText: {
            first: {
                count: 'Add 3 more </br> Get 1 FREE',
                discount: '3 Added </br> 1 FREE',
            },
            second: {
                count: 'Add 6 more </br> Get 2 FREE',
                discount: '6 Added </br> 2 FREE',
            },
            third: {
                count: 'Add 9 more </br> Get 3 FREE',
                discount: '9 Added </br> 3 FREE',
            },
            fourth: {
                count: 'Add 12 more </br> Get 4 FREE',
                discount: '12 Added </br> 4 FREE',
            },
            last: {
                count: 'Add 15 more </br> Get 5 FREE',
                discount: '15 Added </br> 5 FREE',
            },
        },
        headerText: {
            empty: {
                before: 'Shop seeds from ANY breeder, and score free packs!',
                after: 'Shop seeds from ANY breeder, and score free packs!',
            },
        },
        colors: {
            check: 'rgba(115, 160, 84, 1)',
            empty: '#EBBB42',
            line: 'rgba(115, 160, 84, 1)',
        },
        checkmark: '✓',
        fontSize: {
            header: isDesktop ? '18px;' : '15px;',
            mark: isDesktop ? '18px;' : '14px;',
            discount: isDesktop ? '18px;' : '14px;',
            count: isDesktop ? '18px;' : '13px;',
        },
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        headerContainer: `ins-custom-header-container-${ variationId }`,
        barContainer: `ins-custom-bar-container-${ variationId }`,
        textContainer: `ins-custom-text-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        line: `ins-line-${ variationId }`,
        circle: `ins-circle-${ variationId }`,
        spendInfo: `ins-spend-info-${ variationId }`,
        spendCount: `ins-spend-count-${ variationId }`,
        spendDiscount: `ins-spend-discount-${ variationId }`,
        lineContainer: `ins-custom-line-container-${ variationId }`,
        coloredLine: `ins-colored-line-${ variationId }`,
        circleWidth: `ins-circle-width-${ variationId }`,
    };
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        const totalCartAmount = self.getTotalCartAmount();

        if (variationId && !isControlGroup && totalCartAmount >= 3 ) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.changedProgressBar();
            self.setEvents();
        }
    };
    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };
    self.buildCSS = () => {
        const { hide, wrapper, headerContainer, lineContainer, barContainer, textContainer, coloredLine, line,
            circle, circleWidth, spendInfo, spendCount, spendDiscount } = selectors;
        const { fontSize, colors } = config;
        const customStyle = `
            ${ wrapper } {
                width: 100%;
                background: rgba(62, 61, 48, 0.87);
                border-radius: 50px;
            }
            ${ hide } {
                display: none !important;
            }
            ${ headerContainer } {
                display: flex;
                position: relative;
                width: 100%;
                justify-content: center;
                align-items: center;
                padding: 22.5px;
                font-family: urw-form, sans-serif, Arial, Helvetica, sans-serif;
                font-style: normal;
                font-weight: 400;
                font-size: ${ fontSize.header };
                line-height: 20px;
                color: rgba(245, 245, 245, 1);
            }
            ${ headerContainer } span {
                font-weight: 900;
            }
            ${ barContainer } {
                display: flex;
                position: relative;
                justify-content: space-around;
                width: 100%;
            }
            ${ textContainer } {
                display: flex;
                position: relative;
                justify-content: space-evenly;
                width: 100%;
            }
            ${ lineContainer } {
                position: absolute;
                display: flex;
                align-items: center;
                width: 100%;
                top: 11px;
            }
            ${ line } {
                display: flex;
                background: ${ colors.empty };
                height: 8px;
                width: 80%;
                z-index: 1;
                border-radius: 15px;
                margin-left: 10%;
            }
            ${ coloredLine } {
                position: absolute;
                background: ${ colors.line };
                height: 8px;
                width: 80%;
                z-index: 1;
                border-radius: 15px;
                margin-left: 10%;
            }
            ${ circle } {
                display: flex;
                background: ${ colors.empty };
                width: 30px;
                height: 30px;
                border-radius: 30px;
                justify-content: center;
                align-items: center;
                color: #FFFFFF;
                font-size: ${ fontSize.mark };
                font-family: 'Circular-Loom';
                font-weight: 900;
                border: 1px white;
                border-style: solid;
                z-index: 3;
            }
            ${ circleWidth } {
                display: flex;
                justify-content: center;
                align-items: center;
            }
            ${ spendInfo } {
                width: 33.3%;
                padding: 10px 0px;
            }
            ${ spendCount } {
                display: flex;
                justify-content: center;
                align-items: center;
                font-family: urw-form, sans-serif, Arial, Helvetica, sans-serif;
                font-style: normal;
                font-weight: 400;
                font-size: ${ fontSize.count };
                line-height: 20px;
                letter-spacing: 0.02em;
                color: #EBBB42;
                padding-bottom: 10px;
            }
            ${ spendDiscount } {
                display: flex;
                justify-content: center;
                align-items: center;
                font-family: urw-form, sans-serif, Arial, Helvetica, sans-serif;
                font-style: normal;
                font-weight: 400;
                font-size: ${ fontSize.discount };
                line-height: 20px;
                letter-spacing: 0.02em;
                color: ${ colors.check };
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };
    self.buildHTML = () => {
        const { wrapper, goal, headerContainer, barContainer, lineContainer, line, coloredLine,
            textContainer } = classes;
        const outerHTML = `
          <div class="${ wrapper } ${ goal }">
            <div class="${ headerContainer }"></div>
            <div class="${ barContainer }">
              <div class="${ lineContainer }">
                <div class="${ line }"></div>
                <div class="${ coloredLine }"></div>
              </div>
            </div>
            <div class="${ textContainer }"></div>
          </div>
        `;

        Insider.dom(appendElement).prepend(outerHTML);
        self.setProgressCircle();
        self.setProgressText();
    };
    self.setProgressCircle = () => {
        const { circleWidth, circle } = classes;

        Insider.fns.keys(config.spendText).forEach(() => {
            const progressBarText = `
              <div class="${ circleWidth }">
                <div class="${ circle }"></div>
              </div>
            `;

            Insider.dom(selectors.barContainer).prepend(progressBarText);
        });
    };
    self.setProgressText = () => {
        const { spendInfo, spendCount, spendDiscount, hide } = classes;

        Insider.fns.keys(config.spendText).forEach((element) => {
            const progressBarText =
            `<div class="${ spendInfo }">
                <div class="${ spendCount }">
                  ${ config.spendText[element].count }
                </div>
                <div class="${ spendDiscount } ${ hide }">
                  ${ config.spendText[element].discount }
                </div>
            </div>`;

            Insider.dom(selectors.textContainer).append(progressBarText);
        });
    };
    self.changedProgressBar = () => {
        const spendGoalIndex = self.calculateSpendGoalIndex(self.getTotalCartAmount());
        const circleCount = config.spendGoalValue.length;
        const { coloredLine } = selectors;

        resetAllChanges('empty');

        if (spendGoalIndex === 0) {
            Insider.dom(coloredLine).css('width', `${ self.calculateWidthValue(true, spendGoalIndex) }%`);
        } else if (spendGoalIndex < circleCount) {
            self.changedBetweenRewards(spendGoalIndex);
            Insider.dom(coloredLine).css('width', `${ self.calculateWidthValue(false, spendGoalIndex) }%`);
        } else {
            resetAllChanges('check');
        }

        self.setSpendCountText(self.getTotalCartAmount());
        self.setHeaderText(spendGoalIndex);
    };
    self.calculateSpendGoalIndex = (totalCartAmount) => {
        const { spendGoalValue } = config;

        if (spendGoalValue.slice(-1).pop() <= totalCartAmount) {
            return spendGoalValue.length;
        }

        let spendGoalIndex;

        spendGoalValue.some((element, index) => {
            if (totalCartAmount < element) {
                spendGoalIndex = index;

                return true;
            }
        });

        return spendGoalIndex;
    };
    self.getTotalCartAmount = () => {
        const addedPackage = { 1: 0, 3: 0, 5: 0, 0: 0 };
        const cartItems = (JSON.parse(Insider.storage.localStorage.get('cart_totals')).data || {}).items || [];
        let mostAddedItemCount = 0;

        cartItems.forEach(function (item) {
            let lastCharacter = item.sku.slice(-1);

            lastCharacter = parseInt(lastCharacter);

            if (lastCharacter === 1 || lastCharacter === 3 || lastCharacter === 5 || lastCharacter === 0) {
                addedPackage[lastCharacter] = addedPackage[lastCharacter] + item.qty;
            }
        });
        for (const number in addedPackage) {
            if (addedPackage[number] > mostAddedItemCount) {
                mostAddedItemCount = addedPackage[number];
            }
        }

        return mostAddedItemCount;
    };

    const resetAllChanges = (selected) => {
        const { spendDiscount, coloredLine } = selectors;
        const rewardSituation = {
            empty: {
                fontWeight: '400',
                text: '',
                width: '0%',
            },
            check: {
                fontWeight: '700',
                text: config.checkmark,
                width: '100%',
            },
        };

        Insider.dom(spendDiscount).css('font-weight', rewardSituation[selected].fontWeight);
        Insider.dom(coloredLine).css('width', rewardSituation[selected].width);
    };

    self.calculateWidthValue = (isFirstReward) => {
        const totalCartAmount = self.getTotalCartAmount();

        if (isFirstReward) {
            return 0;
        }

        return 80 / 12 * (totalCartAmount - 3);
    };

    self.changedBetweenRewards = (index) => {
        const { spendDiscount, spendCount, circle } = selectors;

        for (let i = 0; i < index; i++) {
            Insider.dom(`${ spendDiscount }:eq(${ i })`).removeClass(classes.hide); //remove class var orjinalinde hide
            //ekli geldiği için ancak remove edip gösterdikten sonra tekrar hide'layacak kod yok.
            Insider.dom(`${ spendCount }:eq(${ i })`).addClass(classes.hide);
            Insider.dom(`${ circle }:eq(${ i })`).css('background', config.colors.check);
        }
    };
    self.setSpendCountText = (mostAdded) => {
        const { spendCount } = selectors;

        if (mostAdded >= 3 && mostAdded < 6) {
            for (let i = 1; i < 5; i++) {
                Insider.dom(`${ spendCount }:eq(${ i })`)
                    .html(`Add ${ ( i + 1 ) * 3 - mostAdded } More </br> Get ${ i + 1 } FREE`);
            }
        } else if (mostAdded >= 6 && mostAdded < 9) {
            for (let i = 2; i < 5; i++) {
                Insider.dom(`${ spendCount }:eq(${ i })`)
                    .html(`Add ${ ( i + 1 ) * 3 - mostAdded } More </br> Get ${ i + 1 } FREE`);
            }
        } else if (mostAdded >= 9 && mostAdded < 12) {
            for (let i = 3; i < 5; i++) {
                Insider.dom(`${ spendCount }:eq(${ i })`)
                    .html(`Add ${ ( i + 1 ) * 3 - mostAdded } More </br> Get ${ i + 1 } FREE`);
            }
        } else if (mostAdded >= 12 && mostAdded < 15) {
            for (let i = 4; i < 5; i++) {
                Insider.dom(`${ spendCount }:eq(${ i })`)
                    .html(`Add ${ ( i + 1 ) * 3 - mostAdded } More </br> Get ${ i + 1 } FREE`);
            }
        }
    };
    self.setHeaderText = () => {
        const { headerContainer } = selectors;
        Insider.dom(`${ headerContainer } > div`).remove();
        const heeaderText = `
          <div>
            ${ config.headerText.empty.before }
          </div>
        `;
        Insider.dom(headerContainer).append(heeaderText);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`cart:amount:update.calculate:progress:bar:${ variationId }`, () => {
            self.changedProgressBar();
        });
    };
    self.init();
})({});
true;
/* OPT-141013 END */