/* OPT-130415 START */
Insider.__external.xhrListener = function (callback) {
    'use strict';

    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (sendData) {
        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, this.responseText, sendData);
            }
        });

        oldSend.apply(this, arguments);
    };
};

((self) => {
    'use strict';

    const formData = {
        na: '',
        email: '',
        tel: '',
        variationId: ''
    };

    self.init = () => {
        self.listenFormSubmitted();
    };

    self.listenFormSubmitted = () => {
        if (Insider.fns.isFunction(Insider.__external.xhrListener)) {
            Insider.__external.xhrListener(function (url, response, ajaxData) {
                if (url.indexOf('/form/save-questionnaire/') > -1) {
                    const formAnswers = JSON.parse(ajaxData) || {};
    
                    self.setFormAnswers(formAnswers);
                    self.sendLeadData();
                }
            });
        } else {
            Insider.logger.log('Insider.__external.xhrListener not found');
        }
    };

    self.setFormAnswers = (formAnswers) => {
        formData.variationId = formAnswers.campaign_id || '';

        (formAnswers.form_data || []).forEach((input) => {
            let inputData = (input || {}).options[0] || {};

            formData[inputData.inputType] = inputData.text || '';
        });
    };

    self.sendLeadData = () => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/tremglobal/send-lead-data',
            headers: {
                'Content-Type': 'application/json',
            },
            data: Insider.fns.stringify({
                q: 'basvuru',
                name: formData.na,
                email:formData.email,
                phone: formData.tel || '+905400000000',
                country: (Insider.storage.localStorage.get('userLocation') || {}).cName || '',
                application_country: '',
                lang: Insider.systemRules.call('getLang'),
                medium: formData.variationId.toString()
            }),
            success: () => {
                Insider.logger.log('Leads are sent successfully.');
            },
            error: (error) => {
                Insider.logger.log(error);
            }
        });
    };

    self.init();
})({});
/* OPT-130415 END */