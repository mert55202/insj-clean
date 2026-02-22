/* ZEN-100066 START */
const builderId = Insider.fns.hasParameter('/ie') ? 1343 : 1342; /* OPT-120904 */
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const isControlGroup = Insider.campaign.isControlGroup(variationId);
const couponCode = 'CRMDONTLEAVE10';
const couponCodeButton = '.basket_total__summary_promo_code .Apply_Promo_code';
const promoCode = '.basket_total__summary_promo_code .Promo_code'; /* OPT-120904 */
const couponStorage = `ins-coupon-applied-${ variationId }`;
const isCouponApplied = Insider.storage.localStorage.get(couponStorage) || false;
const isPopupClicked = (Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || '').joined || false;

if (variationId && !isControlGroup && isPopupClicked && Insider.systemRules.call('isOnCartPage') && !isCouponApplied) {
    Insider.fns.onElementLoaded(promoCode, () => { /* OPT-120904 */
        setTimeout(function () {
            Insider.dom(promoCode).addClass(`ins-coupon-code-${ variationId }`)
                .val(couponCode);

            Insider.eventManager.once(`click.action:coupon:${ variationId }`, couponCodeButton, function () {
                Insider.storage.localStorage.set({
                    name: couponStorage,
                    value: true,
                    expires: 30
                });
            });

            Insider.dom(couponCodeButton).click();
        }, 500);
    }).listen(); /* OPT-120904 */
}

true; /* OPT-120904 */
/* ZEN-100066 END */


/* ZEN-100066 START */
const isDesktop = Insider.browser.isDesktop();
const builderId = 1298;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const isControlGroup = Insider.campaign.isControlGroup(variationId);
const couponCode = 'CRMDONTLEAVE10';
const couponCodeButton = '.basket_total__summary_promo_code .Apply_Promo_code';
const couponStorage = `ins-coupon-applied-${ variationId }`;
const isCouponApplied = Insider.storage.localStorage.get(couponStorage) || false;
const isPopupClicked = (Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || '').joined || false;

if (!isControlGroup) {
    if (isDesktop) {
        Insider.eventManager.once(`mouseout.exit:intent:${ variationId }`, window, function (event) {
            debugger;
            if (!event.toElement && !event.relatedTarget && event.clientY <= 0) {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

                Insider.systemRules.call('isOnMainPage') && Insider.campaign.info.show(variationId);
            }
        });
    } else {
        const onFastScroll = (callback) => {
            let lastOffset = Insider.dom(window).scrollTop();
            let lastDate = new Date().getTime();
            const listeningScrollDirection = 'Up';
            let isRun = false;
            const scrollEvent = 'scroll.ins-';

            Insider.eventManager.once(scrollEvent, window, function (event) {
                const delayInMs = event.timeStamp - lastDate;
                const offset = event.target.scrollingElement.scrollTop - lastOffset;
                const speedPerMs = offset / delayInMs;

                if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                    isRun = true;
                    Insider.eventManager.off(scrollEvent);
                    callback();
                }
                lastDate = event.timeStamp;
                lastOffset = event.target.scrollingElement.scrollTop;
            });
        };

        onFastScroll(function () {
            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

            Insider.systemRules.call('isOnMainPage') && Insider.campaign.info.show(variationId);
        });
    }

    if (isPopupClicked && Insider.systemRules.call('isOnCartPage') && !isCouponApplied) {
        setTimeout(function () {
            Insider.dom('.basket_total__summary_promo_code .Promo_code').addClass(`ins-coupon-code-${ variationId }`)
                .val(couponCode);

            Insider.eventManager.once(`click.action:coupon:${ variationId }`, couponCodeButton, function () {
                Insider.storage.localStorage.set({
                    name: couponStorage,
                    value: true,
                    expires: 30
                });
            });

            Insider.dom(couponCodeButton).click();
        }, 500);
    }
}

false;
/* ZEN-100066 END */


{
    "geoId": "FU",
    "city": "Fujairah",
    "region": "",
    "regionId": "",
    "country": "AE",
    "cName": "United Arab Emirates",
    "request": "129f2381f95077ca4f54a9da41cc8689",
    "latitude": "8c640ac857081ad18eefde1133413dd2",
    "longitude": "00e3549f9db320845b8b4da2de2286ef"
}