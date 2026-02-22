/* eslint-disable strict */
var url_last_product_url = ((Insider.storage.localStorage.get('insCustomAttributes') || {}).url_last_product_url || '');

Insider.systemRules.call('isOnAfterPaymentPage') && url_last_product_url.indexOf('juke.html') > -1;

window.location.pathname.indexOf('sizi-goruntulu-arayalim-v2/onay.html') > -1 &&
    url_last_product_url.indexOf('yeni-qashqai.html') > -1;

var sizi_arayalim_yarim_birakan = ((Insider.storage.localStorage.get('insCustomAttributes') || {}).sizi_arayalim_yarim_birakan || false);

window.location.pathname.indexOf('arayalim') === -1 && sizi_arayalim_yarim_birakan &&
    url_last_product_url.indexOf('juke') > -1;

var storageName = 'ins-banners-first-OPT-44738';

Insider.eventManager.once('click.ins:banners:first', '.row.sc-home-banners .active:eq(0)', function () {
    Insider.storage.set({
        name: storageName,
        value: true,
        expires: 90
    });
});

Insider.storage.get(storageName) || false;