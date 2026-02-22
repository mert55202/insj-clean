/* OPT-101165 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 1848 : 1847;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var mainWrapper = '.ins-preview-wrapper-' + variationId + ' .ins-web-smart-recommender-main-wrapper';
var eventToListen = isMobile ? 'touchend' : 'click';

Insider.eventManager.once(eventToListen + '.addToCartIcon-' + variationId, mainWrapper + ' .ins-add-to-cart-text-button',
    function (event) {
        setTimeout(function () {
            Insider.dom(event.target).children('.ins-add-to-bag-icon')
                .attr('src', '/static/images/svgs/shoppingbag-active.svg');
        }, 1500);
    });

true;
/* OPT-101165 END */