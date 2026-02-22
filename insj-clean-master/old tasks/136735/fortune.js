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

/* OPT-136735 START */
const winnerConfig = {
    winnerImage: 'https://image.useinsider.com/rangdong/defaultImageLibrary/image2-1695643971.png',
    winnerText: 'Rất tiếc không<br> trúng rồi',
};

const slicesConfig = {
    0: {
        sliceImage: 'https://image.useinsider.com/rangdong/defaultImageLibrary/image2-1695643971.png',
        sliceText: 'Rất tiếc không<br> trúng rồi',
        imageWidth: '35px',
        imageHeight: '35px',
        slicePositionBottom: '-42px',
        translatedeg: 270
    },
    1: {
        sliceImage: 'https://image.useinsider.com/rangdong/defaultImageLibrary/image3-1695643975.png',
        sliceText: '',
        imageWidth: '75px',
        imageHeight: '75px',
        slicePositionBottom: '-42px',
        translatedeg: 225
    },
    2: {
        sliceImage: 'https://image.useinsider.com/rangdong/defaultImageLibrary/image4-1695643979.png',
        sliceText: '',
        imageWidth: '75px',
        imageHeight: '75px',
        slicePositionBottom: '-42px',
        translatedeg: 180

    },
    3: {
        sliceImage: '',
        sliceText: 'Bóng LED Bulb  lưu điện A80.KC/9W',
        imageWidth: '45px',
        imageHeight: '45px',
        slicePositionBottom: '-68px',
        translatedeg: 90

    },
    4: {
        sliceImage: 'https://image.useinsider.com/rangdong/defaultImageLibrary/image6-1695644780.png',
        sliceText: '',
        imageWidth: '40px',
        imageHeight: '40px',
        slicePositionBottom: '-38px',
        translatedeg: 90

    },
    5: {
        sliceImage: '',
        sliceText: 'Đèn ngủ cảm biến ĐN02.LS',
        imageWidth: '45px',
        imageHeight: '45px',
        slicePositionBottom: '-64px',
        translatedeg: 81

    },
    6: {
        sliceImage: '',
        sliceText: 'Ổ cắm đa năng chống giật OC04 4C/5M/10A',
        imageWidth: '45px',
        imageHeight: '45px',
        slicePositionBottom: '-48px',
        translatedeg: 0

    },
    7: {
        sliceImage: 'https://image.useinsider.com/rangdong/defaultImageLibrary/image2-1695643971.png',
        sliceText: 'Rất tiếc không <br> trúng rồi',
        imageWidth: '35px',
        imageHeight: '35px',
        slicePositionBottom: '-50px',
        translatedeg: 315

    }
};

Insider.eventManager.once(`change.ins:dropdown:${ camp.id }`,
    `.ins-preview-wrapper-${ camp.id } #ins-dynamic-input-1695310059716`, () => {
        Insider.dom(`.ins-preview-wrapper-${ camp.id } #ins-editable-button-1543161743946`).click();
        setTimeout(() => {
            Insider.dom('.ins-notification-content').css('background-image',
                'url("https://image.useinsider.com/rangdong/defaultImageLibrary/image%20%282%29%20%281%29-1695817256.png")');
        }, 5000);
    });
/* OPT-136735 END */

// Helpers - end
var enums = {
    wrapper: '.ins-preview-wrapper-' + camp.id,
    selectors: {
        spinButton: '.ins-spin-button',
        checkbox: ' .ins-checkbox-default',
        dynamicInput: ' .ins-dynamic-input',
        validation: '.ins-validation-error',
    }
};

var construct = function () {
    setRightToLeftContent();
    setCouponStatus(true); // helper

    if (camp.id === 0) {
        setSelectableSlices();

        return;
    }

    Insider.__external.wheelOfFortuneConfig = {
        tour: 7,
        speed: 3,
    };

    clearRotation();
    checkCopyButton();
    setEvents();
    setSlices();
    setWinner();
};


var setSelectableSlices = function () {
    var sliceCount = Number('#{{Wheel Slice}}');
    var sliceCont = Insider.dom('.ins-inner-slice');

    for (var i = 0; i < sliceCount; i++) {
        sliceCont.eq(i).addClass('ins-selectable-element ins-element-wrap ins-element-sub-frame');
        Insider.dom('.ins-inner-slice-text', sliceCont).eq(i)
            .addClass('ins-selectable-element ins-element-wrap element-text');
    }
};

