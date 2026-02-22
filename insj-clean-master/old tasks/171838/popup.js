//toast design
setTimeout(() => {
    customInsider.initializeCampaign({
        targetingInfo: {
            custEntrNo: insider_object.user.custom.entr_no ?? '0000',
            hldrCustNo: insider_object.user.custom.cust_no ?? '000',
            channelCode: "391210",
            recoArea: "421041",
            recoLocate: "422093",
            targetCampaignId: "54270",
            builderId: 2910, /* OPT-171838 */
        },
        designOptions: {
            campaignType: "popup",
            useDimmedBackground: true
        },
        ctaText: 'CTA placeHolder', /* OPT-171838 */
        triggerOptions: {
            triggerType: "pageLoad"
        },
        customOptions: {
            
         },
        buttonOptions: [
            {
                label: "오늘하루 보지않기",
                action: "close_for_today"
            },
            {
                label: "닫기",
                action: "close"
            }
        ],
        testFlightMode: true
    });
}, 1000);
