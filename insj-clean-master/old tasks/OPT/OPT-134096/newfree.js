/* OPT-49058 Start */
Insider.__external.ajaxComplete = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (Number(this.readyState) === 4 && Number(this.status) === 200 && typeof callback === 'function' &&
                this.responseType !== 'arraybuffer' && this.responseType !== 'blob' && this.responseType !== 'json') { /* OPT-134096 */
                callback(url, method, this.responseText);
            }
        });
    };
};
/* OPT-49058 End */

/* OPT-130502 START */
(function (self) {
    'use strict';

    var bookStorageName = 'ins-doctor-book-130502';

    self.init = function () {
        if (Insider.fns.hasParameter('/confirm-doctor')) {
            self.setStorage(false);
            self.setEvent();
        }
    };

    self.setStorage = function (isClicked) {
        Insider.storage.localStorage.set({
            name: bookStorageName,
            value: {
                isClickedButton: isClicked,
                visitedTime: Insider.dateHelper.now()
            }
        });
    };

    self.setEvent = function () {
        Insider.eventManager.once('click.book:button:130502', 'button.ds_b_3x.ds_b_inline:not(.ds_b_disable)',
            function () {
                self.setStorage(true);
            });
    };

    self.init();
})({});
/* OPT-130502 END */