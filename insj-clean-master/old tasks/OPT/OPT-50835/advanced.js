/* eslint-disable strict */
/* OPT-50835 START */
Insider.eventManager.once('mousedown.ins:frameless:overlay:opt:50835', window, function (event) {
    if (event.button === 0) {
        Insider.dom('.ins-frameless-overlay-OPT-50835').hide();
        Insider.dom('header').removeClass('ins-z-index');
    }
});

Insider.dom('header').addClass('ins-z-index');
/* OPT-50835 END */