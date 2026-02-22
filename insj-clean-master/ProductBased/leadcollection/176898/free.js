/* OPT-175801 START */
Insider.__external.cp = {
    userId: Insider.getUserId(),
    storage: {
        name: 'ins-contact-profile',
        get() {
            return Insider.storage.localStorage.get(this.name) ?? {};
        },
        set(data, expires) {
            Insider.storage.localStorage.set({
                name: this.name,
                value: data,
                expires
            });
        }
    },
    init(payload, requestInterval) {
        this.payload = payload;
        this.requestInterval = requestInterval;

        if (!Insider.fns.isObject(this.payload.identifiers)) {
            if (Insider.fns.hasParameter('&profile_id')) {
                this.payload.insider_id = Insider.fns.getParameter('profile_id');
            } else {
                this.payload.insider_id = this.userId;
            }
        }
    },
    checkRequest() {
        if (this.requestInterval === false || !this.hasReqeustSent()) {
            if (Insider.fns.hasParameter('&profile_id')) {
                const builderId = 226;
                const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

                if (!Insider.fns.isUndefined(variationId)) {
                    this.sendRequest();
                }
            }
        }
    },
    hasReqeustSent() {
        return this.storage.get().iid === this.userId;
    },
    sendRequest() {
        Insider.request.post({
            url: `https://falcon.useinsider.com/api/v1/contact-profile/get/${ Insider.partner.name }`,
            headers: { 'Content-Type': 'application/json' },
            data: Insider.fns.stringify(this.payload),
            success: (response) => {
                const responseData = ((Insider.fns.parse(response.body) ?? {}).data ?? {});

                this.storage.set({
                    attributes: responseData?.attributes,
                    events: responseData?.events,
                    iid: this.userId,
                }, (this.requestInterval || Insider.dateHelper.addMinutes(3).getTime()));

                this.dipatchEvent(responseData);

                if (responseData?.attributes?.c_referral_program) {
                    const builderId = 226;
                    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

                    if (!Insider.fns.isUndefined(variationId)) {
                        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                    
                        Insider.campaign.info.show(variationId);
                    }
                }
            },
            error: (error) => {
                Insider.logger.log(`[Error][OPT-173222] Contact Profile: ${ error }`);
            }
        });
    },
    dipatchEvent(data) {
        Insider.eventManager.dispatch('contact-profile:sent', data);
    },
    getAttribute(attributeName) {
        this.checkRequest();

        return attributeName === '*' ? this.storage.get().attributes : this.storage.get().attributes?.[attributeName];
    },
    getEvent(eventName) {
        this.checkRequest();

        return eventName === '*' ? this.storage.get().events : this.storage.get().events?.[eventName];
    }
};

Insider.__external.cp.init({
    attributes: ['c_referral_program', 'em', 'pn'] /* OPT-176898 */
});

if (!Insider.storage.localStorage.get('ins-contact-profile')) {
    Insider.__external.cp.getAttribute('c_referral_program');
}
/* OPT-175801 END */