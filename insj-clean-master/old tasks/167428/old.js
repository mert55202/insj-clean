/* OPT-165867 START */
((self) => {
    'use strict';

    const builderId = 7306;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const wrapperClass = `ins-content-wrapper-${ variationId }`;
    const sessionStorageName = `ins-session-daily-count-${ variationId }`;
    const sessionDailyView = Insider.storage.session.get(sessionStorageName) ?? 0;

    const selectors = {
        textElement: '#editable-text-1454703513202 > span.ins-dynamic-element-tag.ins-dynamic-attribute',
        wrapper: `.${ wrapperClass }`
    };

    const uniqueElementId = Insider.utils.generateProductId(`ins-custom-social-proof-for-promotions-${ variationId }`);

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setRequest();
            }

            sessionDailyView ? self.showCampaign(sessionDailyView) : self.getRequest();
        }
    };

    self.setRequest = () => {
        Insider.request.post({
            url: 'https://abacus.api.useinsider.com/set-purchase-stats',
            headers: {
                'Content-Type': 'text/plain'
            },
            data: btoa(Insider.fns.stringify({
                partner: Insider.partner.name,
                uniqueIds: [uniqueElementId],
            })),
            error: (error) => {
                Insider.logger.log(`Error:${ error }, vid: ${ variationId }`);
            }
        });
    };

    self.showCampaign = (dailyView) => {
        const { textElement, wrapper } = selectors;

        Insider.campaign.info.show(variationId);

        Insider.fns.onElementLoaded(wrapper, () => {
            Insider.dom(textElement).text(dailyView);
        }).listen();
    };

    self.getRequest = () => {
        const baseStorageName = `ins-base-daily-count-${ variationId }`;
        const dailyViewBase = Insider.storage.localStorage.get(baseStorageName) ?? 0;

        Insider.request.post({
            url: 'https://abacus.api.useinsider.com/get-purchase-stats',
            headers: {
                'Content-Type': 'text/plain'
            },
            data: btoa(Insider.fns.stringify({
                partner: Insider.partner.name,
                daily: true,
                rv: {},
                ms: {},
                noi: {},
                uniqueId: uniqueElementId,
            })),
            parse: true,
            success: (response) => {
                let dailyView =
                    Math.min(((response?.body?.dailyPurchase ?? 0) + Math.floor(Math.random() * (401)) + 200), 600);

                if (dailyViewBase > dailyView) {
                    dailyView = Math.min((dailyViewBase + Math.floor(Math.random() * (1)) + 5), 600);
                }

                Insider.storage.localStorage.set({
                    name: baseStorageName,
                    value: dailyView,
                    expires: Insider.dateHelper.addDay(1)
                });

                Insider.storage.session.set({
                    name: sessionStorageName,
                    value: dailyView
                });

                self.showCampaign(dailyView);
            },
            error: (error) => {
                Insider.logger.log(`Error:${ error }, vid: ${ variationId }`);
            }
        });
    };

    self.init();
})({});
/* OPT-165867 END */