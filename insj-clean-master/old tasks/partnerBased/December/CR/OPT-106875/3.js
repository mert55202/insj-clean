var builderId = 124;
var variationId = Insider.campaign.userSegment.segments[builderId];
var isInited = false; /* OPT-106875 */

Insider.eventManager.once('click.ins:show:eureka:' + variationId, '.gnav-header-formatter__search', function () {
    /* OPT-106875 START */
    setTimeout(function () {
        if (isInited && !Insider.dom('.ins-content-wrapper-' + variationId + ':visible').exists()) {
            Insider.eventManager.dispatch('framelessInited' + variationId);
        } else if (!isInited) {
            Insider.campaign.info.show(variationId);
            isInited = true;
        }
    }, 1500);
    /* OPT-106875 END */
});

false;