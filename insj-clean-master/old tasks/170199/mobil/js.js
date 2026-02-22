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
var wrapper = '.ins-preview-wrapper-' + camp.id;
var enums = {
    selectors: {
        closeButton: wrapper + ' .ins-wheel-of-fortune-close-button',
        spinButton: '.ins-spin-button',
        checkbox: ' .ins-checkbox-default',
        dynamicInput: ' .ins-dynamic-input',
        validation: '.ins-validation-error',
    }
};
var that = {};

that.construct = function() {
    setCouponStatus(true); // helper

    if (camp.id !== 0) {
        Insider.__external.wheelOfFortuneConfig = {
            tour: 7,
            speed: 3
        };
        that.setCloseButtonPosition();
        that.clearRotation();
        that.checkCopyButton();
        that.setEvents();
    } else {
        that.setSelectableSlices();
    }
    that.manageEmailCollection();
    that.setRightToLeftContent();
    that.preventScroll();
};

that.collectEmailStatus = #{{Collect E-mail}};

that.setCloseButtonPosition = function () {
    if (!that.isIPhoneXOrHigher()) {
        return;
    }

    var urlBarHeight = 40;

    Insider.dom(enums.selectors.closeButton).css('top', urlBarHeight);
};

that.isIPhoneXOrHigher = function () {
    var iPhoneXHeight = 630;

    return window.navigator
        && window.navigator.platform
        && /iP(ad|hone|od)/.test(window.navigator.platform)
        && window.innerHeight >= iPhoneXHeight;
};

that.manageEmailCollection = function () {
    if (!that.collectEmailStatus) {
        Insider.dom('#ins-question-group-form').addClass('ins-disable-collect-email');
        Insider.dom('#ins-dynamic-input-1545222171109').attr('data-required-question', 'false');
    }
};

that.preventScroll = function () {
    Insider.dom('body').addClass('insider-prevent-scroll');

    Insider.eventManager.once('info:campaign:closed:' + camp.id + '.wof', function () {
        Insider.dom('body').removeClass('insider-prevent-scroll');
    });
};

that.setSelectableSlices = function () {
    var sliceCount = Number('#{{Wheel Slice}}');
    var sliceCont = Insider.dom('.ins-inner-slice');
    for (var i= 0; i<sliceCount ;i++) {
        sliceCont.eq(i).addClass('ins-selectable-element ins-element-wrap ins-element-sub-frame');
        Insider.dom('.ins-inner-slice-text', sliceCont)
            .eq(i)
            .addClass('ins-selectable-element ins-element-wrap element-text');
    }
};

that.clearRotation = function () {
    Insider.dom('.insWheelWrapper').attr('style','');
    Insider.dom('.insWheelWrapper').addClass('wheel-clear-rotation');
};

that.checkCopyButton = function () {
    if (typeof InsClipboard === 'undefined') {
        Insider.request.script({
            src: Insider.__external.EITRI_URL + 'clipboard.min.js',
            success: that.setCopyButton,
        });
    } else {
        that.setCopyButton();
    }
};

that.setCopyButton = function() {
    Insider.eventManager.dispatch(
        'setCopyButton' + camp.id,
        '.ins-element-copy-to-clipboard-button'
    );
};

that.triggerCoupon = function () {
    if (that.isCouponExists()) {
        return that.useCoupon();
    }

    return that.getCoupon();
};

that.useCoupon = function() {
    var couponCode = that.isCouponExists() ? Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true) : '';
    if (couponCode) {
        var couponCont = Insider.dom(wrapper + ' .ins-copy-to-clipboard');
        couponCont.html(couponCont.html().replace('@COUPONCODE', couponCode));
        Insider.dom(wrapper + ' .ins-element-copy-to-clipboard-button').attr('data-clipboard-text', couponCode);
        
        /* ZEN-121176 START */
        setTimeout(function() {
            var userId = Insider.getUserId();
            var time = Insider.dateHelper.now();
            var locale = Insider.systemRules.call('getLocale');
            var payLoad = {
                event: 'user',
                custom_attributes: {
                    coupon_code: couponCode
                }
            };
            var defaultPayload = {
                version: '1.0',
                partner_name: Insider.partner.name,
                user_id: userId,
                date: time,
                locale: locale,
                event: payLoad.event,
                event_type: payLoad.typeEvent,
                attributes: payLoad.data
            };
            
            var data = Insider.fns.assign(defaultPayload, payLoad);
            
            Insider.request.post({
                url: 'https://hit.api.useinsider.com/hit',
                type: 'POST',
                data: JSON.stringify(data)
            });
            
            Insider.track('events', [{
                event_name: 'lead_submitted',
                timestamp: (((Insider.dateHelper.getISODateWithoutUTC() || '').split('.') || [])[0] || '') + 'Z',
                event_params: {
                    campaign_id: camp.id,
                    custom: {
                        coupon_code: couponCode
                    }
                }
            }]);
        }, 1500);
        /* ZEN-121176 END */
    }
};

