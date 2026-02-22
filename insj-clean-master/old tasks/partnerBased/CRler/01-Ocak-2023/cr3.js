/* OPT-141193 START */
(() => {
    'use strict';

    const userId = Insider.getUserId();
    const storageName = 'ins-user-attributes-141193';
    const ucdAttributes = Insider.storage.localStorage.get(storageName) || {};

    if (!ucdAttributes[userId]) {
        const payload = {
            partner_name: Insider.partner.name,
            insider_id: userId,
            attributes: ['c_lineid']
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success: (response) => {
                const attributes = ((response || {}).data || {}).attributes || {};

                ucdAttributes[userId] = {
                    lineId: attributes.c_lineid
                };

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: ucdAttributes,
                    expires: 1 / Insider.dateHelper.ONE_DAY_AS_HOURS
                });
            },
            error: (error) => {
                Insider.logger.log(error);
            }
        });
    }
})();
/* OPT-141193 END */

/* OPT-144384 START */
((self) => {
    'use strict';

    /* OPT-146984 START */
    const storageName = 'ins-is-email-saved-144384';
    const emailInput = 'input[name="Email"]';
    /* OPT-146984 END */

    self.init = () => {
        if (Insider.systemRules.call('isUserLoggedIn')) {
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
                    const attributes = ((response || {}).data || {}).attributes || {};

                    Insider.storage.localStorage.set({
                        name: storageName, /* OPT-146984 */
                        value: !!attributes.em,
                        expires: Insider.dateHelper.ONE_MONTH_AS_DAYS
                    });
                },
                error(err) {
                    Insider.logger.log(err);
                }
            });
        }

        if (Insider.fns.hasParameter('VipMember/Profile')) {
            Insider.fns.onElementLoaded(emailInput, () => {
                self.updateAttributes(Insider.dom(emailInput).val()); /* OPT-146984 */

                Insider.eventManager.once('click.update:user:information:144384', 'button[type="Submit"]', () => {
                    self.updateEmail();
                });
            }).listen();
        }
    };

    self.updateAttributes = (email) => { /* OPT-146984 */
        const payload = {
            partner: Insider.partner.name,
            source: 'email',
            users: [{
                insider_id: Insider.getUserId(),
                attributes: {
                    em: email
                }
            }]
        };

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/attribute/v2/update',
            data: Insider.fns.stringify(payload),
            success: () => {
                Insider.logger.log('Attributes are updated!');
            },
            error: () => {
                Insider.logger.log('There was an error updating the attributes');
            },
        });

        Insider.storage.localStorage.set({
            name: storageName, /* OPT-146984 */
            value: !!email,
            expires: Insider.dateHelper.ONE_MONTH_AS_DAYS
        });
    };

    self.init();
})({});
/* OPT-144384 END */