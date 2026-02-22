self.getCouponAuthKey = () => {
    const expireDate = Insider.dateHelper.getTime(Insider.dateHelper.addDay(7));
    const authFromStorage = Insider.fns.parse(Insider.fns.decode(Insider.storage.get('ins-z')) || '[]')
        .filter((key) => couponCampaignId === key.c)[0] ?? {};

    if (authFromStorage.t) {
        self.fetchCouponCode({
            authKey: authFromStorage.t,
            expireDate: authFromStorage.et,
        });

        return true;
    }

    const payload = {
        partner: partnerName,
        user_id: Insider.getUserId(),
        campaigns: [{
            id: couponCampaignId,
            et: expireDate,
        }],
    };

    Insider.request.post({
        url: 'https://carrier.useinsider.com/y/v1/z',
        headers: {
            'Content-Type': 'application/json',
            'partner': partnerName
        },
        data: Insider.fns.stringify(payload),
        success(data) {
            const authKey = (Insider.fns.parse(data.body || '[]')[0] ?? {})?.t ?? '';

            if (authKey !== '') {
                self.fetchCouponCode({
                    couponCampaignId,
                    authKey,
                    expireDate,
                });
            }

        },
        error(err) {
            Insider.logger.log(err);
        }
    });
};
self.fetchCouponCode = (options) => {
    const payload = {
        partner: partnerName,
        user_id: Insider.getUserId(),
        campaign_id: couponCampaignId,
        et: options.expireDate,
        list_id: couponListId
    };

    Insider.request.post({
        url: 'https://carrier.useinsider.com/v1/coupon/info',
        headers: Insider.fns.assign({
            'x-ins-auth-key': options.authKey
        }, {
            'Content-Type': 'application/json',
            'partner': partnerName
        }),
        data: Insider.fns.stringify(payload),
        success(data) {
            const couponCode = Insider.fns.parse(data.body || '[]')?.value ?? '';

            if (couponCode !== '') {
                Insider.logger.log(`campaign-${ campaignId } notify-coupon`);

                Insider.storage.localStorage.set({
                    name: `ins-coupon-code-${ campaignId }`,
                    value: couponCode,
                    expires: 7,
                });
            }
        },
        error(err) {
            Insider.logger.log(err);
        }
    });
};