/* OPT-69273 START */
var storageName = 'ins-request-peugeot-form-opt69273';

if (Insider.fns.hasParameter('talep.peugeot.com.tr/bilgi-talebi')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: true,
        expires: 90
    });

    Insider.eventManager.once('click.filled:form:opt:69273', '.cta.btn-cta.dark-blue.button', function () {
        if (!Insider.dom('.error:visible').exists()) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: false,
                expires: 90
            });
        }
    });
}

!!Insider.storage.localStorage.get(storageName);
/* OPT-69273 END */

