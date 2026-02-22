/* OPT-106579 START */
var couponCodeStorageName = 'ins-coupon-code-opt-106579';
var attributeName = 'data-clipboard-text';

Insider.eventManager.once('click.copy:coupon:assistant:button:106579', '#ins-assist-copy', function (event) {
    Insider.storage.session.set({
        name: couponCodeStorageName,
        value: Insider.dom(event.target).attr(attributeName)
    });
});

Insider.eventManager.once('click.copy:coupon:button:106579', '.ins-element-copy-to-clipboard-button', function (event) {
    var couponCodeText = Insider.dom(event.target).attr(attributeName);

    Insider.storage.session.set({
        name: couponCodeStorageName,
        value: couponCodeText ? couponCodeText
            : Insider.dom(event.target).parents('.ins-element-copy-to-clipboard-button').attr(attributeName)
    });
});

if (Insider.systemRules.call('isOnCouponPage') && Insider.fns.hasParameter('odeme')) {
    setTimeout(function () {
        Insider.dom('#giftcode').val(Insider.storage.session.get(couponCodeStorageName) || '');

        Insider.storage.session.remove(couponCodeStorageName);
    }, 10);
}
/* OPT-106579 END */