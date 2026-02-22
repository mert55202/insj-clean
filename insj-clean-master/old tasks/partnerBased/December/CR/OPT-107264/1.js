/* OPT-107264 START */
const genderSelector = '.ins-gender-select';
const platformSelector = '.ins-platform-select';
const genderSelectInput = '#ins-dynamic-input-1670537381016';
const platformSelectInput = '#ins-dynamic-input-1670537378752';
const errorClass = 'ins-validation-error';

Insider.eventManager.once('change.gender:change:107264123', genderSelector, function () {
    const selectedGender = Insider.dom(genderSelector + ' option:selected').text();

    Insider.dom(genderSelectInput).attr('value', selectedGender);
});

Insider.eventManager.once('change.platform:change:107264', platformSelector, function () {
    const selectedPlatform = Insider.dom(platformSelector + ' option:selected').text();

    Insider.dom(platformSelectInput).attr('value', selectedPlatform);
});

Insider.eventManager.once('click.ins:submit:attempt:107264', '#button-1454703860695', function () {
    !Insider.dom(genderSelectInput).attr('value') ? Insider.dom(genderSelector).addClass(errorClass) :
        Insider.dom(genderSelector).removeClass(errorClass);

    !Insider.dom(platformSelectInput).attr('value') ? Insider.dom(platformSelector).addClass(errorClass) :
        Insider.dom(platformSelector).removeClass(errorClass);
});

Insider.eventManager.once('click.ins:custom:copy:button', '.ins-custom-copy-button', function () {
    setTimeout(() => {
        Insider.fns.copyToClipboard('.ins-custom-coupon-code');

        Insider.dom('.ins-custom-copy-button').css({ 'pointer-events': 'none' });
    }, 1000);
});

Insider.dom('.ins-preview-wrapper-4604').css('z-index', '21474836468', 'important');
/* OPT-107264 END */

