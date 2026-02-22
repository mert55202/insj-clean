/* OPT-128601 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 311 : 310;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var clickEventAction = isMobile ? 'touchend' : 'click';
    var goalId = 46;

    var config = {
        optionsPopUpDescription: 'Profitez de %50 de réduction sur les options',
        optionsPopUpFirstHeader: 'Assistance 7/7',
        optionsPopUpSecondHeader: 'Conducteur additionnel',
        optionsPopUpCouponFirstDescription: 'Appliquer le code',
        optionsPopUpCouponSecondDescription: 'et choisir mes options',
        optionsPopUpCouponButtonText: 'Continuer sans Options',
        headerFirstPart: 'Êtes-vous prêt à payer jusqu\'à',
        headerSecondPart: 'en cas de dommages ?',
        leftButton: 'Continuer sans PACK SÉRÉNITÉ',
        rightButton: 'Continuer avec le PACK SÉRÉNITÉ',
        button: 'Continuer',
        pageType: '/reservation',
        couponText: 'ETE50',
    };

    var classes = {
        overlay: 'ins-popup-overlay-' + variationId,
        wrapper: 'ins-popup-wrapper-' + variationId,
        close: 'ins-popup-close-' + variationId,
        description: 'ins-popup-description-' + variationId,
        descriptionForOptionPopUp: 'ins-option-popup-description-' + variationId,
        optionsPopUpFirstHeader: 'ins-option-popup-first-header-' + variationId,
        optionsPopUpSecondHeader: 'ins-option-popup-second-header-' + variationId,
        optionsPopUpCouponButtonText: 'ins-option-popup-button-text-' + variationId,
        optionsPopUpCouponFirstDescription: 'ins-option-popup-first-description-' + variationId,
        optionsPopUpCouponSecondDescription: 'ins-option-popup-second-description-' + variationId,
        coupon: 'ins-option-popup-coupon-' + variationId,
        couponText: 'ins-option-popup-coupon-text-' + variationId,
        optionsPopUpCouponButton: 'ins-option-popup-button-' + variationId,
        button: 'ins-popup-button-' + variationId,
        rightButton: 'ins-right-button-' + variationId,
        leftButton: 'ins-left-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
        buttonGoal: 'sp-custom-' + variationId + '-1',
        continue: 'ins-continue-button-' + variationId,
        hidePartnerButton: 'ins-hide-button-' + variationId
    };

    var selector = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {
        recommendedPackage: '.select-list .recommended',
        basicPackage: '.select-list .pack-basic',
        reminderAction: 'div.reminder-actions button',
        selected: '.selected',
        options: '.options.ng-star-inserted .option.ng-star-inserted',
        input: 'input.ng-untouched.ng-pristine.ng-invalid',
        appliquerButton: '.coupon-form.ng-star-inserted button.ng-star-inserted',
    });

    self.init = function () {
        if (variationId && Insider.fns.hasParameter(config.pageType)) {
            Insider.fns.onElementLoaded(selector.recommendedPackage, function () {
                if (Number(Insider.dom(selector.basicPackage + ' span').text().replace(/\D/g, '')) !== 0) {
                    if (!isControlGroup) {
                        self.resetClonedContinueButton();
                        self.addClonedContinueButton();
                        self.selectBasicPackage();
                        self.setEvents();
                    }

                    Insider.campaign.custom.show(variationId);
                }
            }).listen();
        }
    };

    self.resetClonedContinueButton = function () {
        Insider.dom(selector.continue).remove();

        Insider.dom(selector.reminderAction + ':first').removeClass(classes.hidePartnerButton).show();
    };

    self.addClonedContinueButton = function () {
        var buttonHTML = '<button class="' + classes.continue + '" type="submit">' + config.button + '</button>';

        Insider.dom(selector.reminderAction).after(buttonHTML);

        Insider.dom(selector.reminderAction + ':first').addClass(classes.hidePartnerButton).hide();
    };

    self.checkSelectedOptions = function () {
        var isThereSelectedElement = false;

        Insider.dom(selector.options).accessNodes(function (element) {
            var $currentElement = Insider.dom(element);
            var $selectedElement = $currentElement.find(Insider.dom(selector.selected));

            if ($selectedElement.exists()) {
                isThereSelectedElement = true;
            }
        });

        return isThereSelectedElement;
    };

    self.resetPopup = function () {
        Insider.dom(selector.overlay + ', ' + selector.wrapper + ', ' + selector.style).remove();
    };

    self.selectBasicPackage = function () {
        Insider.eventManager.once('click.show:popup' + variationId, selector.basicPackage, function () {
            if (Insider.dom(selector.basicPackage + selector.selected).exists()) {
                self.buildCSS();
                self.buildHtml();
            }
        });
    };

    self.buildCSS = function () {
        var customStyle =
        selector.overlay + ' {' +
            'position: fixed;' +
            'width: 100vw;' +
            'height: 100vh;' +
            'background-color: rgba(0, 0, 0, .5);' +
            'top: 0;' +
            'left: 0;' +
            'z-index: 10000;' +
        '}' +
        selector.wrapper + ' {' +
            'position: fixed;' +
            'top: 50vh;' +
            'left: 50vw;' +
            'transform: translate(-50%, -50%);' +
            'width: ' + (isMobile ? '95vw' : '510px') + ';' +
            'height: 200px;' +
            'max-width: 510px;' +
            'background-color: white;' +
            'border-radius: 4px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: space-evenly;' +
            'flex-direction: column;' +
            'z-index: 10001;' +
        '}' +
        selector.close + ' {' +
            'position: absolute;' +
            'top: -7.5px;' +
            'right: 9px;' +
            'font-size: 36px;' +
            'color: #0069B4;' +
            'text-align: center;' +
            'cursor: pointer;' +
        '}' +
        selector.close + ':hover {' +
            'color: #062E5E;' +
        '}' +
        selector.close + '::after {' +
            'content: "\\d7";' +
        '}' +
        selector.description + ' {' +
            'text-align: center;' +
            'color: #062E5E;' +
            'font-size: ' + (isMobile ? 18 : 20) + 'px;' +
            'width: 80%;' +
            'cursor: default;' +
        '}' +
        selector.button + ' {' +
            'width: 100%;' +
            'display: flex;' +
            'justify-content: space-evenly;' +
            'align-items: center;' +
            'text-align: center;' +
            'cursor: pointer;' +
            'border-radius: 4px;' +
            'color: white;' +
        '}' +
        selector.leftButton + ' {' +
            'width: ' + (isMobile ? 45 : 42) + '%;' +
            'font-size: ' + (isMobile ? 15 : 16) + 'px;' +
            'height: 60px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
            'border-radius: 4px;' +
            'background-color: #FFFFFF;' +
            'color: #0069B4;' +
            'border: solid #0069B4 2px;' +
        '}' +
        selector.rightButton + ' {' +
            'background-color: #0069B4;' +
            'color: #FFFFFF;' +
            'border: solid #0069B4 2px;' +
            'width: ' + (isMobile ? 45 : 42) + '%;' +
            'font-size: ' + (isMobile ? 15 : 16) + 'px;' +
            'height: 60px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
            'border-radius: 4px;' +
        '}' +
        selector.leftButton + ':hover {' +
            'background-color: #FFFFFF;' +
            'color: #062E5E;' +
            'border: solid #062E5E 2px;' +
        '}' +
        selector.rightButton + ':hover {' +
            'background-color: #062E5E;' +
            'border: solid #062E5E 2px;' +
        '}' +
        '@media only screen and (max-width: 390px) {' +
            selector.rightButton + ' {' +
                'font-size: 13px;' +
            '}' +
            selector.leftButton + ' {' +
                'font-size: 13px;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = function () {
        var basicPackagePrice = Insider.dom(selector.basicPackage + ' span').text().replace(/\D/g, '');
        var popupHTML =
        '<div class="' + classes.overlay + '"></div>' +
        '<div class="' + classes.wrapper + ' ' + classes.buttonGoal + '">' +
            '<div class="' + classes.close + '"></div>' +
            '<div class="' + classes.description + '">' +
                config.headerFirstPart + '<b> ' + basicPackagePrice + ' € </b>' + config.headerSecondPart +
            '</div>' +
            '<div class="' + classes.button + '">' +
                '<div class="' + classes.leftButton + '">' + config.leftButton + '</div>' +
                '<div class="' + classes.rightButton + '">' + config.rightButton + '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(popupHTML);
    };

    self.setEvents = function () {
        Insider.eventManager.once(clickEventAction + '.close:campaign:' + variationId,
            selector.close + ', ' + selector.overlay + ', ' + selector.coupon + ', ' +
            selector.optionsPopUpCouponFirstDescription + ', ' + selector.optionsPopUpCouponSecondDescription +
            ', ' + selector.couponText, function (event) {
                self.resetPopup();

                setTimeout(function () {
                    if (event.target.className === classes.coupon ||
                        event.target.className === classes.optionsPopUpCouponFirstDescription ||
                        event.target.className === classes.optionsPopUpCouponSecondDescription ||
                        event.target.className === classes.couponText) {
                        Insider.dom(selector.coupon).click();
                        Insider.dom(selector.input).val(config.couponText);
                        Insider.dom(selector.appliquerButton).attr('disabled', '').click();
                    }
                }, 250);

                if (typeof Insider.__external.sendCustomGoal === 'function') {
                    Insider.__external.sendCustomGoal(builderId, goalId, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }
            });

        Insider.eventManager.once(clickEventAction + '.popup:buttons:' + variationId,
            selector.leftButton + ', ' + selector.rightButton + ', ' + selector.optionsPopUpCouponButtonText,
            function (event) {
                self.resetPopup();

                event.target.className === classes.rightButton && Insider.dom(selector.recommendedPackage).click();

                if ((event.target.className === classes.rightButton || event.target.className === classes.leftButton) &&
                    !self.checkSelectedOptions()) {
                    self.buildCssForOptionsPopUp();
                    self.buildHtmlForOptionsPopUp();
                } else {
                    setTimeout(function () {
                        Insider.dom(selector.reminderAction + ':first').click();
                    }, 250);
                }
            });

        Insider.eventManager.once(clickEventAction + '.continue:button:' + variationId, selector.continue, function () {
            self.resetPopup();

            if ((Insider.dom(selector.basicPackage + selector.selected).exists() ||
                Insider.dom(selector.recommendedPackage + selector.selected).exists()) &&
                !self.checkSelectedOptions()) {
                self.buildCssForOptionsPopUp();
                self.buildHtmlForOptionsPopUp();
            } else {
                Insider.dom(selector.reminderAction + ':first').click();
            }
        });
    };

    self.buildCssForOptionsPopUp = function () {
        var customStyle =
        selector.overlay + ' {' +
            'position: fixed;' +
            'width: 100vw;' +
            'height: 100vh;' +
            'background-color: rgba(0, 0, 0, .5);' +
            'top: 0;' +
            'left: 0;' +
            'z-index: 10000;' +
        '}' +
        selector.wrapper + ' {' +
            'position: fixed;' +
            'top: 50vh;' +
            'left: 50vw;' +
            'transform: translate(-50%, -50%);' +
            'width: ' + (isMobile ? '95vW' : '460px') + ';' +
            'height: 280px;' +
            'max-width: 500px;' +
            'background-color: white;' +
            'border-radius: 4px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: space-evenly;' +
            'flex-direction: column;' +
            'z-index: 10001;' +
        '}' +
        selector.close + ' {' +
            'position: absolute;' +
            'top: -7.5px;' +
            'right: 9px;' +
            'font-size: 36px;' +
            'color: #0069B4;' +
            'text-align: center;' +
            'cursor: pointer;' +
        '}' +
        selector.close + ':hover {' +
            'color: #062E5E;' +
        '}' +
        selector.close + '::after {' +
            'content: "\\d7";' +
        '}' +
        selector.descriptionForOptionPopUp + ' {' +
            'text-align: center;' +
            'color: #062E5E;' +
            'font-size: ' + (isMobile ? 15 : 17) + 'px;' +
            'width: 80%;' +
            'cursor: default;' +
            'margin-top: -6px;' +
        '}' +
        selector.optionsPopUpFirstHeader + ' {' +
            'text-align: center;' +
            'color: #062E5E;' +
            'font-size: ' + (isMobile ? 15 : 17) + 'px;' +
            'width: 80%;' +
            'cursor: default;' +
            'margin: -10px;' +
        '}' +
        selector.optionsPopUpSecondHeader + ' {' +
            'text-align: center;' +
            'color: #062E5E;' +
            'font-size: ' + (isMobile ? 15 : 17) + 'px;' +
            'width: 80%;' +
            'cursor: default;' +
        '}' +
        selector.coupon + ' {' +
            'width: max-content;' +
            'font-size: 17px;' +
            'display: flex;' +
            'flex-direction: column;' +
            'border: solid #0069B4;' +
            'align-items: center;' +
            'border-radius: 5px;' +
            'color: #0069B4;' +
            'padding-left: 20px;' +
            'padding-right: 20px;' +
            'z-index: 999;' +
        '}' +
        selector.coupon + ':hover{' +
            'cursor: pointer;' +
        '}' +
        selector.optionsPopUpCouponFirstDescription + ' {' +
            'z-index: 1;' +
        '}' +
        selector.optionsPopUpCouponSecondDescription + ' {' +
            'z-index: 1;' +
        '}' +
        selector.couponText + ' {' +
            'z-index: 1;' +
            'font-weight: bold;' +
        '}' +
        selector.optionsPopUpCouponButton + ' {' +
            'color: #FFFFFF;' +
            'width: max-content;' +
        '}' +
        selector.optionsPopUpCouponButtonText + ' {' +
            'background-color: #0069B4;' +
            'padding: 10px;' +
            'width: max-content;' +
            'height: max-content;' +
            'font-size: 17px;' +
            'padding: 6px;' +
            'padding-left: 20px;' +
            'padding-right: 20px;' +
            'border-radius: 3px;' +
            'margin-top: 10px;' +
            'margin-bottom: 10px' +
        '}' +
        selector.optionsPopUpCouponButtonText + ':hover{' +
            'background-color: #062E5E;' +
            'cursor: pointer;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtmlForOptionsPopUp = function () {
        var popupHTML =
        '<div class="' + classes.overlay + '"></div>' +
        '<div class="' + classes.wrapper + ' ' + classes.buttonGoal + '">' +
            '<div class="' + classes.close + '"></div>' +
            '<div class="' + classes.descriptionForOptionPopUp + '">' + config.optionsPopUpDescription + '</div>' +
            '<div class="' + classes.optionsPopUpFirstHeader + '">' + config.optionsPopUpFirstHeader + '</div>' +
            '<div class="' + classes.optionsPopUpSecondHeader + '">' + config.optionsPopUpSecondHeader + '</div>' +
            '<button class="' + classes.coupon + '">' +
                '<div class="' + classes.optionsPopUpCouponFirstDescription + '">' + config.optionsPopUpCouponFirstDescription + '</div>' +
                '<div class="' + classes.couponText + '">' + config.couponText + '</div>' +
                '<div class="' + classes.optionsPopUpCouponSecondDescription + '">' + config.optionsPopUpCouponSecondDescription + '</div>' +
            '</button>' +
            '<div class="' + classes.optionsPopUpCouponButton + '">' +
                '<div class="' + classes.optionsPopUpCouponButtonText + '">' + config.optionsPopUpCouponButtonText + '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(popupHTML);
    };

    self.init();
})({});

false;
/* OPT-128601 END */