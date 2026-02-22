Insider.dateHelper.getISODateWithoutUTC(Insider.storage.localStorage.get('ins-userDateV').pop()); /* OPT-130967 */
/* OPT-129918 START */
var eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';
var $mainWrapper = Insider.dom(selectors.mainWrapper);
var $previewWrapper = Insider.dom('.ins-preview-wrapper-' + camp.id);
var productCount = Insider.dom(selectors.mainWrapper).find('.ins-inline-versus-box-item').length;

Insider.eventManager.once(eventType + '.close:button:' + camp.id, '.ins-close-button', function () {
    $mainWrapper.remove();

    Insider.campaign.info.storeCloseLog(camp.id);
});

if (productCount === 1) {
    $previewWrapper.css('width', '400px', 'important');
    $mainWrapper.find('.ins-inline-versus-body').addClass('ins-width-100')
} else if (productCount === 2) {
    $previewWrapper.css('width', '700px', 'important');
    $mainWrapper.find('.ins-inline-versus-body').addClass('ins-width-100')
}
/* OPT-129918 END */