/* OPT-137310 START */
(() => {
    'use strict'; /* OPT-143131 */

    setTimeout(() => {
        const storageName = 'ins-profile-137310';
        const userId = Insider.getUserId(); /* OPT-143131 */
        const storage = Insider.storage.localStorage.get(storageName) || {}; /* OPT-143018 */
        const payload = {
            partner_name: Insider.partner.name,
            insider_id: userId, /* OPT-143131 */
            attributes: ['c_line_id', 'em'] /* OPT-144456 */
        };

        if (Insider.systemRules.call('isUserLoggedIn') && !storage[userId]) {
            Insider.request.post({
                url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
                headers: {
                    'Content-Type': 'application/json'
                },
                data: Insider.fns.stringify(payload),
                parse: true,
                success(response) {
                    const attributes = ((response || {}).data || {}).attributes || {};

                    /* OPT-143131 START */
                    storage[userId] = {
                        line_id: Boolean(attributes.c_line_id),
                        has_email: Boolean(attributes.em) /* OPT-144456 */
                    };
                    /* OPT-143131 END */

                    Insider.storage.localStorage.set({
                        name: storageName,
                        /* OPT-143131 START */
                        value: storage,
                        expires: Insider.dateHelper.addHour(1)
                    /* OPT-143131 END */
                    });

                    /* OPT-145076 START */
                    if (!((Insider.storage.localStorage.get('insCustomAttributes') || {}).has_line_id)
                        || !((Insider.storage.localStorage.get('insCustomAttributes') || {}).has_email)) {
                        setTimeout(() => {
                            Insider.logger.log('API Initialized OPT-145076');

                            Insider.eventManager.dispatch('init-manager:re-initialize');
                        }, 2000);
                    }
                    /* OPT-145076 END */
                },
                error(err) {
                    Insider.logger.log(err);
                }
            });
        }
    }, 3000);
})();
/* OPT-137310 END */

/* OPT-143007 START */
(() => {
    'use strict';

    const storageName = 'ins-profile-143007';
    const userId = Insider.getUserId();
    const storageValue = Insider.storage.localStorage.get(storageName) || {};

    const payload = {
        partner_name: Insider.partner.name,
        insider_id: userId,
        attributes: ['c_next_due_coupon_code', 'c_credit_balance']
    };

    if (!storageValue[userId]) {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const attributes = ((response || {}).data || {}).attributes || {};
                const creditBalance = attributes.c_credit_balance;

                storageValue[userId] = {
                    has_next_due_coupon_code: !!(attributes.c_next_due_coupon_code || ''),
                    credit_balance: creditBalance || creditBalance === 0 ? creditBalance : '',
                    next_due_coupon_code_value: attributes.c_next_due_coupon_code || '', /* OPT-144004 */
                };

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: storageValue,
                    expires: Insider.dateHelper.addHour(1)
                });
            },
            error(error) {
                Insider.logger.log(error);
            }
        });
    }
})();
/* OPT-143007 END */

/* OPT-143005 START */
(() => {
    'use strict';

    const storageName = 'ins-profile-143005';
    const userId = Insider.getUserId();
    const storageValue = Insider.storage.localStorage.get(storageName) || {}; /* OPT-143018 */

    const payload = {
        partner_name: Insider.partner.name,
        insider_id: userId,
        attributes: ['c_shopline_user_id']
    };

    if (!(storageValue[userId] || {})['c_shopline_user_id']) {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const attributes = ((response || {}).data || {}).attributes || {};

                storageValue[userId] = {
                    c_shopline_user_id: attributes.c_shopline_user_id || '',
                };

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: storageValue,
                    expires: Insider.dateHelper.addHour(1)
                });
            },
            error(error) {
                Insider.logger.log(error);
            }
        });
    }
})();
/* OPT-143005 END */

/* OPT-143018 START */
((self) => {
    'use strict';

    if (Insider.systemRules.call('isUserLoggedIn')) {
        setTimeout(() => {
            const attributeList = ['c_membership_tier_level', 'c_membership_renew_gap', 'c_membership_upgrade_gap'];
            const storageName = 'ins-user-member-tier-attributes-143018';
            const storage = Insider.storage.localStorage.get(storageName);
            const isStorageExists = !Insider.fns.isNull(storage);

            const payload = {
                partner_name: Insider.partner.name,
                insider_id: Insider.getUserId(),
                attributes: attributeList,
            };

            self.sendRequest = () => {
                Insider.request.post({
                    url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    data: Insider.fns.stringify(payload),
                    parse: true,
                    success: (response) => {
                        const attributes = ((response || {}).data || {}).attributes || {};

                        Insider.storage.localStorage.set({
                            name: storageName,
                            value: {
                                memberTierLevel: attributes.c_membership_tier_level || 0,
                                membershipRenewGap: attributes.c_membership_renew_gap || 0,
                                membershipUpgradeGap: attributes.c_membership_upgrade_gap || 0,
                            },
                        });
                    },
                    error: (error) => {
                        Insider.logger.log(`get-contact-profile service has an error: '${ error }`);
                    },
                });
            };

            !isStorageExists && self.sendRequest();
        }, 1000);
    }
})({});
/* OPT-143018 END */