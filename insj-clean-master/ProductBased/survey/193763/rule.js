/* OPT-193763 START */
((self) => {
    'use strict';

    const lang = Insider.systemRules.call('getLang');
    const builderId = {
        nl_NL: 1651,
        fr_BE: 1652,
        fr_CH: 1652,
        fr_MA: 1652,
    }[lang];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const previewWrapper = `.ins-preview-wrapper-${ variationId }`;

    const config =  {
        nl_NL: 'By entering your email address, you agree to the Belgian Cyling Factory Privacy Policy.',
        fr_BE: 'By entering your email address, you agree to the Belgian Cyling Factory Privacy Policy.',
        fr_CH: 'By entering your email address, you agree to the Belgian Cyling Factory Privacy Policy.',
        fr_MA: 'By entering your email address, you agree to the Belgian Cyling Factory Privacy Policy.',
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        gdprText: `ins-custom-gdpr-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        emailInput: `${ previewWrapper } [data-element-name="Page 4"] input`,
        emailButton: `${ previewWrapper } [data-element-name="Page 4"] .ins-element-link:eq(1)`,
    });

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildHTML();
                self.setEvent();
            }

            return true;
        }
    };

    self.reset = () => {
        Insider.dom(selectors.gdprText).remove();
    };

    self.buildHTML = () => {
        Insider.fns.onElementLoaded(previewWrapper, () => {
            Insider.dom(selectors.emailInput).after(`<p class="${ classes.gdprText }">${ config[lang] }</p>`);
        }).listen();
    };

    self.setEvent = () => {
        const { emailButton, emailInput } = selectors;

        Insider.eventManager.once(`click.submit:button:${ variationId }`, emailButton, () => {
            if (Insider.dom(emailInput).val() !== '') {
                Insider.request.post({
                    url: 'https://unification.useinsider.com/api/attribute/v2/update',
                    data: Insider.fns.stringify({
                        partner: Insider.partner.name,
                        source: Insider.browser.getPlatform(),
                        immediate: true,
                        users: [{
                            insider_id: Insider.getUserId(),
                            attributes: {
                                email: Insider.dom(emailInput).val(),
                            },
                            append: true
                        }],
                        lane: 2
                    }),
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    success: () => {
                        setTimeout(() => {
                            Insider.campaign.info.removeCampaign(variationId);
                        }, 555);
                    },
                    error: () => {
                        Insider.logger.log(`email couldnt updated,variationId: ${ variationId }`);
                    }
                });
            } else {
                setTimeout(() => {
                    Insider.campaign.info.removeCampaign(variationId);
                }, 555);
            }
        });
    };

    return self.init();
})({});
/* OPT-193763 END */