that.getCoupon = function() {
    Insider.eventManager.dispatch('getCoupon' + camp.id, that.useCoupon);
};

that.getDeviceHeight = function () {
    return Insider.dom(window).height();
};

that.setEvents = function() {
    var $emailInput = Insider.dom('#ins-option-input-1505891501822');
    var preventLandscapeVariable = Insider.dom('.ins-prevent-landscape-variable').data('value');

    that.deviceHeight = that.getDeviceHeight();

    Insider.eventManager.on('insValidationSuccess' + camp.id, function() {
        that.triggerCoupon();
    });

    Insider.eventManager
        .off('click.insCouponCopyToClipboard', wrapper + ' .ins-element-copy-to-clipboard-button')
        .on('click.insCouponCopyToClipboard', wrapper + ' .ins-element-copy-to-clipboard-button', function () {
        if (camp.id !== 0) {
            Insider.dom('.ins-editable', this).text('#{{After Click Text}}');
            Insider.dom(this)
                .closest('.ins-coupon-button').attr('style', 'background-color: #515252 !important;');
        }
    });

    Insider.eventManager.on('resize', window, function () {
        setTimeout (function () {
            if ((that.deviceHeight > that.getDeviceHeight()) && /Android/i.test(navigator.userAgent) && $emailInput.is(':focus')) {
                $emailInput.closest('.ins-preview-wrapper').removeClass('insFocusInActivate').addClass('insFocusActivate');
            } else {
                $emailInput.closest('.ins-preview-wrapper').removeClass('insFocusActivate').addClass('insFocusInActivate');
            }
        }, 1000);
    });

    Insider.eventManager.on('orientationchange', window, function () {
        var overlayElement = Insider.dom('#ins-frameless-overlay');

        setTimeout(function () {
            if (window.innerWidth > window.innerHeight && preventLandscapeVariable === 'none') {
                overlayElement.css('display', 'none');
            } else {
                overlayElement.css('display', 'block');
            }
        }, 500);
    });

    Insider.eventManager.once('click.spinButton:' + camp.id, enums.selectors.spinButton, function () {
        if (!Insider.dom(enums.selectors.validation).exists()) {
            Insider.dom(wrapper + enums.selectors.checkbox + ', ' +
                wrapper + enums.selectors.dynamicInput).attr('disabled', 'disabled');
        }
    });
};

that.isCouponExists = function() {
    return Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true) !== null;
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

that.setRightToLeftContent = function () {
    if (rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1) {
        var wrapper = '.ins-preview-wrapper-' + camp.id;

        Insider.dom(wrapper).attr('dir', 'ltr');
        Insider.dom(wrapper).find('.ins-slider').css({ left: '-300px', position: 'relative' }).attr('dir', 'rtl');
        Insider.dom(wrapper).find('.ins-adaptive-question').attr('dir', 'ltr');
    }
};

that.construct();

/* OPT-130531 START */
var sideCouponBuilderId = 2995;
var sideCouponVariationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(sideCouponBuilderId));
var mainWrapper = '.ins-preview-wrapper-' + camp.id;
var closeButtonSelector = '.ins-preview-wrapper-' + camp.id + ' .ins-element-close-button';
var overlaySelector = '[data-camp-id="' + camp.id + '"]#ins-frameless-overlay';

Insider.fns.onElementLoaded(mainWrapper, function () {
    Insider.eventManager.off('touchend.close' + camp.id, closeButtonSelector);

    Insider.eventManager.once('touchend.close:wheel:of:fortune:' + camp.id, closeButtonSelector,
        function (event) {
            event.preventDefault();
            Insider.dom('body').removeClass('insider-prevent-scroll');

            Insider.dom(mainWrapper + ', ' + overlaySelector).remove();

            Insider.campaign.info.storeCloseLog(camp.id);

            if (Insider.storage.localStorage.get('sp-info-c-' + camp.id)) {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(sideCouponVariationId);
            }
        });
}).listen();
/* OPT-130531 END */

