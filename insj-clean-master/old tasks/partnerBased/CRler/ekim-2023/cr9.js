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
var wrapperSelector = '.ins-preview-wrapper-' + camp.id;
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
    Insider.eventManager.dispatch(
        'setCopyButton' + camp.id,
        '.ins-element-copy-to-clipboard-button'
    );
};

var getCouponCode = function() {
    var couponCode = isCouponExists()
        ? Insider.storage.get('sp-info-c-' + camp.id, 'localStorage', true)
        : '';

    if (couponCode) {
        var couponCont = Insider.dom(wrapperSelector + ' .ins-copy-to-clipboard');

        couponCont.html(couponCont.html().replace('@COUPONCODE', couponCode));
        Insider.dom(wrapperSelector + ' .ins-element-copy-to-clipboard-button')
            .attr('data-clipboard-text', couponCode);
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
        .off('click.insCouponCopyToClipboard', wrapperSelector + ' .ins-element-copy-to-clipboard-button')
        .on('click.insCouponCopyToClipboard', wrapperSelector + ' .ins-element-copy-to-clipboard-button', function () {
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


/*ZEN 39327 START */
(function () {
    var atleastOneChecked = false;
    var timeleft = 100;
    var interacted = false;

    self.init = function () {
        self.setEvents();
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.btnWoman', '#ins-gender-ms-checkbox', function () {
            atleastOneChecked = true;
            Insider.dom('[input-type="gender"]').attr('value', 'Ms');
            Insider.dom('.check_error').remove();
        });
        Insider.eventManager.once('click.btnMan', '#ins-gender-mr-checkbox', function () {
            atleastOneChecked = true;
            Insider.dom('[input-type="gender"]').attr('value', 'Mr');
            Insider.dom('.check_error').remove();
        });
        /*Insider.eventManager.once('click.AcceptButton', '.ins-checkbox-default', function () {
            if (!atleastOneChecked) {
                setTimeout(function () {
                    Insider.dom('.ins-checkbox-default').prop('checked', false);
                }, 400);
                self.setCSS();
            }
        });OPT-132507*/
        Insider.eventManager.once('click.ineracted' + camp.id, '.ins-preview-wrapper-' + camp.id, function () {
            interacted = true;
        });

        var downloadTimer = setInterval(function () {
            timeleft--;

            if (timeleft <= 0) {
                clearInterval(downloadTimer);

                if (!interacted) {
                    Insider.dom('.ins-preview-wrapper-' + camp.id + ' .ins-element-close-button').click();
                }
            }
        }, 1000);
    };

    self.init();
})();
/*ZEN 39327 END */

/* OPT-121125 START */
((self) => {
    'use strict';

    const classes = {
        countryList: 'ins-country-list',
        countryCodeContainer: 'ins-country-code-container',
        errorText: 'ins-error-text',
        warningBorder: 'ins-warning-border',
        genderContent: 'ins-gender-content',
        genderContainer: 'ins-gender-container'
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        submitButton: '#ins-link-button-1543161743946',
        countryInput: '#ins-dynamic-input-1683025670337',
        checkBox: '#ins-option-input-1555415354531',
        genderMsBox: '#ins-gender-ms-checkbox',
        genderMrBox: '#ins-gender-mr-checkbox'
    });

    const countryListArray = {
        US: 'United States', /* OPT-129943 */
    };

    self.init = () => {
        self.reset();
        self.buildHtml();
        self.setEvents();
    };

    self.reset = () => {
        Insider.dom(`.${ classes.countryList }`).remove();
    };

    self.buildHtml = () => {
        const { countryList, countryCodeContainer } = selectors;

        const siteCountryCode = window.location.pathname.split('/')[1].toUpperCase();
        const getOptionHtml = self.buildOuterHtml();

        const html =
        `<select name="country_id" class="${ classes.countryList }" title="Country">
             <option value="">Country *</option>
             ${ getOptionHtml }
         </select>`;

        Insider.dom(countryCodeContainer).append(html);

        Insider.dom(`${ countryList } option[value="${ siteCountryCode }"]`).attr('selected', 'selected');
    };

    self.buildOuterHtml = () => {
        let html = '';

        Insider.fns.keys(countryListArray).forEach((element) => {
            html += `<option value="${ element }">${ countryListArray[element] }</option>`;
        });

        return html;
    };

    self.setEvents = () => {
        const {
            countryList,
            errorText,
            submitButton,
            countryInput,
            genderContent,
            countryCodeContainer,
            checkBox,
            genderMsBox,
            genderMrBox,
            genderContainer
        } = selectors;

        /* ZEN-106698 START */
        Insider.eventManager.once(`click.action:element`, '#ins-link-button-1543161743946', function () {
            Insider.dom('#ins-link-button-1543161743946').click();
            
            /* OPT-140086 START */
            Insider.fns.onElementLoaded('#page-transition-overlay.active', function () {
                Insider.dom('#page-transition-overlay').removeClass('active');
            }).listen();
            /* OPT-140086 END */
        });
        /* ZEN-106698 END */

        const validationErrorText = `<div class="${ classes.errorText }">*Mandatory field</div>`;

        Insider.eventManager.once(`change.country:list:${ camp.id }`, countryList, () => {
            const selectedOption = Insider.dom(countryList).val();
            const selectedOptionText = selectedOption === ''
                ? '' : Insider.dom(`${ countryList } option[value=${ selectedOption }]`).text();

            Insider.dom(countryInput).val(selectedOptionText);
        });

        Insider.eventManager.once(`mousedown.custom:submit:button:${ camp.id }`, submitButton, () => { /* OPT-125298 */
            const $countryList = Insider.dom(countryList);

            if ($countryList.val().length > 0) {
                const selectedOption = $countryList.val();
                const selectedOptionText = selectedOption === ''
                    ? '' : Insider.dom(`${ countryList } option[value=${ selectedOption }]`).text();

                Insider.dom(`${ countryCodeContainer } ${ errorText }`).remove();

                Insider.dom(countryInput).val(selectedOptionText);
            } else {
                !Insider.dom(`${ countryCodeContainer } ${ errorText }`).exists() &&
                    Insider.dom(countryList).after(validationErrorText);
            }

            !Insider.dom(`${ checkBox }:checked`).exists()
                ? Insider.dom(`${ checkBox }`).addClass(classes.warningBorder)
                : Insider.dom(`${ checkBox }`).removeClass(classes.warningBorder);

            if (Insider.dom(`${ genderMsBox }:checked`).exists() || Insider.dom(`${ genderMrBox }:checked`).exists()) {
                Insider.dom(`${ genderContainer } ${ errorText }`).remove();

                Insider.dom('.check_error').remove(); /* OPT-132507 */
            } else {
                self.setCSS();

                !Insider.dom(`${ genderContainer } ${ errorText }`).exists() &&
                    Insider.dom(genderContent).after(validationErrorText);
            }
        });
    };

    self.setCSS = function () {
        const styleText =
        '<style class="check_error">' +
            `.ins-preview-wrapper-${ camp.id } form .ins-gender-container
            .ins-gender-checkbox:not(:checked)~label:after {` +
            '     border: 2px solid red !important;' +
            '}' +
        '</style>';

        Insider.dom('head').append(styleText);
    };

    self.init();
})({});
/* OPT-121125 END */




