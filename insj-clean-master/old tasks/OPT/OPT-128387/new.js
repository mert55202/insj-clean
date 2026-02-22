/* OPT-128387 START */
((self) => {
    'use strict';

    const builderId = {
        en_US: 1144,
        de_DE: 1161,
        fr_FR: 1162,
        es_ES: 1163,
        nl_NL: 1164
    }[Insider.systemRules.getLang()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        countryCode: '.ins-phone-country-code-content i',
        email: 'input[type="email"]',
        phoneNumber: 'input[type="tel"]'
    });

    self.init = () => {
        if (variationId && !isControlGroup) {
            Insider.fns.onElementLoaded(selectors.previewWrapper, () => {
                self.setAjaxListener();
            }).listen();
        }
    };

    self.setAjaxListener = () => {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener((url, response, method) => {
                if (method === 'POST' && url.indexOf('ucd/unification') > -1) {
                    self.sendUserInfo();
                    self.sendOptinUpdate();
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
    };

    self.sendUserInfo = () => {
        const { previewWrapper, countryCode, email, phoneNumber } = selectors;
        const $previewWrapper = Insider.dom(previewWrapper);

        const body = {
            partner: Insider.partner.name,
            insider_id: Insider.getUserId(),
            identifiers: {
                em: $previewWrapper.find(email).val() || '',
                pn: `${ $previewWrapper.find(countryCode).text().replace('(', '').replace(')', '') }${ $previewWrapper.find(phoneNumber).val() }`
            }
        };

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/identity/v1/get',
            headers: {
                'Content-Type': 'application/json',
                'accept': '*/*'
            },
            data: Insider.fns.stringify(body),
        });
    };

    self.sendOptinUpdate = () => {
        Insider.request.post({
            url: 'https://unification.useinsider.com/api/attribute/v1/update',
            data: Insider.fns.stringify({
                partner: Insider.partner.name,
                source: 'web',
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

    self.init();
})({});

true;
/* OPT-128387 END */