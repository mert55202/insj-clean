/* OPT-122934 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 172 : 169; /* OPT-125113 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const partner = Insider.partner.name; /* OPT-125113 */
    const userId = Insider.getUserId();
    let formData;

    const classes = {
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        closeButton: 'ins-element-close-button',
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        framelessOverlay: `#ins-frameless-overlay[data-camp-id="${ variationId }"]`,
        /* OPT-125113 START */
        phoneNumberInput: '[placeholder="Mobile (optional)"]',
        emailInput: '[placeholder="Email"]'
        /* OPT-125113 END */
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.setAjaxListener();
            self.setEvents();
        }
    };

    self.setAjaxListener = () => {
        Insider.__external.ajaxListener122934 = function (callback) {
            'use strict';

            const oldSend = XMLHttpRequest.prototype.send;

            XMLHttpRequest.prototype.send = function (data) {
                function handler() {
                    if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                        callback(this.responseURL, (this.responseText || ''), data);
                    }
                }

                this.removeEventListener('readystatechange', handler);
                this.addEventListener('readystatechange', handler.bind(this));

                oldSend.apply(this, arguments);
            };
        };
    };

    self.setEvents = () => {
        const { emailInput, phoneNumberInput, previewWrapper, closeButton, framelessOverlay } = selectors;

        Insider.fns.onElementLoaded(previewWrapper, () => {
            if (Insider.fns.isFunction(Insider.__external.ajaxListener122934)) {
                Insider.__external.ajaxListener122934((url, response, data) => {
                    if (url.includes(`/save-questionnaire/${ partner }`) && JSON.parse(data || '{}') /* OPT-125113 */
                        && JSON.parse(data || '{}').campaign_id === Number(variationId)) {
                        const isPhoneNumberEmpty = Insider.dom(`${ previewWrapper } ${ phoneNumberInput }`)
                            .val() === '';

                        formData = JSON.parse(data).form_data;

                        if (isPhoneNumberEmpty) {
                            const email = Insider.dom(`${ previewWrapper } ${ emailInput }`).val();

                            self.sendUnificationRequest(email);
                        }
                    }
                });
            } else {
                Insider.logger.log(`ajaxListener122934 is not a function bID: ${ builderId }`);
            }

            if (!isMobile) {
                Insider.eventManager.once(`click.close:button${ variationId }`, `${ previewWrapper } ${ closeButton }`,
                    () => {
                        Insider.dom(`${ previewWrapper }, ${ framelessOverlay }`).remove();

                        Insider.campaign.info.storeCloseLog(variationId);
                    });
            }
        }).listen();
    };

    self.sendUnificationRequest = (email) => {
        const body = {
            partner,
            insider_id: userId,
            identifiers: {
                em: email
            }
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/contact/ucd/unification',
            headers: {
                'Content-Type': 'application/json',
                'partner': partner
            },
            data: Insider.fns.stringify(body),
            success() {
                window.insider_object.user = {
                    email,
                    email_optin: true
                };

                self.sendInsertRequests();
            },
        });
    };

    self.sendInsertRequests = () => {
        const leadsAttributeBody = {
            insider_id: userId,
            form_data: formData,
            partner
        };

        const leadCollectedBody = {
            partner,
            source: 'web',
            insider_id: userId,
            events: [{
                event_name: 'lead_collected',
                timestamp: Insider.dateHelper.getTime(),
                event_params: {
                    campaign_id: Number(variationId)
                }
            }],
            lane: 2
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/contact/ucd/insert-leads-attribute',
            headers: {
                'Content-Type': 'application/json',
                'partner': partner
            },
            data: Insider.fns.stringify(leadsAttributeBody)
        });

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/event/v1/insert',
            headers: {
                'Content-Type': 'application/json',
            },
            data: Insider.fns.stringify(leadCollectedBody)
        });
    };

    self.init(); /* OPT-125113 */
})({});

true;
/* OPT-122934 END */