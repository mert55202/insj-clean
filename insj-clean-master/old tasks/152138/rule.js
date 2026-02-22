/* OPT-152138 START */
((self) => {
    const builderId = 759;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        gdprInput: `.ins-preview-wrapper-${ variationId } input[data-input-type="gdpr-opt-in"]`,
        submitButton: `.ins-preview-wrapper-${ variationId } [id^=wrap-button]`,
        overlay: '#ins-frameless-overlay'
    };

    self.init = () => {
        if (variationId) {
            self.checkUser();

            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setEvent();
            }
        }
    };

    self.checkUser = () => {
        const payload = {
            partner_name: Insider.partner.name,
            insider_id: Insider.getUserId(),
            attributes: ['pn', 'em', 'wbo', 'eo', 'so']
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const userAttributes = response.data?.attributes ?? {};

                const { em, so, eo, pn, wbo } = userAttributes;

                if (!Insider.fns.isUndefined(em) && !Insider.fns.isUndefined(pn) &&
                    (Insider.fns.isUndefined(eo) || Insider.fns.isUndefined(wbo) ||
                     Insider.fns.isUndefined(so))) {
                    Insider.campaign.info.show(variationId);
                }

            },
            error(err) {
                Insider.logger.log(`${ err } ,builderId: ${ builderId } variationId: ${ variationId }`);
            }
        });
    };

    self.setEvent = () => {
        const { submitButton, gdprInput, overlay } = selectors;

        Insider.eventManager.once(`click.submit:button:${ variationId }`, submitButton, () => {
            if (Insider.dom(gdprInput).prop('checked')) {
                Insider.dom(overlay).remove();

                self.updateUserAttributes();
            }
        });
    };

    self.updateUserAttributes = () => {
        const data = {
            partner: Insider.partner.name,
            source: 'web',
            users: [{
                insider_id: Insider.getUserId(),
                attributes: {
                    so: true,
                    wbo: true,
                    eo: true
                }
            }],
            lane: 2
        };

        fetch('https://unification.useinsider.com/api/attribute/v1/update', {
            body: Insider.fns.stringify(data),
            method: 'POST',
        }).catch((error) => {
            Insider.logger.log(`${ error } ,builderId: ${ builderId } variationId: ${ variationId }`);
        });
    };

    self.init();
})({});
/* OPT-152138 END */

{
    "partner_name": "makeupforevermy",
    "attributes": [
        "em", "pn"
    ],
    "sensitiveInformation": {
        "attributes": ["em", "pn"]
    }
}