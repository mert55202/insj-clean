/* OPT-170045 START */
(() => {
    'use strict';

    const storageName = 'ins-is-user-click-book-button-170045';
    const buttonSelector = '.ant-form-item-control-input-content [type="submit"]';
    const url = 'https://eb-ul.uat.df.msb.com.vn/contact';

    if (Insider.fns.has(Insider.fns.parseURL().rawHref, url) && !Insider.storage.localStorage.get(storageName)) {
        Insider.eventManager.once('click.book:request:button:170045', buttonSelector, () => {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
                expires: Insider.dateHelper.ONE_YEAR_AS_DAY
            });
        });
    }
})({});
/* OPT-170045 END */

/* OPT-170039 START */
(() => {
    'use strict';

    const buttonSelector =  '.ant-space-item';
    const storageName =  'ins-is-register-button-clicked-170039';

    Insider.eventManager.once('pointerup.download:button:170039', buttonSelector, (event) => {
        const buttonText = Insider.dom(event.currentTarget).find('span').text();

        if (buttonText === 'Đăng ký ngay' || buttonText === 'Đăng ký vay') {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true
            });
        }
    });
})();
/* OPT-170039 END */