/* ZEN-139129 START */
Insider.eventManager.on(`insValidationSuccess${ camp.id }`, () => {
    const couponValue = '50K mua Online sản phẩm Samsung đơn từ 1.000.000Đ';
    const mainWrapper = `.ins-preview-wrapper-${ camp.id }`;
    const userName = Insider.dom(`${ mainWrapper } input[input-type="na"]`).val() || '';
    let userPhone = Insider.dom(`${ mainWrapper } input[type="tel"]`).val() || '';
    const userEmail = Insider.dom(`${ mainWrapper } input[type="email"]`).val() || '';

    window.insider_object = window.insider_object || {};
    window.insider_object.user = window.insider_object.user || {};
    window.insider_object.user.gdpr_optin = true;

    if (userPhone !== '') {
        if (userPhone[0] === '0') {
            userPhone = userPhone.replace('0', '+84');
        } else if (userPhone.slice(0, 2) === '84') {
            userPhone = `+${ userPhone }`;
        } else {
            userPhone = `+84${ userPhone }`;
        }
        window.insider_object.user.phone_number = userPhone;
        window.insider_object.user.sms_optin = true;
    }

    if (userEmail !== '') {
        window.insider_object.user.email = userEmail;
        window.insider_object.user.email_optin = true;
    }

    if (userName !== '') {
        window.insider_object.user.name = userName;
    }

    window.insider_object.user.custom = window.insider_object.user.custom || {};
    window.insider_object.user.custom.wheel_coupon_value = couponValue;
    
    if (!window.insWheelDataCollect) {
        window.insWheelDataCollect = true;
        Insider.initializeHitAPI();
    }

    setTimeout(() => {
        Insider.track('events', [{
            event_name: 'wheel_coupon_received',
            timestamp: `${ ((Insider.dateHelper.getISODateWithoutUTC() || '').split('.') || [])[0] || '' }Z`,
            event_params: {
                campaign_id: camp.id,
                custom: {
                    coupon_code: String(Insider.storage.get(`sp-info-c-${ camp.id }`, 'localStorage', true) || ''),
                    coupon_value: couponValue
                }
            }
        }]);
        
        const userId = Insider.getUserId();
        const time = Insider.dateHelper.now();
        const locale = Insider.systemRules.call('getLocale');
        const payLoad = {
            event: 'user',
            custom_attributes: {
                wheel_coupon_code: String(Insider.storage.get(`sp-info-c-${ camp.id }`, 'localStorage', true) || '')
            }
        };
        const defaultPayload = {
            version: '1.0',
            partner_name: Insider.partner.name,
            user_id: userId,
            date: time,
            locale,
            event: payLoad.event,
            event_type: payLoad.typeEvent,
            attributes: payLoad.data
        };
        
        const data = Insider.fns.assign(defaultPayload, payLoad);
        
        Insider.request.post({
            url: 'https://hit.api.useinsider.com/hit',
            type: 'POST',
            data: JSON.stringify(data)
        });
    }, 3500);
    
    Insider.dom('[class*=ins-custom-close-button]').remove();
});
/* ZEN-139129 END */

/* ZEN-164038 START */
const campWrapper = `.ins-preview-wrapper-${ camp.id }`;
/* OPT-170199 START */
const customPhoneInput = `${ campWrapper } .ins-custom-phone-input`;

Insider.eventManager.once(`input.custom:phone:change:${ camp.id }`, customPhoneInput, (event) => {
    const phoneNumber = Insider.dom(event.currentTarget).val();
    const $phoneElement = Insider.dom(`${ campWrapper } input[type="tel"]`);
    const $customElement = Insider.dom(event.currentTarget);

    if (phoneNumber[0] === '0' && phoneNumber.length > 10) {
        $phoneElement.val(phoneNumber.slice(1, 10));
        $customElement.val(phoneNumber.slice(0, 10));
    } else if (phoneNumber[0] === '0' && phoneNumber.length === 10) {
        $phoneElement.val(phoneNumber.slice(1, 10));
    } else if (phoneNumber[0] !== '0' && phoneNumber.length > 9) {
        $phoneElement.val(phoneNumber.slice(0, 9));
        $customElement.val(phoneNumber.slice(0, 9));
    } else {
        $phoneElement.val(phoneNumber);
    }
    /* OPT-170199 END */

});
/* ZEN-164038 END */