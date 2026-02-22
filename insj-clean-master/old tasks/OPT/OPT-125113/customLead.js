/* OPT-125113 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 177 : 78;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let mutationObserver;

    const classes = {
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        thanksPage: '#ins-slide-page-1',
        firstNameInput: '[placeholder="First name"]',
        lastNameInput: '[placeholder="Last name"]',
        emailInput: '[placeholder="Email"]',
        phoneNumberInput: '[placeholder="Mobile (optional)"]',
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            const { previewWrapper, thanksPage } = selectors;

            Insider.fns.onElementLoaded(`${ previewWrapper } ${ thanksPage }`, self.setMutationObserver).listen();
        }
    };

    self.setMutationObserver = () => {
        mutationObserver = new MutationObserver(() => {
            const { previewWrapper, emailInput } = selectors;
            const email = Insider.dom(`${ previewWrapper } ${ emailInput }`).val();

            if (email !== '') {
                self.sendLeadCollection();
            }
        });

        mutationObserver.observe(
            Insider.dom(`${ selectors.previewWrapper } ${ selectors.thanksPage }`).nodes[0],
            {
                attributes: true,
                childList: true,
                characterData: true,
                subtree: true
            });
    };

    self.sendLeadCollection = () => {
        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
            data: self.createPayload(),
            headers: {
                'Content-Type': 'application/json',
                'partner': Insider.partner.name
            },
            parse: true,
            success: () => {
                self.sendUnificationRequest();
            },
        });
    };

    self.createPayload = () => {
        const { previewWrapper, firstNameInput, lastNameInput, emailInput, phoneNumberInput } = selectors;

        const payload = {
            is_frameless: true,
            form_data: [
                {
                    type: 'text',
                    id: '1673919605948',
                    text: '',
                    options: [
                        {
                            id: '1673919605948',
                            text: Insider.dom(`${ previewWrapper } ${ firstNameInput }`).val(),
                            type: 'text',
                            inputType: 'na'
                        }
                    ],
                    questionId: '1673919605948',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1673919647700',
                    text: '',
                    options: [
                        {
                            id: '1673919647700',
                            text: Insider.dom(`${ previewWrapper } ${ lastNameInput }`).val(),
                            type: 'text',
                            inputType: 'su'
                        }
                    ],
                    questionId: '1673919647700',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1673920431809',
                    text: '',
                    options: [
                        {
                            id: '1673920431809',
                            text: Insider.dom(`${ previewWrapper } ${ emailInput }`).val(),
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: '1673920431809',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1675314394807',
                    text: '',
                    options: [
                        {
                            id: '1675314394807',
                            text: Insider.dom(`${ previewWrapper } ${ phoneNumberInput }`).val(),
                            type: 'text',
                            inputType: 'tel'
                        }
                    ],
                    questionId: '1675314394807',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1555415354531',
                    text: '',
                    options: [
                        {
                            id: '1555415354531',
                            text: 'By submitting this form, you are giving consent for your e-mail to be used and disclosed.',
                            type: 'checkbox',
                            inputType: 'email-opt-in'
                        }
                    ],
                    questionId: '1555415354531',
                    required_question: 'true'
                }
            ],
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
        };

        return Insider.fns.stringify(payload);
    };

    self.sendUnificationRequest = () => {
        const { previewWrapper, emailInput } = selectors;
        const email = Insider.dom(`${ previewWrapper } ${ emailInput }`).val();

        const body = {
            partner: Insider.partner.name,
            insider_id: Insider.getUserId(),
            identifiers: {
                em: email
            }
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/contact/ucd/unification',
            headers: {
                'Content-Type': 'application/json',
                'partner': Insider.partner.name
            },
            data: Insider.fns.stringify(body),
            success() {
                window.insider_object.user = {
                    email,
                    email_optin: true
                };
            },
        });
    };

    self.init();
})({});

true;
/* OPT-125113 END */