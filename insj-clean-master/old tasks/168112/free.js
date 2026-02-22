/* OPT-168112 START */
Insider.__external.xhrListenerHandler = function (sendData, callback, data) {
    if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
        callback(this.responseURL, this.response, sendData);
    }
};

Insider.__external.xhrListener = function (callback) {
    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (sendData) {
        this.removeEventListener('readystatechange',
            Insider.__external.xhrListenerHandler.bind(this, sendData, callback));
        this.addEventListener('readystatechange',
            Insider.__external.xhrListenerHandler.bind(this, sendData, callback));
        oldSend.apply(this, arguments);
    };
};

Insider.__external.xhrListener((url, response, ajaxData) => {
    if (Insider.fns.has(url, 'save')) {
        let birthday = null;

        Insider.fns.parse(ajaxData).form_data.forEach((item) => {
            item.options.forEach((option) => {
                if (option.inputType === 'bi') {
                    birthday = option.text;
                }
            });
        });

        if (birthday) {
            const nonFormattedBirthday = birthday.replace(/[\.\-\/]/g, '');
            let year = '';
            let month = '';
            let day = '';

            if (nonFormattedBirthday.length === 8) {
                day = nonFormattedBirthday.slice(0, 2);
                month = nonFormattedBirthday.slice(2, 4);
                year = nonFormattedBirthday.slice(4, 8);
            } else {
                return null;
            }

            const formattedDate = `${ year }-${ month }-${ day }T00:00:00Z`;

            Insider.request.post({
                url: 'https://unification.useinsider.com/api/attribute/v1/update',
                data: Insider.fns.stringify({
                    partner: Insider.partner.name,
                    source: Insider.browser.getPlatform(),
                    users: [{
                        insider_id: Insider.getUserId(),
                        attributes: {
                            bi: formattedDate,
                        }
                    }]
                })
            });
        }
    }
});
/* OPT-168112 END */