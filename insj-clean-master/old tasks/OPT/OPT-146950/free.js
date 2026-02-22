/* OPT-146729 START */
(() => {
    if (Insider.systemRules.call('isUserLoggedIn')) {
        setTimeout(() => {
            const storageName = 'ins-profile-146729';
            const userId = Insider.getUserId();
            const storage = Insider.storage.localStorage.get(storageName) ?? {};

            const payload = {
                partner_name: Insider.partner.name,
                insider_id: userId,
                attributes: ['eo']
            };

            if (!storage[userId]) {
                Insider.request.post({
                    url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    data: Insider.fns.stringify(payload),
                    parse: true,
                    success(response) {
                        const attributes = response?.data?.attributes ?? {};

                        storage[userId] = {
                            eo: Boolean(attributes.eo ?? ''),
                        };

                        Insider.storage.localStorage.set({
                            name: storageName,
                            value: storage,
                            expires: Insider.dateHelper.addHour(1)
                        });
                    },
                    error(err) {
                        Insider.logger.log(err);
                    }
                });
            }
        }, 3000);
    }
})();
/* OPT-146729 END */

/* OPT-146950 START */
(() => {
    const storageName = 'ins-has-email-address-146950';

    const payload = {
        partner_name: Insider.partner.name,
        insider_id: Insider.getUserId(),
        attributes: ['em']
    };

    Insider.request.post({
        url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
        headers: {
            'Content-Type': 'application/json'
        },
        data: Insider.fns.stringify(payload),
        parse: true,
        success(response) {
            const hasEmail = (((response || {}).data || {}).attributes || {}).em ? true : false;

            Insider.storage.localStorage.set({
                name: storageName,
                value: hasEmail,
                expires: 90
            });
        },
        error(err) {
            Insider.logger.log(err);
        }
    });
})();
/* OPT-146950 END */