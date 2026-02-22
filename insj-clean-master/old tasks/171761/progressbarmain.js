/* OPT-168249 START */
Insider.__external.showProgressBarCampaign168249 = (config) => {
    const { builderId } = config;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-coupon-prize-${ variationId }`;
    const tickImage = 'https://image.useinsider.com/chubbth/defaultImageLibrary/check-1687973363.png';
    const self = {};
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        prizeWrapper: `ins-custom-prize-wrapper${ variationId }`,
        progressContainer: `ins-custom-progress-container-${ variationId }`,
        progressStep: `ins-custom-progress-step-${ variationId }`,
        progressCircle: `ins-custom-progress-circle-${ variationId }`,
        progressCheck: `ins-custom-progress-check-${ variationId }`,
        progressConnector: `ins-custom-progress-connector-${ variationId }`,
        active: `ins-custom-active-${ variationId }`,
        completed: `ins-custom-completed-${ variationId }`,
        relative: `ins-custom-relative-${ variationId }`,
        flex: `ins-custom-flex-${ variationId }`,
        visible: `ins-custom-visible-${ variationId }`,
        stepText: `ins-custom-step-text-${ variationId }`,
        stepTextContainer: `ins-custom-step-text-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.cgt-step-title',
        prizeAppendLocation: '.cgt-confirmation-info',
        currentPrice: '.cgt-total-premium strong',
        partnerForm: '.cgt-plan-form',
    });

    let currentStep = 0;
    let currentPrice = 0;
    let intervalId = false;
    let isObjectFounded = false;

    self.init = () => {
        self.reset();

        if (variationId && Insider.fns.hasParameter('/plan')) {
            if (!intervalId && !isObjectFounded) {
                self.checkObject();
            }

            if (self.isProgressBarEligible()) {
                if (!isControlGroup) {
                    self.reset();
                    self.fetchCurrentPrice();
                    self.determineCurrentStep();
                    self.buildCSS();
                    self.buildHTML();
                    self.updateProgress();
                    self.setEvents();
                }

                self.showCampaign();
            } else {
                self.reset();
            }
        }

        if (variationId && Insider.systemRules.call('isOnAfterPaymentPage') &&
                Insider.storage.localStorage.get(storageName)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCSS();
                self.showPrize();
                self.resetPrizeStorage();
            }

            self.showCampaign();
        }
    };

    self.checkObject = () => {
        intervalId = setInterval(() => {
            if (window?.insider_object?.product?.custom !== undefined) {
                clearInterval(intervalId);

                isObjectFounded = true;

                self.init();
            } else {
                self.reset();
            }
        }, 300);
    };

    self.isProgressBarEligible = () => {
        const { international_or_domestic_trip, single_or_annual_trip } =
            Insider.utils.getDataFromIO('product', 'custom');

        return international_or_domestic_trip === 'International' && /* OPT-171761 */
                single_or_annual_trip === config.tripCondition;
    };

    self.reset = () => {
        const { style, wrapper, relative } = selectors;

        clearInterval(intervalId);

        Insider.dom(relative).removeClass(classes.relative);
        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.fetchCurrentPrice = () => {
        const $price = Insider.dom(selectors.currentPrice).getNode(0);

        if ($price) {
            const priceText = $price.textContent.trim();
            const numericValue = priceText.replace(/[^\d.,]/g, '');
            const normalizedValue = numericValue.replace(',', '');

            currentPrice = parseFloat(normalizedValue) ?? 0;
        }
    };

    self.determineCurrentStep = () => {
        currentStep = 0;

        config.tierInformations.some((step, index) => {
            const { minimumPrice, maximumPrice } = step;
            const maxPrice = maximumPrice === 'no limit' ? Infinity : maximumPrice;

            if (currentPrice < minimumPrice) {
                return true;
            }

            if (currentPrice >= minimumPrice && currentPrice <= maxPrice) {
                currentStep = index + 1;

                return true;
            }

            return false;
        });

        return currentStep;
    };

    self.buildCSS = () => {
        const { progressContainer, progressStep, progressCircle, progressCheck, progressConnector, active, completed,
            stepText, stepTextContainer, visible, wrapper, relative, flex, prizeWrapper } = selectors;
        const { progressBarColor } = config;

        const customStyle = `
        ${ wrapper } {
            position: absolute;
            right: 0;
            width: 370px;
            background: #fff;
            top: -50px;
            border: 2px solid;
            height: 120px !important;
            display: flex;
            flex-direction: column;
        }
        ${ prizeWrapper } {
            display: flex;
            align-items: center;
            position: relative;
            top: -30px;
            gap: 20px;
            justify-content: center;
        }
        ${ prizeWrapper } img {
            width: 50px;
        }
        ${ progressContainer } {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            margin: 15px 0;
            position: relative;
        }
        ${ relative } {
            position: relative !important;
        }
        ${ flex } {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
        }
        ${ progressStep } {
            position: relative;
            flex-grow: 1;
            text-align: center;
        }
        ${ progressCircle } {
            width: 25px;
            height: 25px;
            border-radius: 50%;
            background-color: #ddd;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto;
            z-index: 1;
            position: relative;
        }
        ${ progressCheck } {
            font-size: 0;
        }
        ${ visible } {
            display: block !important;
        }
        ${ progressConnector } {
            position: absolute;
            top: 39%;
            width: 100%;
            height: 9px;
            background-color: #ddd;
            z-index: 0;
        }
        ${ progressStep }:not(:last-child) ${ progressConnector } {
            left: 50%;
        }
        ${ active } ${ progressCircle } {
            border-color: ${ progressBarColor };
            color: #fff;
            background-color: ${ progressBarColor };
        }
        ${ active } ${ progressConnector } {
            background-color: ${ progressBarColor };
        }
        ${ completed } ${ progressCircle } {
            background-color: ${ progressBarColor };
            border-color: ${ progressBarColor };
            color: #fff;
        }
        ${ completed } ${ progressCheck }::before {
            content: '\\2713';
        }
        ${ completed } ${ progressConnector } {
            background-color: ${ progressBarColor };
        }
        ${ stepText } {
            color: #333;
            display: none;
        }
        ${ stepText } p {
            margin: 0;
            padding: 0;
        }
        ${ stepTextContainer } {
            color: #333;
            display: flex;
            justify-content: center;
            padding-bottom: 5px;
            font-size: 13px;
            text-align: center;
            flex:1;
            align-items: center;
        }
        @media screen and (max-width: 450px) {
            ${ wrapper } {
                position: relative;
                top: 0;
            }
            ${ prizeWrapper } {
                top: -10px;
            }
        }
        @media screen and (orientation: landscape) {
            ${ prizeWrapper } {
                top: -30px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { progressContainer, progressStep, progressCircle, progressCheck, progressConnector, stepText,
            stepTextContainer, wrapper, goal, relative, flex } = classes;

        const $appendLocation = Insider.dom(selectors.appendLocation);
        let progressStepsHtml = '';
        let currentStepInformationHtml = '';
        let nextTierText = '';

        config.tierInformations.forEach((step, index) => {
            progressStepsHtml += `
            <div class="${ progressStep }" data-step="${ index + 1 }">
                <div class="${ progressCircle }">
                    <span class="${ progressCheck }"></span>
                </div>
                ${ index < config.tierInformations.length - 1 ? `<div class="${ progressConnector }"></div>` : '' }
            </div>`;
        });

        if (currentStep === 0) {
            const step = {
                ...config.tierInformations[0],
                couponPrice: 0,
            };
            const nextStep = config.tierInformations[0];

            nextTierText = self.getNextTierText(step, nextStep);

            currentStepInformationHtml = `
                <div class="${ stepText }" data-step="${ currentStep }">
                    <p>${ step.prizeText.replace('{{couponPrice}}', self.formatPrice(0)) }</p>
                    <p>${ nextTierText }</p>
                </div>
            `;
        } else {
            currentStepInformationHtml = config.tierInformations.map((step, index) =>
                self.generateStepHtml(step, index, currentPrice)
            ).join('');
        }

        const progressHtml = `
        <div class="${ wrapper } ${ goal }">
            <div class="${ progressContainer }">
                ${ progressStepsHtml }
            </div>
            <div class="${ stepTextContainer }">
                ${ currentStepInformationHtml }
            </div>
        </div>`;

        if (Insider.browser.isDesktop()) {
            $appendLocation.addClass(relative).prepend(progressHtml);
        } else {
            $appendLocation.addClass(flex).append(progressHtml);
        }
    };

    self.getNextTierText = (step, nextStep) => {
        const leftToNextTier = nextStep.minimumPrice - currentPrice;

        return step.nexTierText
            .replace('{{leftToNexTier}}', self.formatPrice(Math.max(leftToNextTier, 0)))
            .replace('{{nexTierPrice}}', self.formatPrice(nextStep.couponPrice));
    };

    self.generateStepHtml = (step, index) => {
        const nextStep = config.tierInformations[index + 1] ?? {};
        const nextTierText = self.getNextTierText(step, nextStep);

        return `
            <div class="${ classes.stepText }" data-step="${ index + 1 }">
                <p>${ step.prizeText.replace('{{couponPrice}}', self.formatPrice(step.couponPrice)) }</p>
                <p>${ nextTierText }</p>
            </div>
        `;
    };

    self.formatPrice = (price) => `${ price } ${ Insider.systemRules.call('getCurrency') }`;

    self.updateProgress = () => {
        const { active, visible } = classes;
        const { progressStep, progressConnector, stepTextContainer, active: activeSelector } = selectors;
        const { tierInformations, progressBarColor } = config;
        const $stepElements = Insider.dom(progressStep);
        const $connectorElements = Insider.dom(progressConnector).nodes;

        self.resetSteps($stepElements, $connectorElements);

        for (let i = 0; i < tierInformations.length; i++) {
            if (i < currentStep - 1) {
                Insider.dom($stepElements.getNode(i)).addClass(active);

                if (i < $connectorElements.length) {
                    Insider.dom($connectorElements[i]).css('backgroundColor', progressBarColor);
                }
            } else if (i === currentStep - 1) {
                Insider.dom($stepElements.getNode(i)).addClass(active);
            }
        }

        Insider.dom(stepTextContainer).find(`div[data-step="${ currentStep }"]`).addClass(visible);

        if (currentStep === 0) {
            Insider.dom(activeSelector).removeClass(active);
        }

        self.setPrize(tierInformations[currentStep - 1]?.couponPrice ?? 0);
    };

    self.resetSteps = (stepElements, connectorElements) => {
        stepElements.accessNodes((step, index) => {
            Insider.dom(step).removeClass(classes.active);

            if (index < connectorElements.length) {
                Insider.dom(connectorElements[index]).css('backgroundColor', '#ccc');
            }
        });
    };

    self.setPrize = (price) => {
        self.resetPrizeStorage();

        if (price) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: self.formatPrice(price),
                expires: Insider.dateHelper.addDay(14)
            });
        }
    };

    self.resetPrizeStorage = () => {
        Insider.storage.localStorage.remove(storageName);
    };

    self.setEvents = () => {
        const { partnerForm } = selectors;

        Insider.eventManager.once(`click.partner:form:${ variationId }`, partnerForm, () => {
            if (!isControlGroup) {
                /* OPT-171761 START */
                if (self.isProgressBarEligible()) {
                    self.reset();
                    self.fetchCurrentPrice();
                    self.determineCurrentStep();
                    self.buildCSS();
                    self.buildHTML();
                    self.updateProgress();
                }
                /* OPT-171761 END */
            }
        });
    };

    self.showPrize = () => {
        const { goal, prizeWrapper } = classes;

        const prizePrice = Insider.storage.localStorage.get(storageName);
        const prizeHtml = `
        <div class="${ prizeWrapper } ${ goal }">
            <img src="${ tickImage }" />
            <div>${ config.confirmationPrizeText.replace('{{prize}}', prizePrice) }</div>
        </div>`;

        Insider.dom(selectors.prizeAppendLocation).prepend(prizeHtml);
    };

    self.showCampaign = () => {
        Insider.campaign.custom.show(variationId);
    };

    self.init();
};

true;
/* OPT-168249 END */