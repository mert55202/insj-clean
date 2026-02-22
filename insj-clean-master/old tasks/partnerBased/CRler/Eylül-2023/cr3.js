/* OPT-132493 START */
((self) => {
    'use strict';

    /* OPT-135431 START */
    const builderId = 3708;
    const autoCloseSecond = 20;
    const autoCloseStorageName = 'ins-auto-close-action-135431';
    /* OPT-135431 END */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const delaySecondNumber = 2;
    const storageName = 'ins-filled-spinning-wheel-numbers-132493';
    const storageData = Insider.storage.localStorage.get(storageName) || [];
    const userSegmentStorageName = 'ins-user-segments';
    const userSegmentData = Insider.storage.localStorage.get(userSegmentStorageName) || [];
    let phoneValue;

    const htmlConfig = {
        lastButtonText: 'TAMAMLA',
        repeatedErrorText: 'Gün içerisinde aynı numara daha önce kullanılmış. Lütfen daha sonra tekrar deneyin.',
        firstNumberErrorText: 'Telefon Numarası 5 ile başlamalıdır.',
    };

    const variationFallbackCouponCodes = {
        /* OPT-135431 START */
        7911: 'KARACA1',
        7912: 'KARACA2',
        7913: 'KARACA3',
        7914: 'KARACA4',
        /* OPT-135431 END */
    };

    const classes = {
        wrapper: `ins-preview-wrapper-${ variationId }`,
        warning: `ins-warning-text-${ variationId }`,
        disabledButton: `ins-disabled-button-${ variationId }`,
        customButton: `ins-custom-button-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        countryCode: `.${ classes.wrapper } select#ins-phone-country-code`,
        input: `.${ classes.wrapper } .ins-dynamic-input.ins-element-content`,
        spinButton: `.${ classes.wrapper } .ins-spin-button`,
        question: `.${ classes.wrapper } .ins-adaptive-question`,
        secondPage: `.${ classes.wrapper } #ins-slide-page-1 .ins-slider-padding-auto`,
        couponArea: `.${ classes.wrapper } #coupon-1543162103539 > div`,
        overlay: `#ins-frameless-overlay[data-camp-id="${ variationId }"]`,
        /* OPT-135431 START */
        checked: `.${ classes.wrapper } [data-input-type="gdpr-opt-in"]:checked`,
        clipboardText: `.${ classes.wrapper } [data-clipboard-text]`,
        /* OPT-135431 END */
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            Insider.fns.onElementLoaded(selectors.wrapper, () => {
                self.setCountryCodeDisable();
                self.addCustomStyle();
                self.addButtonHtml();
                self.setMaximumLength();
                self.setEvents();

                Insider.storage.localStorage.remove(autoCloseStorageName); /* OPT-135431 */
            }).listen();
        }
    };

    self.setCountryCodeDisable = () => {
        Insider.fns.onElementLoaded(selectors.countryCode, (element) => {
            Insider.dom(element).nodes[0].setAttribute('disabled', '');
        }).listen();
    };

    self.addCustomStyle = () => {
        const { wrapper, customButton, warning, disabledButton, overlay } = selectors;

        const customStyle =
        `${ wrapper } ${ customButton } {
            height: 35px;
            width: 280px;
            margin: 0 auto;
            font-family: Insider-Poppins, sans-serif !important;
            font-size: 18px !important;
            border: 3px solid #a9a9a9 !important;
            background-color: rgb(217, 61, 4) !important;
            border-radius: 10px !important;
            display: flex !important;
            align-items: center;
            justify-content: space-around;
            flex-direction: row;
            margin-top: -10px;
            cursor: pointer;
        }
        ${ wrapper } ${ warning } {
            width: auto;
            color: red;
            font-size: 10px;
            font-weight: bold;
            margin-top: 5px;
            padding: 0 5px;
        }
        ${ disabledButton } {
            pointer-events: none;
        }
        ${ overlay } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addButtonHtml = () => {
        const { customButton, secondPage } = selectors;

        if (!Insider.dom(customButton).exists()) {
            const buttonHtml =
            `<div class="${ classes.customButton }">
                <div> ${ htmlConfig.lastButtonText }</div>
            </div>`;

            Insider.dom(secondPage).append(buttonHtml);
        }
    };

    self.setMaximumLength = () => {
        Insider.dom(selectors.input).attr('maxLength', '10');
    };

    self.setEvents = () => {
        const { customButton, spinButton, input, checked } = selectors;
        const { repeatedErrorText, firstNumberErrorText } = htmlConfig;

        Insider.eventManager.once(`pointerup.button:last:${ variationId }`, customButton, (event) => {
            if (event.isPrimary) {
                setTimeout(() => {
                    self.reset();
                    self.removeCurrentVariationData();

                    Insider.eventManager.dispatch('init-manager:re-initialize');
                }, delaySecondNumber * 1000);
            }
        });

        Insider.eventManager.once(`pointerup.submit:button:${ variationId }`, spinButton, (event) => {
            if (event.isPrimary) {
                if (phoneValue && !storageData.includes(phoneValue) &&
                    Insider.fns.isValidPhoneNumber(`+90${ phoneValue }`) &&
                    Insider.dom(checked).exists()) { /* OPT-135431 */
                    storageData.push(phoneValue);

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: storageData,
                    });

                    setTimeout(() => {
                        self.addFallbackCouponCode();
                        self.closeCampaign(); /* OPT-135431 */
                    }, 2000);
                }
            }
        });

        Insider.eventManager.once(`input.phone:number:area:${ variationId }`, input, () => {
            phoneValue = Insider.dom(input).val();

            self.removeWarning();

            if (phoneValue.charAt(0) && phoneValue.charAt(0) !== '5') {
                self.addWarningHtml(firstNumberErrorText);
            } else if (storageData.includes(phoneValue)) {
                self.addWarningHtml(repeatedErrorText);
            }
        });
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.removeCurrentVariationData = () => {
        Insider.storage.localStorage.remove(`sp-camp-${ variationId }`);
        Insider.storage.localStorage.remove(`sp-info-c-${ variationId }`);
        Insider.storage.localStorage.remove(autoCloseStorageName); /* OPT-135431 */

        delete userSegmentData[variationId];

        Insider.storage.localStorage.set({
            name: userSegmentStorageName,
            value: storageData,
            expires: (Insider.fns.parse(localStorage.getItem(userSegmentStorageName)) || {})['_expires']
        });
    };

    self.addFallbackCouponCode = () => {
        Insider.fns.onElementLoaded(selectors.couponArea, (element) => {
            if (Insider.dom(element).text().toUpperCase().includes('@COUPON')) {
                Insider.dom(element).text(variationFallbackCouponCodes[variationId]);
            }
        }).listen();
    };

    /* OPT-135431 START */
    self.closeCampaign = () => {
        Insider.fns.onElementLoaded(selectors.clipboardText, () => {
            if (Insider.storage.localStorage.get(`sp-info-c-${ variationId }`) &&
                !Insider.storage.localStorage.get(autoCloseStorageName)) {
                Insider.storage.localStorage.set({
                    name: autoCloseStorageName,
                    value: true,
                });

                setTimeout(() => {
                    self.removeCurrentVariationData();

                    Insider.eventManager.dispatch('init-manager:re-initialize');
                }, (autoCloseSecond - 2) * 1000);
            }
        }).listen();
    };
    /* OPT-135431 END */

    self.removeWarning = () => {
        const { warning, spinButton } = selectors;

        Insider.dom(warning).remove();
        Insider.dom(spinButton).removeClass(classes.disabledButton);
    };

    self.addWarningHtml = (textValue) => {
        const { warning, question, spinButton } = selectors;

        if (!Insider.dom(warning).exists()) {
            const warningHtml = `<div class="${ classes.warning }">${ textValue }</div>`;

            Insider.dom(question).append(warningHtml);

            Insider.dom(spinButton).addClass(classes.disabledButton);
        }
    };

    self.init();
})({});

true;
/* OPT-132493 END */