/* OPT-177668 START */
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
            this.payload.insider_id = this.userId;
        }
    },
    checkRequest() {
        if (this.requestInterval === false || !this.hasRequestSent()) {
            this.sendRequest();
        }
    },
    hasRequestSent() {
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

                this.dispatchEvent(responseData);
            },
            error: (error) => {
                Insider.logger.log(`[Error][OPT-177668] Contact Profile: ${ error }`);
            }
        });
    },
    dispatchEvent(data) {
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
    attributes: ['c_team'],
});
/* OPT-177668 END */