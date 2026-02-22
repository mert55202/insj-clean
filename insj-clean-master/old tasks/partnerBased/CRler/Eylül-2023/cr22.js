/* OPT-72098 Start */
(function (self) {
    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 1493 : 1492; /* QH-117558 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var leadCampaignId = 2121; /* OPT-100903 */
    /* OPT-107769 START */
    var bannerImageUrl = isDesktop
        ? 'https://image.useinsider.com/claroco/defaultImageLibrary/941x97-1678906978.jpeg'
        : 'https://image.useinsider.com/claroco/defaultImageLibrary/541x77-1678906935.jpeg'; /* QH-117558 */
    /* OPT-107769 END */

    var classes = {
        form: 'ins-form-' + variationId,
        inputWrapper: 'ins-input-wrapper-' + variationId,
        inputField: 'ins-input-field-' + variationId,
        input: 'ins-input-' + variationId,
        buttonField: 'ins-button-field-' + variationId,
        button: 'ins-button-' + variationId,
        messageBox: 'ins-message-box-' + variationId,
        errorText: 'ins-error-text-' + variationId,
        successText: 'ins-success-text-' + variationId,
        checkboxWrapper: 'ins-checkbox-field-' + variationId,
        checkbox: 'ins-checkbox-' + variationId,
        checkboxLabel: 'ins-checkbox-label-' + variationId,
        checkboxText: 'ins-checkbox-text-' + variationId,
        shake: 'ins-shake-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
        style: 'ins-style-' + variationId,
        /* OPT-107769 START */
        wrapper: 'ins-custom-wrapper-' + variationId,
        bannerImage: 'ins-custom-banner-image-' + variationId,
        /* OPT-107769 END */
        imageDirector: 'ins-banner-image-director' + variationId, /* OPT-118387 */
        subscriptionBox: 'suscription-box' /* OPT-137121 */
    };
    var selectors = {};

    Object.keys(classes).forEach(function (key) {
        selectors[key] = '.' + classes[key];
    });

    self.init = function () {
        self.hidePartnerElement(); /* QH-83036 */

        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset(); /* OPT-107769 */
            self.buildHTML();
            self.buildCSS();
            self.setEvents();
        }

        return true; /* OPT-78377 */
    };

    /* QH-83036 START */
    self.hidePartnerElement = function () {
        Insider.fns.onElementLoaded(classes.subscriptionBox, function () {
            Insider.dom(classes.subscriptionBox).css('display', 'none');
        }).listen();
    };
    /* QH-83036 END */

    /* OPT-107769 START */
    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
    };
    /* OPT-107769 END */

    self.buildHTML = function () {
        var buttonText = 'Llámame Ahora'; /*ZEN 107556*/
        var checkboxText = 'Autorizo el tratamiento de mis datos personales';
        var errorText = 'El móvil ingresado debe empezar en 3 o para teléfono fijo en 60 + Indicativo + Número de teléfono, ejemplo: 6017500500';
        var successText = 'Se ha registrado el número. Pronto te contactaremos.';
        var checkboxUrl = 'https://www.claro.com.co/portal/recursos/co/pdf/optin-web-call-back-v2.pdf';
        var targetElement = isDesktop ? '.productListingWidget' : '#widget_breadcrumb';
        var bannerLink = 'https://api.whatsapp.com/send/?phone=573205000000&text=Quiero+cambiarme+a+postpago+Claro&type=phone_number&app_absent=0'; /* OPT-125103 */
        var alternativeTarget = isDesktop ? '.catalogoContent' : 'main.wrapper'; /* OPT-137121 */

        /* OPT-82611 START */
        if (Insider.fns.hasParameter('tienda.claro.com.co/claro/migracion-prepago-a-pospago')) {
            targetElement = '#widget_breadcrumb';
        }
        /* OPT-82611 END */

        var html =
            '<form class="' + classes.form + '">' +
            '<div class="' + classes.inputWrapper + '">' +
            '<fieldset class="' + classes.inputField + '">' +
            '<input maxlength="10" class="' + classes.input + '"></input>' +
            '</fieldset>' +
            '<fieldset class="' + classes.buttonField + '">' +
            '<button type="button" class="' + classes.button + ' ' + classes.goal + '">' +
            '<i class="fa fa-mobile"></i>' + buttonText +
            '</button>' +
            '</fieldset>' +
            '</div>' +
            '<span class="' + classes.messageBox + '">' +
            '<div class="' + classes.errorText + '">' + errorText + '</div>' +
            '<div class="' + classes.successText + '">' + successText + '</div>' +
            '</span>' +
            '<div class="' + classes.checkboxWrapper + '">' +
            '<input type="checkbox" class="' + classes.checkbox + '" ></input>' +
            '<label class="' + classes.checkboxLabel + '">' +
            '<a target="_blank" href="' + checkboxUrl + '">' + checkboxText + '</a>' +
            '</label>' +
            '</div>' +
            '</form>';

        /* OPT-107769 START */
        html =
        '<div class="' + classes.wrapper + ' ' + classes.goal + '">' +
            (isDesktop ? html : '') +
            '<a class="' + classes.imageDirector + '" href="' + bannerLink + '">' + /* OPT-118387 */
                '<img class="' + classes.bannerImage + '" src="' + bannerImageUrl + '"></img>' +
            '</a>' + /* OPT-118387 */
            (isDesktop ? '' : html) +
        '</div>';
        /* OPT-107769 END */

        setTimeout (function () {
            if (!Insider.dom(targetElement).exists()) {
                if (Insider.dom('.contentWrapper').exists()) {
                    Insider.dom('.contentWrapper').prepend(html);
                } else {
                    /* OPT-137121 START */
                    if (Insider.dom(classes.subscriptionBox).exists()) {
                        Insider.dom(classes.subscriptionBox).before(html);
                    } else {
                        Insider.fns.onElementLoaded(alternativeTarget, function () {
                            Insider.dom(alternativeTarget).prepend(html);
                        }).listen();
                    }
                    /* OPT-137121 END*/
                }
            } else {
                Insider.dom(targetElement).before(html);
            }
        }, 200);

        if (!isDesktop) {
            Insider.dom(classes.subscriptionBox).hide();
        }
    };

    self.buildCSS = function () {
        var styles =
            selectors.form + '{' +
            'padding-top: 20px;' +
            'max-width: 1000px;' +
            'width: ' + (isDesktop ? '47%' : 'auto') + '' + /* OPT-107769 */
            '}' +
            selectors.inputWrapper + '{' +
            'display: flex;' +
            '}' +
            selectors.inputField + '{' +
            'flex-grow: 1;' +
            '}' +
            selectors.input + '{' +
            'border: 1px solid #DDD;' +
            'font-size: 0.9rem;' +
            'color: #666;' +
            'padding: 10px !important;' +
            'width: 100%;' +
            '}' +
            selectors.button + '{' +
            'background: #EF3829;' +
            'border: 0;' +
            'color: #fff !important;' +
            'padding: 10px 20px;' +
            'cursor: pointer;' +
            '}' +
            selectors.messageBox + '{' +
            'display: none;' +
            'font-size: 12px;' +
            'width: 100%;' +
            'padding: 5px;' +
            'background: rgba(255,255,255,.5);' +
            'box-sizing: border-box;' +
            '}' +
            selectors.errorText + '{' +
            'display: none;' +
            'color: #da291c;' +
            '}' +
            selectors.successText + '{' +
            'font-size: 14px;' +
            'font-weight: bold;' +
            'display: none;' +
            'color: #227c07;' +
            '}' +
            selectors.checkboxWrapper + '{' +
            'display: flex;' +
            'align-items: center;' +
            'padding: 7.5px 0;' +
            '}' +
            selectors.checkboxLabel + '{' +
            'color: #000;' +
            'font-size: 0.8rem;' +
            'margin: 0 5px;' +
            'text-decoration: underline;' +
            '}' +
            selectors.shake + '{' +
            'animation: shake 0.8s cubic-bezier(.36,.07,.19,.97) both;' +
            '}' +
            '@keyframes shake {' +
            '10%, 90% {transform: translate3d(-1px, 0, 0);}' +
            '20%, 80% {transform: translate3d(2px, 0, 0);}' +
            '30%, 50%, 70% {transform: translate3d(-4px, 0, 0);}' +
            '40%, 60% {transform: translate3d(4px, 0, 0);}' +
            '}' +
            '@media (max-width: 968px) {' +
            selectors.form + '{' +
            'padding: 10px;' +
            '}' +
            selectors.checkboxWrapper + '{' +
            'padding: 2.5px 0;' +
            '}' +
            '}' +
            '@media (max-width: 360px) {' +
            selectors.input + '{' +
            'height: 37.5px' +
            '}' +
            '}' +
            /* OPT-118387 START */
            selectors.imageDirector + '{' +
                'width: ' + (isDesktop ? '53' : '100') + '%;' +
            '}' +
            /* OPT-118387 END */
        /* OPT-107769 START */
        selectors.wrapper + '{' +
            'display: ' + (isDesktop ? 'flex' : 'block') + ';' +
        '}' +
        selectors.bannerImage + '{' +
            /* OPT-118387 START */
            'width: 100%;' +
            'padding-top: 20px;' + /* QH-121308 */
            /* OPT-118387 END */
        '}';
        /* OPT-107769 END */

        Insider.dom('<style>').addClass(classes.style).html(styles).appendTo('head');
    };

    self.isValidNumber = function () {
        var input = Insider.dom(selectors.input).val();

        if ((input[0] === '3' || input[0] === '6') && input.length === 10) {
            return true;
        }

        return false;
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.button:' + variationId, selectors.button, function () {
            Insider.dom(selectors.messageBox).css('display', 'block');
            Insider.dom(selectors.successText).css('display', 'none');
            Insider.dom(selectors.errorText).css('display', 'none');

            if (self.isValidNumber()) {
                if (Insider.dom(selectors.checkbox).nodes[0].checked) {
                    Insider.dom(selectors.successText).css('display', 'block');

                    self.sendLead({
                        telefono: Insider.dom(selectors.input).val(),
                        producto: 'Pospago Portabilidad'
                    });

                    self.sendLeadCollectionToInsider(); /* OPT-100903 */

                    Insider.__external.sendCustomGoal(builderId, 374, true);
                } else {
                    Insider.dom(selectors.checkboxWrapper).addClass(classes.shake);

                    setTimeout(function () {
                        Insider.dom(selectors.checkboxWrapper).removeClass(classes.shake);
                    }, 800);
                }
            } else {
                Insider.dom(selectors.errorText).css('display', 'block');
            }

            /* QH-130880 START */
            /* QH-117558 START 
            setTimeout(function () {
                window.location.href = 'https://bit.ly/3XN2nak';
            }, 1000);
             QH-117558 END */
            /* QH-130880 END */
        });
    };

    /* OPT-74432 Start */
    self.sendLead = function (data) {
        fetch('https://compraclaro.com/claromovil/EcommMovil', {
            referrer: 'https://tienda.claro.com.co/',
            referrerPolicy: 'strict-origin-when-cross-origin',
            body: JSON.stringify(data),
            method: 'POST',
            mode: 'no-cors',
        });
    };
    /* OPT-74432 End */

    /* OPT-100903 START */
    self.createPayload = function () {
        return {
            form_data: [
                {
                    id: '1545222181559',
                    questionId: '1545222181559',
                    required_question: 'true',
                    text: '',
                    type: 'text',
                    options: [{
                        id: '1545222181559',
                        inputType: 'text',
                        text: Insider.dom(selectors.input).val(),
                        type: 'text'
                    }]
                },
                {
                    id: '1664875449544',
                    questionId: '1664875449544',
                    required_question: 'true',
                    text: '',
                    type: 'text',
                    options: [{
                        id: '1664875449544',
                        inputType: 'text',
                        text: 'Pospago Portabilidad',
                        type: 'text',
                    }]
                },
            ],
            uid: Insider.getUserId(),
            campaign_id: leadCampaignId,
            is_frameless: true,
            source: 'From the campaign ' + variationId,
            coupon_action: {
                type: 'none',
                coupon_code: '',
                email: ''
            }
        };
    };

    self.sendLeadCollectionToInsider = function () {
        var payload = self.createPayload();

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/claroco',
            method: 'POST',
            timeout: 0,
            headers: {
                'Content-Type': 'application/json',
                'Partner': 'claroco'
            },
            data: JSON.stringify(payload),
        });
    };
    /* OPT-100903 END */

    return self.init();
})({});
/* OPT-72098 End */