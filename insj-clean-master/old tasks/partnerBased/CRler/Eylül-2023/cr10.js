var addHtml = function () {
    sQuery('.p-pr05-promotion-lens-widget').remove();
    sQuery('.p-pc05v2__card-ribbon').remove();
    sQuery('[data-ctn="BRE730/10"]').find('.p-pc05v2__card-body')
        .before('<div class="p-pr05-promotion-lens-widget "><div class="p-promotion-ribbon p-small"><div class="p-promotion-ribbon-inner ins-new-ribbon" style="background: #681d9a !important;"><a href="https://www.philips.pl/c-w/promocje/ekstra-okazja" class="p-link">Cena w Mój Philips 369 zł (Rabat -39%)<br></a></div></div></div>');
    Insider.fns.onElementLoaded('.p-card', function () { /* OPT-43480 */
        setTimeout(function () {
            addHtml();
        }, 1000);
    }).listen();
};

Insider.eventManager.on('scroll.qh', window, function () {
    addHtml();
});