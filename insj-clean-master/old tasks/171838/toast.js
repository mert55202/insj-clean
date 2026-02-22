//toast design
customInsider.initializeCampaign({
    targetingInfo: {
        custEntrNo: insider_object.user.entr_no ?? '500014317211',
        hldrCustNo: insider_object.user.cust_no ?? '4006425477',
        channelCode: "391210",
        recoArea: "421041",
        recoLocate: "422093",
        targetCampaignId: "54270",
      	builderId: 2914,
    },
    designOptions: {
        campaignType: "toast",
        useDimmedBackground: true
    },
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
