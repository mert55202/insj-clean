/* OPT-110951 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 926 : 925;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

/* OPT-111750 START */
Insider.eventManager.once('DOMSubtreeModified.cart:product:' + variationId, '.c-product-tile-horizontal__inner',
    Insider.fns.debounce(function () {
        if (typeof Insider.__external.changeLocationConfig === 'function') {
            Insider.__external.changeLocationConfig({
                builderId: builderId,
                selectedElement: '#cq_recomm_slot-d2eb2fb0a4c19bea8461990b68',
                insertAction: 'before'
            });
        } else {
            Insider.logger.log('Insider.__external.changeLocationConfig is not a function');
        }

        Insider.campaign.info.show(variationId);
    }, 1000));

if (isMobile) {
    Insider.eventManager.once('resize.ins:set:campaign:' + variationId, window, Insider.fns.debounce(function () {
        Insider.dom('.ins-preview-wrapper.ins-preview-wrapper-' + variationId).remove();

        Insider.campaign.info.show(variationId);
    }, 500));
}
/* OPT-111750 END */
true;
/* OPT-110951 END */