var clearRotation = function () {
    Insider.dom('.insWheelWrapper').attr('style', '');
    Insider.dom('.insWheelWrapper').addClass('wheel-clear-rotation');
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
    Insider.eventManager.dispatch(
        'setCopyButton' + camp.id,
        '.ins-element-copy-to-clipboard-button'
    );
};

var triggerCoupon = function () {
    if (isCouponExists()) {
        return useCoupon();
    }

    return getCoupon();
};

var useCoupon = function () {
    var couponCode = isCouponExists()
        ? Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true)
        : '';

    if (couponCode) {
        var couponCont = Insider.dom(enums.wrapper + ' .ins-copy-to-clipboard');

        couponCont.html(couponCont.html().replace('@COUPONCODE', couponCode));
        Insider.dom(enums.wrapper + ' .ins-element-copy-to-clipboard-button').attr('data-clipboard-text', couponCode);
    }
};

var getCoupon = function () {
    Insider.eventManager.dispatch('getCoupon' + camp.id, useCoupon);
};

var setEvents = function () {
    Insider.eventManager.on('insValidationSuccess' + camp.id, triggerCoupon);

    Insider.eventManager
        .off('click.insCouponCopyToClipboard', enums.wrapper + ' .ins-element-copy-to-clipboard-button')
        .on('click.insCouponCopyToClipboard', enums.wrapper + ' .ins-element-copy-to-clipboard-button', function () {
            if (camp.id !== 0) {
                Insider.dom('.ins-editable', this).text('#{{After Click Text}}');
                Insider.dom(this).closest('.ins-coupon-button').attr('style', 'background-color: #515252 !important;');
            }
        });

    Insider.eventManager.once('click.spinButton:' + camp.id, enums.selectors.spinButton, function () {
        if (!Insider.dom(enums.selectors.validation).exists()) {
            Insider.dom(enums.wrapper + enums.selectors.checkbox + ', ' +
                enums.wrapper + enums.selectors.dynamicInput).attr('disabled', 'disabled');
        }
    });
};

/* OPT-136735 START */
const setSlices = () => {
    Object.entries(slicesConfig).forEach(([sliceName, slice]) => {
        let sliceContent = '';

        if (slice.sliceImage !== '') {
            sliceContent =
            `<div>
                <div class="ins-slice-image">
                    <img height="${ slice.imageHeight }" width="${ slice.imageWidth }" src="${ slice.sliceImage }">
                    </img>
                </div>
                <div>${ slice.sliceText }</div>
            </div>`;
        } else {
            sliceContent =
            `<div>
                <div>${ slice.sliceText }</div>
            </div>`;
        }

        Insider.dom(`.ins-preview-wrapper .ins-wheel-slice:eq(${ sliceName }) .ins-slice-text`)
            .html(sliceContent)
            .css({
                transform: `rotate(${ slice.translatedeg }deg)`,
                bottom: slice.slicePositionBottom
            });
    });
};

const setWinner = () => {
    let winnerContent = '';

    if (winnerConfig.winnerImage !== '') {
        winnerContent =
        `<div class="ins-winner-prize">
            <div class="ins-winner-image">
                <img height="45px" width="45px" src="${ winnerConfig.winnerImage }">
                </img>
            </div>
            <div class="ins-winner-text">${ winnerConfig.winnerText }</div>
        </div>`;
    }

    Insider.dom('#ins-editable-text-1543162103538').html(winnerContent);
};
/* OPT-136735 END */

var isCouponExists = function () {
    return Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true) !== null;
};

var rightToLeftLangList = [
    'ar_AE',
    'ar_AR',
    'ar_EG',
    'ar_ME',
    'ar_SA',
    'fa_FA',
    'ur_UR',
];

var setRightToLeftContent = function () {
    if (rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1) {
        var wrapper = '.ins-preview-wrapper-' + camp.id;

        Insider.dom(wrapper).attr('dir', 'ltr');
        Insider.dom(wrapper).find('.ins-slider').attr('dir', 'rtl');
        Insider.dom(wrapper).find('.ins-adaptive-question').attr('dir', 'ltr');
    }
};

construct();

Insider.eventManager.on('framelessInited' + camp.id, function () {
    construct();
});

