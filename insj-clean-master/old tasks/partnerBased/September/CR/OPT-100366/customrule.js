/* OPT-100366 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 160 : 155;
var variationId = Insider.campaign.userSegmentSegment.getActiveVariationByBuilderId(builderId);
var eventName = isMobile ? 'touchend' : 'click';

Insider.eventManager.once( eventName + '.disable:button:' + variationId, '.swatch-element', function (event) {
    if (Insider.dom(event.target).parents('.swatch-element').find('[disabled]').exists()) {
        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.info.show(variationId);
    }
});

false;
/* OPT-100366 END */