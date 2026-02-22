/* OPT--65587 START */
var builderId = 0;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var goals = {
    heroBannerClick: 526,
    partnerBannerClick: 527,
    exploreNowClick: 528,
    bundleCardFree: 529,
    bundleCardRM18: 530,
    bundleCardRM3: 531,
    bundleCardRM2: 533
};
var locale = Insider.systemRules.call('getLocale');
var ctaText = {
    watchFree: locale === 'ms_MY' ? 'tonton secara percuma' : 'watch for free',
    getItNow: locale === 'ms_MY' ? 'dapatkan sekarang' : 'get it now',
    subscribeNow: locale === 'ms_MY' ? 'langgan sekarang' : 'subscribe now',
};

if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
    Insider.eventManager.once('mousedown.ins:hero:banner:click:' + variationId, '.herobanner-wrapper:eq(0)',
        function (event) {
            if (event.button === 0) {
                Insider.__external.sendCustomGoal(builderId, goals.heroBannerClick, true);
            }
        });

    Insider.eventManager.once('mousedown.ins:partner:banner:click:' + variationId, '.herobanner-wrapper:eq(1)',
        function (event) {
            if (event.button === 0) {
                Insider.__external.sendCustomGoal(builderId, goals.partnerBannerClick, true);
            }
        });

    Insider.eventManager.once('mousedown.ins:explore:now:button:click:' + variationId, 'a[id^="let-s-explore"]',
        function (event) {
            if (event.button === 0) {
                Insider.__external.sendCustomGoal(builderId, goals.exploreNowClick, true);
            }
        });

    Insider.eventManager.once('mousedown.ins:bundle:card:button:click:' + variationId, '.cmp-plan-card a',
        function (event) {
            var $ctaButton = Insider.dom(event.target);
            var id = $ctaButton.attr('id') || '';
            var buttonData = ($ctaButton.attr('data-hover') || '').toLowerCase();

            if (event.button === 0) {
                if (id.indexOf('watch-for-free') > -1 && buttonData.indexOf(ctaText.watchFree) > -1) {
                    Insider.__external.sendCustomGoal(builderId, goals.bundleCardFree, true);
                } else if (id.indexOf('watch-for-free') > -1 && buttonData.indexOf(ctaText.getItNow) > -1) {
                    Insider.__external.sendCustomGoal(builderId, goals.bundleCardRM3, true);
                } else if (id.indexOf('coming-soon') > -1 && buttonData.indexOf(ctaText.getItNow) > -1) {
                    Insider.__external.sendCustomGoal(builderId, goals.bundleCardRM2, true);
                } else if (buttonData.indexOf(ctaText.subscribeNow) > -1) {
                    Insider.__external.sendCustomGoal(builderId, goals.bundleCardRM18, true);
                }
            }
        });
}

true;
/* OPT--65587 END */