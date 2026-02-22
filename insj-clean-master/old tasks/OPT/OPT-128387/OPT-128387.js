/* OPT-128387 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1180 : 1178;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const optInSelector = `.ins-preview-wrapper-${ variationId } input[data-input-type="email-opt-in"]`;

    self.init = () => {
        if (variationId && !isControlGroup) {
            Insider.fns.onElementLoaded(optInSelector, () => {
                self.checkOptin();
                self.setAjaxListener();
            }).listen();
        }
    };

    self.checkOptin = () => {
        const $checkbox = Insider.dom(optInSelector);

        if ($checkbox.is(':checked') === false) {
            $checkbox.click();
        }
    };

    self.setAjaxListener = () => {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener((url, response, method) => {
                if (method === 'POST' && url.indexOf('ucd/unification') > -1) {
                    self.sendOptinUpdate();
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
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
                    }
                }]
            })
        });
    };

    self.init();
})({});

true;
/* OPT-128387 END */