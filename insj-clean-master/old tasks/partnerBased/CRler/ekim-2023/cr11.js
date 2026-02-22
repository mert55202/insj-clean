/* OPT-139538 START */
((self) => {
    'use strict';

    const builderId = 3483;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const atcButtonTextStorageName = `ins-custom-button-text-${ variationId }`;
    const customReturningUserStorage = `ins-custom-returning-user-${ variationId }`;
    const returningUserStorage = 'ins-userDateV';
    let effectInterval;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        vector: `ins-custom-vector-${ variationId }`,
        leftVector: `ins-custom-left-vector-${ variationId }`,
        rightVector: `ins-custom-right-vector-${ variationId }`,
        customAddToCartWrapper: `ins-custom-add-to-cart-wrapper-${ variationId }`,
        customAddToCartButton: `ins-custom-add-to-cart-button-${ variationId }`,
        atcButtonText: `ins-custom-atc-text-${ variationId }`,
        partnerHoverClass: 'sm-button--blue',
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerAddToCartWrapper: '[data-selenium="addBasket"]',
        partnerAddToCartButton: '[data-selenium="addBasket"] button[data-selenium="smButton"]',
        partnerSizeButtons: '.sm-product-size'
    });

    self.setAnimation = () => {
        if (self.returningUserExists() && variationId && self.setButtonTextAsStorageIfExists() && !isControlGroup) {
            setTimeout(() => {
                clearInterval(effectInterval);

                self.listenChangeSizeClick();
                self.listenHoverAction();

                effectInterval = setInterval(() => {
                    self.init();
                }, 30000);

                self.init();
            }, 2000);

            return true;
        }

        return isControlGroup;
    };

    self.returningUserExists = () => {
        const returnTime = (Insider.storage.localStorage.get(returningUserStorage) || []).slice(-1)[0];

        if (Insider.storage.localStorage.get(customReturningUserStorage) === null) {
            self.setCustomReturningUserStorage();

            return true;
        }

        const timesArray = Insider.storage.localStorage.get(customReturningUserStorage) || 1;

        return !(returnTime > timesArray);
    };

    self.setCustomReturningUserStorage = () => {
        const returnTime = (Insider.storage.localStorage.get(returningUserStorage) || []).slice(-1)[0];

        if (returnTime) {
            Insider.storage.localStorage.set({
                name: customReturningUserStorage,
                value: returnTime,
                expires: 360
            });
        }
    };

    self.setButtonTextAsStorageIfExists = () => {
        if (self.validateAddToCartText()) {
            Insider.storage.localStorage.set({
                name: atcButtonTextStorageName,
                value: 'В корзину',
                expires: 360
            });

            return true;
        }

        return false;
    };

    self.validateAddToCartText = () => self.getPartnerAddToCartButtonElement().text().trim() === 'В корзину';

    self.getPartnerAddToCartButtonElement = () => Insider.dom(selectors.partnerAddToCartButton);

    self.listenChangeSizeClick = () => {
        Insider.eventManager.once(`click.change:product:size:${ variationId }`, selectors.partnerSizeButtons, () => {
            self.init();
        });
    };

    self.listenHoverAction = () => {
        const { partnerAddToCartWrapper } = selectors;

        if (self.getPartnerAddToCartWrapperElement().exists()) {
            const $partnerAddToCartWrapper = document.querySelector(partnerAddToCartWrapper);
            let buttonHovered = false;

            const handleMouseEnter = () => {
                if (!buttonHovered) {
                    self.init();
                    buttonHovered = true;
                }
            };

            const handleMouseLeave = () => {
                buttonHovered = false;
            };

            $partnerAddToCartWrapper.addEventListener('mouseenter', handleMouseEnter);
            $partnerAddToCartWrapper.addEventListener('mouseleave', handleMouseLeave);
        }
    };

    self.init = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();
        self.startAnimation();
    };

    self.reset = () => {
        const { style, leftVector, rightVector, atcButtonText } = selectors;
        const { customAddToCartButton, partnerHoverClass, customAddToCartWrapper } = classes;

        Insider.dom(`${ style }, ${ leftVector }, ${ rightVector }, ${ atcButtonText }`).remove();

        self.getPartnerAddToCartButtonElement().text(Insider.storage.localStorage.get(atcButtonTextStorageName) || '')
            .addClass(partnerHoverClass).removeClass(customAddToCartButton);
        self.getPartnerAddToCartWrapperElement().removeClass(customAddToCartWrapper);
    };

    self.getPartnerAddToCartWrapperElement = () => Insider.dom(selectors.partnerAddToCartWrapper);

    self.buildCSS = () => {
        const { leftVector, rightVector, atcButtonText, customAddToCartWrapper, partnerAddToCartButton, vector } =
            selectors;

        const { style, partnerHoverClass, customAddToCartWrapper: customAddToCartWrapperClass, customAddToCartButton,
            goal } = classes;

        const customStyle = `
        ${ customAddToCartWrapper } {
            overflow: hidden;
            position: relative;
        }
        ${ partnerAddToCartButton } {
            background-color: #1551e5;
            color: #fff;
        }
        ${ vector } {
            width: 535.75px;
            height: 258px;
            flex-shrink: 0;
            position: absolute;
            mix-blend-mode: luminosity;
            transform: rotate(180deg) !important;
        }
        ${ leftVector } {
            left: 99.9%
        }
        ${ rightVector } {
            right: 99.9%;
        }
        ${ atcButtonText } {
            z-index: 2;
        }`;

        self.getPartnerAddToCartButtonElement().removeClass(partnerHoverClass).addClass(customAddToCartButton);
        self.getPartnerAddToCartWrapperElement().addClass( `${ customAddToCartWrapperClass } ${ goal }`);

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { vector, leftVector, rightVector } = classes;

        const vectorsHtml = `
        <div class="${ vector } ${ leftVector }" style="left: 99.9% !important;">
            <svg xmlns="http://www.w3.org/2000/svg" width="536" height="258" viewBox="0 0 536 258" fill="none">
                <g style="mix-blend-mode:luminosity">
                    <path d="M0.25 258L444.363 258L536 129L444.363 7.76512e-05L0.250045 0L85.6798 129L0.25 258Z" fill="url(#paint0_linear_29_7631)" />
                </g>
                <defs>
                    <linearGradient id="paint0_linear_29_7631" x1="527" y1="129" x2="-22" y2="129" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#02257C" />
                        <stop offset="1" stop-color="#053ECA" stop-opacity="0" />
                        <stop offset="1" stop-color="#02257C" stop-opacity="0" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
        <div class="${ vector } ${ rightVector }" style="right: 99.9% !important;">
            <svg xmlns="http://www.w3.org/2000/svg" width="536" height="258" viewBox="0 0 536 258" fill="none">
                <g style="mix-blend-mode:luminosity">
                    <path d="M536 -8.74228e-06L91.8867 -4.75679e-05L0.249989 129L91.8866 258L536 258L450.57 129L536 -8.74228e-06Z" fill="url(#paint0_linear_29_7630)" />
                </g>
                <defs>
                    <linearGradient id="paint0_linear_29_7630" x1="9.25" y1="129" x2="558.25" y2="129" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#02257C" />
                        <stop offset="1" stop-color="#053ECA" stop-opacity="0" />
                        <stop offset="1" stop-color="#02257C" stop-opacity="0" />
                    </linearGradient>
                </defs>
            </svg>
        </div>`;

        self.getPartnerAddToCartWrapperElement().append(vectorsHtml);

        self.removeAtcButtonTextAndAddChild();
    };

    self.removeAtcButtonTextAndAddChild = () => {
        const buttonTextHtml = `
        <div class='${ classes.atcButtonText }'>
            ${ self.getPartnerAddToCartButtonElement().text().trim() }
        </div>`;

        self.getPartnerAddToCartButtonElement().text('').append(buttonTextHtml);
    };

    self.startAnimation = () => {
        const { rightVector, leftVector } = selectors;
        const $rightVector = Insider.dom(leftVector);
        const $leftVector = Insider.dom(rightVector);

        if (self.validateAddToCartText() && $rightVector.exists() && $leftVector.exists()) {
            const $rightVectorStyle = $rightVector.getNode(0).style;
            const $leftVectorStyle = $leftVector.getNode(0).style;

            const animate = () => {
                $rightVectorStyle.left = '99.9%';
                $leftVectorStyle.right = '99.9%';

                $rightVectorStyle.transition = 'left 2s';
                $leftVectorStyle.transition = 'right 2s';

                $rightVectorStyle.left = '-200%';
                $leftVectorStyle.right = '-200%';

                requestAnimationFrame(animate);
            };

            requestAnimationFrame(animate);
        }
    };

    return self.setAnimation();
})({});
/* OPT-139538 END */