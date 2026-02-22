/* OPT-137416 START */
var builderId = 153;
var variationId = Insider.campaign.userSegment.segments[builderId];
var storageName = 'ins-is-cart-count-updated-' + variationId;
var isCartCountUpdatedThisSession = Insider.storage.session.get(storageName);
var previewWrapper = '.ins-preview-wrapper-' + variationId;

Insider.eventManager.once('cart:count:update.cart:listener', function () {
    var cartCount = Insider.systemRules.call('getCartCount');

    if ((cartCount > 0 || isCartCountUpdatedThisSession) && !Insider.dom(previewWrapper).exists()) {
        Insider.campaign.info.show(variationId);
    }

    setTimeout(function () {
        Insider.dom(previewWrapper + ' .ins-floating-cart-button-count').text(cartCount);
    }, 250);

    !isCartCountUpdatedThisSession && Insider.storage.session.set({
        name: storageName,
        value: true
    });
});

isCartCountUpdatedThisSession;
/* OPT-137416 END */