// Helpers - start
function setCouponStatus(status) {
    var $couponButton = Insider.dom('.ins-element-copy-to-clipboard-button');
    var hasCoupon = status
        || '#{{Show Coupon Code}}' === 'block'
        || '#{{Coupon Code}}' === 'block'
        || '#{{Coupon}}' === 'true'
        || '#{{Coupon}}' === 'block'
        || $couponButton.closest('.ins-add-element-area').exists();

    $couponButton.attr('data-coupon-status', hasCoupon);
}
// Helpers - end
var construct = function() {
    checkCouponPage();
    isRightToLeftLanguage();
    checkCopyButton();
    setCouponStatus(); // helper
    setOptinTextStyle(); /* OPT-125113 */
};

var checkCouponPage = function() {
    if ('#{{Show Coupon Code}}' === 'block') {
        Insider.dom('.thank-you-text-container').remove();
        setEvents();
    } else {
        Insider.dom('.thank-you-coupon-container').remove();
    }
};

var rightToLeftLangList = [
    'ar_AE',
    'ar_AR',
    'ar_EG',
    'ar_ME',
    'ar_SA',
    'fa_FA',
    'ur_UR'
];

var isRightToLeftLanguage = function() {
    if (rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1) {
        Insider.dom('#ins-lead-collection-popup-with-image-adaptive').addClass('ins-arabic');
    }
};

var checkCopyButton = function () {
    if (typeof InsClipboard === 'undefined') {
        Insider.request.script({
            src: Insider.__external.EITRI_URL + 'clipboard.min.js',
            success: setCopyButton,
        });
    } else {
        setCopyButton();
    }
};

var setCopyButton = function () {
    Insider.eventManager.dispatch('setCopyButton' + camp.id, '.ins-element-copy-to-clipboard-button');
};

var getCouponCode = function() {
    var couponCode = isCouponExists()
        ? Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true)
        : '';

    if (couponCode) {
        var couponCont = Insider.dom('.ins-copy-to-clipboard');

        couponCont.html(couponCont.html().replace('@COUPONCODE', couponCode));
        Insider.dom('.ins-element-copy-to-clipboard-button').attr('data-clipboard-text', couponCode);
    }
};

var setEvents = function() {
    Insider.eventManager.on('insValidationSuccess' + camp.id, function () {
        if (!isCouponExists()) {
            Insider.eventManager.dispatch('getCoupon' + camp.id, getCouponCode);
        } else {
            getCouponCode();
        }
    });

    Insider.eventManager
        .off('click.insCouponCopyToClipboard', '.ins-element-copy-to-clipboard-button')
        .on('click.insCouponCopyToClipboard', '.ins-element-copy-to-clipboard-button', function () {
            if (camp.id !== 0) {
                Insider.dom('.ins-editable', this).text('#{{After Click Text}}');
                Insider.dom(this).closest('.ins-coupon-button').attr('style', 'background-color: #515252 !important;');
            }
        });
};

var isCouponExists = function() {
    return Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true) !== null;
};

/* OPT-125113 START */
const setOptinTextStyle = () => {
    Insider.dom('.ins-element-link:last').css({
        'font-size': '9px',
        'line-height': 'normal'
    });
};
/* OPT-125113 END */

construct();

Insider.eventManager.on('framelessInited' + camp.id, function () {
    construct();
});




























