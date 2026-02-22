customInsider.initializeCampaign({
    targetingInfo: {
        custEntrNo: insider_object.user.custom.entr_no ?? '0000',
        hldrCustNo: insider_object.user.custom.cust_no ?? '0000',
        channelCode: "391210",
        recoArea: "421040",
        recoLocate: "422090",
        targetCampaignId: "57648",
        targetBuilderId: "3502" //아이디 넘버 추가
    },
    designOptions: {
        campaignType: "toast",
        useDimmedBackground: true
    },
    triggerOptions: {
        triggerType: "pageLoad"
    },
    customOptions: {
      bannerImageUrl: 'https://web-image.useinsider.com/upluscokrprd/defaultImageLibrary/mplan_toast-1737608082.png'
     },
    buttonOptions: [
        {
            label: "오늘 하루 보지않기",
            action: "close_for_today"
        },
        {
            label: "닫기",
            action: "close"
        }
    ],
    testFlightMode: false
});

1==1;