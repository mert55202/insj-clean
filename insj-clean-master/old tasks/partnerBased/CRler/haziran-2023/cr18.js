/* OPT-117037 START */
Insider.eventManager.once(`click.next:button:${ camp.id }`, '#ins-slide-page-1 .ins-ghost-next-button', () => {
    let isAllFill = true;

    Insider.dom('#ins-slide-page-1 input').accessNodes(function (input) {
        if (isAllFill) {
            isAllFill = Insider.dom(input).val() !== '';
        }
    });

    if (isAllFill) {
        Insider.dom('.ins-required-text-349').hide();
        Insider.dom('#ins-slide-page-1 [id*="link-button"].ins-element-link').eq(1).click();
    } else {
        Insider.dom('.ins-required-text-349').show();
    }
});
/* OPT-117037 END */


Insider.eventManager.once(`change.next:button:${ camp.id }`, 'input', () => {
    console.log('hey')
});