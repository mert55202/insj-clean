/* OPT-59534 START */
Insider.__external.isUserRegisterSuccessPageOpt59534 = Insider.__external.isUserRegisterSuccessPageOpt59534 || false;

if (!Insider.__external.isUserRegisterSuccessPageOpt59534) {
    var storageName = 'ins-user-clicked-register-button-opt-59534';

    if (Insider.fns.hasParameter('register') && Insider.utils.getDataFromDataLayer('email') === '') {
        Insider.eventManager.once('mousedown.insRegisterButton:opt59534', '#register-submit', function (event) {
            if (event.buttons === 1) {
                Insider.storage.localStorage.remove(storageName);

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: 45
                });

                (dataLayer || []).forEach(function (data) {
                    if ((data.Label || '').indexOf('Success Login Register') > -1) {
                        Insider.__external.isUserRegisterSuccessPageOpt59534 = true;
                    }
                });
            }
        });
    } else if (Insider.fns.hasParameter('register-success') || (Insider.utils.getDataFromDataLayer('email') !== '' &&
        Insider.storage.localStorage.get(storageName))) {
        Insider.__external.isUserRegisterSuccessPageOpt59534 = true;
    }
}

return Insider.__external.isUserRegisterSuccessPageOpt59534;
/* OPT-59534 END */