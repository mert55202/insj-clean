/* OPT-159417 START */
const builderId = Insider.browser.isDesktop() ? 4650 : 4651 ;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const categoryStorageName = `ins-paid-categories-${ variationId }`
const purchasedProductCategories = [];
const timestampNoW = new Date().getTime();
const sixMonthAgo = new Date();

sixMonthAgo.setMonth(sixMonthAgo.getMonth() - 6);

const payload = {
    partner_name: Insider.partner.name,
    insider_id: Insider.getUserId(),
    events: {
        confirmation_page_view :{
            params: [
                'ta'
            ],
            start_date: sixMonthAgo.getTime(),
            end_date: timestampNoW
        },
    }
};

Insider.request.post({
    url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
    headers: {
        'Content-Type': 'application/json'
    },
    data: Insider.fns.stringify(payload),
    parse: true,
    success: (response) => {
        let categories = [];

        response.data?.events?.confirmation_page_view?.forEach(event => {
            categories = categories.concat(event.ta);
        });
          
        const purchasedProductCategories = [...new Set(categories)];

        Insider.storage.localStorage.set({
            name: categoryStorageName,
            value: purchasedProductCategories,
            expires: 30
        });

        Insider.campaign.info.show(variationId);
    },
    error: (error) => {
        Insider.logger.log(error);
    }
});
/* OPT-159417 END */