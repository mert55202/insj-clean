/* OPT-130819 START */
Insider.__external.surveyControllerOPT130819 = function () {
    var self = {};

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 2434 : 2468;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        checked: 'ins-survey-selection-checked',
        linearScale: 'ins-survey-linear-radio',
        textArea: 'ins-custom-text-area',
        customError: 'ins-custom-error'
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        firstNextButton: '#link-button-7406741596772',
        shortAnswerInput: isDesktop ? '#ins-short-answer-4105146983052' : '#ins-short-answer-6749510354477',
        lowGdprWrapper: '#ins-survey-selection-custom-1',
        highGdprWrapper: '#ins-survey-selection-custom-high',
        negativeLeadCollectionButton: '#link-negative-lead-collection-button',
        positiveLeadCollectionButton: '#link-positive-lead-collection-button',
        answerRecordedCloseButton: '#link-button-0575439961986',
        closeButton: '#wrap-close-button-1502352480979'
    });

    self.init = function () {
        if (variationId) {
            !Insider.campaign.isControlGroup(variationId) && self.setEvents();

            Insider.campaign.info.show(variationId);
        }

        return false;
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.linear:scale:' + variationId, selectors.linearScale + ' > input',
            function ($element) {
                self.saveQuestionnaire($element.currentTarget.value);

                $element.currentTarget.value > 3 ? self.slideSurvey(4) : self.slideSurvey(1);
            });

        Insider.eventManager.once('click.close:button:' + variationId, selectors.answerRecordedCloseButton,
            function () {
                Insider.dom(selectors.closeButton).click();
            });

        Insider.eventManager.once('click.gdpr:text:' + variationId, selectors.lowGdprWrapper + ' > input, ' +
            selectors.highGdprWrapper + ' > input', function ($element) {
            $element.currentTarget.parentElement.className.includes(classes.checked) ?
                $element.currentTarget.parentElement.classList.remove(classes.checked) :
                $element.currentTarget.parentElement.classList.add(classes.checked);
        });

        Insider.eventManager.once('input.text:enter:' + variationId, selectors.textArea, function ($element) {
            Insider.dom(selectors.shortAnswerInput).val($element.target.value);
        });

        Insider.eventManager.once('click.lead:collect:button:' + variationId, selectors.negativeLeadCollectionButton +
            ', ' + selectors.positiveLeadCollectionButton, function ($element) {
            var isPositiveLead = $element.currentTarget.parentElement.className.includes('positive');

            self.organiseLeadData(
                {
                    nameSelector: isPositiveLead ? '#ins-high-point-lead-name' : '#ins-low-point-lead-name',
                    surnameSelector: isPositiveLead ? '#ins-high-point-lead-surname' : '#ins-low-point-lead-surname',
                    emailSelector: isPositiveLead ? '#ins-email-4788861959106-high' : '#ins-email-4788861959106',
                    phoneSelector: isPositiveLead ? '#ins-high-point-lead-phone' : '#ins-low-point-lead-phone',
                    gdprSelector: isPositiveLead ? selectors.highGdprWrapper : selectors.lowGdprWrapper,
                    leadType: isPositiveLead ? 'high' : 'low',
                    page: 5
                }
            );
        });
    };

    self.saveQuestionnaire = function (scale) {
        var formData = [
            {
                type: 'linear',
                id: '7406741596772',
                text: 'Değelendirme Puanınız',
                options: [
                    {
                        id: scale,
                        text: scale,
                        type: 'radio'
                    }
                ],
                required_question: 'false'
            }
        ];

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v1/form/save-questionnaire/' + Insider.partner.name,
            headers: {
                'partner': Insider.partner.name,
                'Content-Type': 'application/json',
            },
            parse: true,
            data: Insider.fns.stringify({
                is_frameless: true,
                form_data: formData,
                uid: Insider.getUserId(),
                campaign_id: Number(variationId),
                source: window.location.href,
                platform: Insider.browser.getPlatform(),
                coupon_action: {
                    type: 'none',
                    email: '',
                    coupon_code: ''
                },
                partner_doie: false,
                personalization_idoie: false
            }),
            success: function () {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: Number(variationId),
                    formData: formData,
                    email: '',
                });
            },
        });
    };

    self.slideSurvey = function (pageIndex) {
        var slideWidth = isDesktop ? -440 : -290;

        Insider.dom('.ins-active-slide').removeClass('ins-active-slide');
        Insider.dom('.ins-slider-page[data-insider-slide="' + pageIndex + '"]').addClass('ins-active-slide');
        Insider.dom('.ins-slider-container').css('transform', 'translate3d(' + (pageIndex * slideWidth) + 'px, 0px, 0px)');
    };

    self.organiseLeadData = function (formData) {
        var $nameElement = Insider.dom(formData.nameSelector);
        var $surNameElement = Insider.dom(formData.surnameSelector);
        var $mailElement = Insider.dom(formData.emailSelector);
        var $phoneElement = Insider.dom(formData.phoneSelector);
        var $checkBoxElement = Insider.dom(formData.gdprSelector);

        var userData = {
            name: $nameElement.val(),
            surname: $surNameElement.val(),
            mail: $mailElement.val(),
            phone: $phoneElement.val().includes('+') ? $phoneElement.val() : '+' + $phoneElement.val()
        };

        var isNameExits = userData.name !== '';
        var isSurNameExits = userData.surname !== '';
        var isUserEmailValid = self.isEmailValid(userData.mail);
        var isUserPhoneNumberValid = self.isPhoneNumberValid(userData.phone);
        var isGdprChecked = $checkBoxElement.hasClass(classes.checked);

        isNameExits ? $nameElement.removeClass(classes.customError) :
            $nameElement.addClass(classes.customError);
        isSurNameExits ? $surNameElement.removeClass(classes.customError) :
            $surNameElement.addClass(classes.customError);
        isUserEmailValid ? $mailElement.removeClass(classes.customError) :
            $mailElement.addClass(classes.customError);
        isUserPhoneNumberValid ? $phoneElement.removeClass(classes.customError) :
            $phoneElement.addClass(classes.customError);
        isGdprChecked ? $checkBoxElement.removeClass(classes.customError) :
            $checkBoxElement.addClass(classes.customError);

        isNameExits && isSurNameExits && isUserEmailValid && isUserPhoneNumberValid && isGdprChecked &&
            self.sendLead(userData, formData.page, formData.leadType);
    };

    self.isEmailValid = function (email) {
        var emailRegex = /^\w+([\\.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/;

        return emailRegex.test(email.trim() || '');
    };

    self.isPhoneNumberValid = function (phone) {
        var phoneNumber = phone.includes('+') ? phone : '+' + phone;

        return Insider.fns.isValidPhoneNumber(phoneNumber);
    };

    self.sendLead = function (userData, redirectPage, leadType) {
        var leadData = {
            is_frameless: true,
            form_data: [
                {
                    type: 'text',
                    id: '16904701684220',
                    text: '',
                    options: [
                        {
                            id: '16904701684220',
                            text: userData.name,
                            type: 'text',
                            inputType: 'na'
                        }
                    ],
                    questionId: '16904701684220'
                },
                {
                    type: 'text',
                    id: '16904701902740',
                    text: '',
                    options: [
                        {
                            id: '16904701902740',
                            text: userData.surname,
                            type: 'text',
                            inputType: 'su'
                        }
                    ],
                    questionId: '16904701902740'
                },
                {
                    type: 'text',
                    id: '15452221711090',
                    text: '',
                    options: [
                        {
                            id: '15452221711090',
                            text: userData.mail,
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: '15452221711090'
                },
                {
                    type: 'text',
                    id: '15454057406530',
                    text: '',
                    options: [
                        {
                            id: '15454057406530',
                            text: userData.phone,
                            type: 'text',
                            inputType: 'tel'
                        }
                    ],
                    questionId: '15454057406530'
                },
                {
                    type: 'text',
                    id: '15554144661680',
                    text: '',
                    options: [
                        {
                            id: '15554144661680',
                            text: 'By checking this, you agree to our Terms and Conditions & Privacy Policy.',
                            type: 'checkbox',
                            inputType: 'gdpr-opt-in'
                        }
                    ],
                    questionId: '15554144661680'
                },
                {
                    type: 'text',
                    id: '16904701399400',
                    text: '',
                    options: [
                        {
                            id: '16904701399400',
                            text: 'I would like to be contacted with the latest news, offers and information via Email.',
                            type: 'checkbox',
                            inputType: 'email-opt-in'
                        }
                    ],
                    questionId: '16904701399400'
                },
                {
                    type: 'text',
                    id: '16904701082660',
                    text: '',
                    options: [
                        {
                            id: '16904701082660',
                            text: 'I would like to be contacted with the latest news, offers and information via SMS. See our Privacy Policy.',
                            type: 'checkbox',
                            inputType: 'sms-opt-in'
                        }
                    ],
                    questionId: '16904701082660'
                },
                {
                    type: 'text',
                    id: '16904700860990',
                    text: '',
                    options: [
                        {
                            id: '16904700860990',
                            text: 'I would like to be contacted with the latest news, offers and information via WhatsApp. See our Privacy Policy.',
                            type: 'checkbox',
                            inputType: 'whatsapp-opt-in'
                        }
                    ],
                    questionId: '16904700860990'
                }
            ],
            uid: Insider.getUserId(),
            campaign_id: leadType === 'low' ? 4727 : 4733,
            source: window.location.href,
            platform: Insider.browser.getPlatform(),
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            partner_doie: false,
            personalization_idoie: false
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/' + Insider.partner.name,
            headers: {
                'Content-Type': 'application/json',
                'partner': Insider.partner.name
            },
            data: Insider.fns.stringify(leadData),
            success: function () {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadType === 'low' ? 4727 : 4733,
                    formData: leadData.form_data,
                    email: '',
                });

                self.sendOptinUpdate();

                self.slideSurvey(redirectPage);
            },
            error: function (xhr) {
                Insider.logger.log(xhr.response);
            }
        });
    };

    self.sendOptinUpdate = function () {
        Insider.request.post({
            url: 'https://unification.useinsider.com/api/attribute/v1/update',
            data: Insider.fns.stringify({
                partner: Insider.partner.name,
                source: 'web',
                lane: 2,
                users: [{
                    insider_id: Insider.getUserId(),
                    attributes: {
                        eo: true,
                        so: true,
                        wbo: true
                    }
                }]
            })
        });
    };

    return self.init();
};

true;
/* OPT-130819 END */


/* OPT-130819 START */
var isDesktop = Insider.browser.isDesktop();
var builderId = isDesktop ? 2434 : 2468;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId && !Insider.storage.localStorage.get('sp-camp-' + variationId)) {
    var interval = setInterval(function () {
        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
    }, 500);

    setTimeout(function () {
        clearInterval(interval);
    }, 2000);

    setTimeout(function () {
        isDesktop ?
            Insider.utils.onExitIntended({ id: variationId }, function () {
                callSurveyController();
            }) :
            Insider.utils.onFastScroll(function () {
                callSurveyController();
            });
    }, 3000);

    var callSurveyController = function () {
        if (Insider.fns.isFunction(Insider.__external.surveyControllerOPT130819)) {
            Insider.__external.surveyControllerOPT130819();
        } else {
            Insider.logger.log('Insider.__external.surveyControllerOPT130819 is not a function!');
        }
    };
}

false;
/* OPT-130819 END */

// 110000