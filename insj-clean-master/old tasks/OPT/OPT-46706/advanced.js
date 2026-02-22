this.construct = function () {
    if (camp.id !== 0) {
        spApi.wheelOfFortuneConfig = {
            tour: 7,
            speed: 3
        };
        this.setuserEmail();
        this.clearRotation();
        this.checkCopyButton();
        this.setEvents();
    } else {
        this.setSelectableSlices();
    }

    this.setWinnerSlice();
    this.manageEmailCollection();
    this.setRightToLeftContent();
};

this.collectEmailStatus = #{ { Collect E - mail } };
this.winnerIndex = 0;

this.manageEmailCollection = function () {
    if (!this.collectEmailStatus) {
        sQuery('#ins-question-group-form').addClass('ins-disable-collect-email');
        sQuery('#ins-dynamic-input-1545222171109').attr('data-required-question', 'false');
    }
};

this.setuserEmail = function () {
    var email = (JSON.parse(sQuery.cookie('insUserData')) || '').email || (JSON.parse(spApi.localStorageGet('insUserData')) || '').email || '';
    if (email) {
        sQuery('.ins-adaptive-email input[type=email]').val(email);
    }
};

this.setSelectableSlices = function () {
    var sliceCount = Number('#{{Wheel Slice}}');
    var sliceCont = sQuery('.ins-inner-slice');

    for (var i = 0; i < sliceCount; i++) {
        sliceCont.eq(i).addClass('ins-selectable-element ins-element-wrap ins-element-sub-frame');
        sQuery('.ins-inner-slice-text', sliceCont).eq(i).addClass('ins-selectable-element ins-element-wrap element-text');
    }
};

/* OPT-46706 START */
this.setWinnerSlice = function () {
    var sliceCount = Number('#{{Wheel Slice}}');
    this.winnerIndex = Math.floor(Math.random() * Math.floor(sliceCount));

    Insider.dom('.ins-wheel-winner-slice').removeClass('ins-wheel-winner-slice');
    Insider.dom('.ins-wheel-slice:eq(' + this.winnerIndex + ')').find('.ins-inner-slice').addClass('ins-wheel-winner-slice');
}

this.getWinnerUrl = function () {
    var urls = ['https://www.milliyet.com.tr/gundem/', 'https://uzmanpara.milliyet.com.tr/',
        'https://www.milliyet.com.tr/skorer/', 'https://www.milliyet.com.tr/molatik/',
        'https://www.milliyet.com.tr/pembenar/', 'https://www.milliyet.com.tr/magazin/'];

    return urls[this.winnerIndex];
}
/* OPT-46706 END */

this.clearRotation = function () {
    sQuery('.insWheelWrapper').attr('style', '');
    sQuery('.insWheelWrapper').addClass('wheel-clear-rotation');
};

this.checkCopyButton = function () {
    if (typeof InsClipboard === 'undefined') {
        spApi.loadScript(spApi.staticUrl + 'js/clipboard.min.js', this.setCopyButton);
    } else {
        this.setCopyButton();
    }
};

this.setCopyButton = function () {
    if (!sQuery('.ins-element-copy-to-clipboard-button').hasClass('ins-show-assistant')) {
        sQuery(document).trigger('setCopyButton' + camp.id, '.ins-element-copy-to-clipboard-button');
    }
};

this.triggerCoupon = function () {
    if (this.isCouponExists()) {
        return this.useCoupon();
    }

    return this.getCoupon();
};

this.useCoupon = function () {
    var couponCode = this.isCouponExists() ? spApi.storageData('sp-info-c-' + camp.id) : '';
    if (couponCode) {
        var couponCont = sQuery('.ins-copy-to-clipboard');
        couponCont.html(couponCont.html().replace('@COUPONCODE', couponCode));
        sQuery('.ins-element-copy-to-clipboard-button').attr('data-clipboard-text', couponCode)
    }
};

this.getCoupon = function () {
    sQuery(document).trigger('getCoupon' + camp.id, this.useCoupon);
};

this.getDeviceHeight = function () {
    return sQuery(window).height();
};

this.setEvents = function () {
    var that = this;
    var $emailInput = sQuery('#ins-option-input-1505891501822');
    var preventLandscapeVariable = sQuery('.ins-prevent-landscape-variable').data('value');

    that.deviceHeight = that.getDeviceHeight();

    sQuery(document).on('insValidationSuccess' + camp.id, function () {
        debugger;
        window.location.assign(that.getWinnerUrl());
        that.triggerCoupon();
    });

    sQuery('.ins-element-copy-to-clipboard-button').on('click', function () {
        if (camp.id !== 0) {
            sQuery('.ins-editable', this).text('#{{After Click Text}}');
            sQuery(this).closest('.ins-coupon-button').attr('style', 'background-color: #515252 !important;');
        }
    });

    sQuery(window).resize(function () {
        setTimeout(function () {
            if ((that.deviceHeight > that.getDeviceHeight()) && /Android/i.test(navigator.userAgent) && $emailInput.is(':focus')) {
                $emailInput.closest('.ins-preview-wrapper').removeClass('insFocusInActivate').addClass('insFocusActivate');
            } else {
                $emailInput.closest('.ins-preview-wrapper').removeClass('insFocusActivate').addClass('insFocusInActivate');
            }
        }, 1000);
    });

    sQuery(window).on('orientationchange', function () {
        var overlayElement = sQuery('#ins-frameless-overlay');

        setTimeout(function () {
            if (window.innerWidth > window.innerHeight && preventLandscapeVariable === 'none') {
                overlayElement.css('display', 'none');
            } else {
                overlayElement.css('display', 'block');
            }
        }, 500);
    });
};

this.isCouponExists = function () {
    return spApi.storageData('sp-info-c-' + camp.id) !== null;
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

this.setRightToLeftContent = function () {
    if (rightToLeftLangList.indexOf(spApi.getLang()) > -1) {
        var wrapper = '.ins-preview-wrapper-' + camp.id;

        sQuery(wrapper).attr('dir', 'ltr');
        sQuery(wrapper).find('.ins-slider').css({ left: '-300px', position: 'relative' }).attr('dir', 'rtl');
        sQuery(wrapper).find('.ins-adaptive-question').attr('dir', 'ltr');
    }
};

this.construct();