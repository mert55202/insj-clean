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
    Insider.eventManager.dispatch('setCopyButton' + camp.id, '.ins-element-copy-to-clipboard-button');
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
        var couponCont = Insider.dom('.ins-copy-to-clipboard');

        couponCont.html(couponCont.html().replace('@COUPONCODE', couponCode));
        Insider.dom('.ins-element-copy-to-clipboard-button').attr('data-clipboard-text', couponCode);
    }
};

var getCoupon = function () {
    Insider.eventManager.dispatch('getCoupon' + camp.id, useCoupon);
};

var setEvents = function () {
    Insider.eventManager.on('insValidationSuccess' + camp.id, triggerCoupon);

    Insider.eventManager
        .off('click.insCouponCopyToClipboard', '.ins-element-copy-to-clipboard-button')
        .on('click.insCouponCopyToClipboard', '.ins-element-copy-to-clipboard-button', function () {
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

/* OPT-125816 START */
((self) => {
    'use strict';

    const config = {
        firstPage: {
            subtitle: 'Çarkı çevir binlerce üründe geçerli indirimleri kaçırma!&#x1F389;'
        },
        secondPage: {
            header: 'TEBRİKLER &#x1F389;',
            headerSubMessage: 'Saat 02.00’a kadar geçerli kupon kodunu kopyala, avantajlarla alışveriş keyfini katla.',
            submessage: 'Ev, Kozmetik, Elektrikli Ev Aletleri, Aksesuar, Keen, The North Face, Columbia, Helly Hensen, Vans, F By Fabrika, People By Fabrika, NG Style, US Polo Assn, Pierre Cardin, Cacharel, Mavi, Network, Jack Jones, Name It, Lee, Wrangler, Comm-ci, Selen, Asics, UGG, Birkenstock, Reebok ve Yeni Sezon hariç geçerlidir.'
        },
        slices: [
            {
                content: '1000 TL ve Üzeri <br>%15',
                color: '#000000'
            },
            {
                content: '1000 TL ve Üzeri <br>%25',
                color: '#000000'
            },
            {
                content: '1000 TL ve Üzeri <br>%50',
                color: '#ffffff'
            },
            {
                content: '1000 TL ve Üzeri <br>%20',
                color: '#000000'
            },
            {
                content: '1000 TL ve Üzeri <br>%25',
                color: '#000000'
            },
            {
                content: '1000 TL ve Üzeri<br>%30',
                color: '#ffffff'
            },
        ],
    };

    self.init = () => {
        self.changeSubtitle();
        self.setSlices();
        self.observeCampaign();
        self.sendGoals();
    };

    self.changeSubtitle = () => {
        Insider.dom(`.ins-preview-wrapper-${ camp.id } .ins-sub-title`).html('').append(config.firstPage.subtitle);
    };

    self.setSlices = () => {
        const { slices } = config;

        slices.forEach((_, index) => {
            const sliceSelector = `.ins-preview-wrapper-${ camp.id } .ins-inner-slice[data-element-name="Slice ${ (index + 1) }"] .ins-slice-text`;

            Insider.dom(sliceSelector).html('')
                .append(slices[index].content).css('color', slices[index].color, 'important');
        });
    };

    self.observeCampaign = () => {
        Insider.eventManager.once(`click.action:element:${ camp.id }`, '.ins-spin-button', () => {
            const observer = new MutationObserver(() => {
                self.buildSuccessText();
                self.buildClass();

                observer.disconnect();
            });

            observer.observe(Insider.dom('[data-element-name="Page 2"]').getNode(0),
                {
                    attributes: true,
                    childList: false,
                    characterData: false,
                    subtree: false
                });
        });
    };

    self.buildSuccessText = () => {
        const { secondPage } = config;
        const successText = `${ Insider.dom('.ins-wheel-winner-slice .ins-slice-text').text() } kazandınız!`;

        const customClasses = {
            successText: 'ins-success-text',
            successSubmessage: 'ins-success-sub-message'
        };

        const successTextHtml = `<p class="${ customClasses.successText }">${ successText }</p>`;
        const subMessageHtml = `<span class="${ customClasses.successSubmessage }">${ secondPage.submessage }</span>`;

        Insider.dom(`.${ customClasses.successText }`).remove();
        Insider.dom(`.${ customClasses.successSubmessage }`).remove();

        Insider.dom('#ins-editable-text-1543162103537').html('').append(secondPage.header);
        Insider.dom('.ins-thank-you-main-title').after(successTextHtml);
        Insider.dom('.ins-coupon-wrapper').after(subMessageHtml);
    };

    self.buildClass = () => {
        Insider.dom('.ins-wheel-scene').addClass('ins-wheel-transform');
        Insider.dom('.insWheelWrapper').addClass('ins-slice-wheel');
        Insider.dom('.callout.bottom').addClass('ins-callout-success');
        Insider.dom('.ins-wheel-origin .ins-element-content').addClass('img-center-transform');
        Insider.dom('.ins-wheel-scene').addClass('ins-remove-background');
        Insider.dom('.ins-slider-container').addClass('ins-transform-text-area');
        Insider.dom(`.ins-notification-content-${ camp.id }`).attr('style', '')
            .addClass('ins-page2-notification-content');
    };

    self.sendGoals = () => {
        const isDesktop = Insider.browser.isDesktop();

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.ins:copy:button${ camp.id }`,
            '.ins-spin-button', () => {
                setTimeout(() => {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(967, 164, true);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                    }
                }, 1000);
            });

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.ins:copy:button${ camp.id }`,
            '.ins-preview-wrapper [data-clipboard-target=".ins-copy-to-clipboard"]', () => {
                setTimeout(() => {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(967, 165, true);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                    }
                }, 1000);
            });
    };

    self.init();
})({});
/* OPT-125816 END */
