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

construct();

Insider.eventManager.on('framelessInited' + camp.id, function () {
    construct();
});

/* OPT-107264 START */
const genderSelector = '.ins-gender-select';
const platformSelector = '.ins-platform-select';
const genderSelectInput = '#ins-dynamic-input-1670506601512';
const platformSelectInput = '#ins-dynamic-input-1670506876919';
const errorClass = 'ins-validation-error';

Insider.eventManager.once('change.gender:select:change:107264', genderSelector, function () {
    const selectedGender = Insider.dom(genderSelector + ' option:selected').text();

    Insider.dom(genderSelectInput).attr('value', selectedGender);
});

Insider.eventManager.once('change.platform:select:change:107264', platformSelector, function () {
    const selectedPlatform = Insider.dom(platformSelector + ' option:selected').text();

    Insider.dom(platformSelectInput).attr('value', selectedPlatform);
});

Insider.eventManager.once('click.ins:submit:attempt:107264', '#button-1543161743946', function () {
    !Insider.dom(genderSelectInput).attr('value') ? Insider.dom(genderSelector).addClass(errorClass) :
        Insider.dom(genderSelector).removeClass(errorClass);

    !Insider.dom(platformSelectInput).attr('value') ? Insider.dom(platformSelector).addClass(errorClass) :
        Insider.dom(platformSelector).removeClass(errorClass);
});

Insider.dom('.ins-preview-wrapper-4602').css('z-index', '21474836469', 'important');
/* OPT-107264 END */

