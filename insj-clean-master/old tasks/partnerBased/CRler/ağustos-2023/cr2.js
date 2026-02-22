/* OPT-130886 START */
const previewWrapperSelector = `.ins-preview-wrapper-${ camp.id }`;

Insider.dom(`${ previewWrapperSelector } .ins-image-box`).removeClass('ins-custom-image');

Insider.eventManager.once(`scroll.ins:scroll:${ camp.id }`, window, Insider.fns.throttle(() => {
    const $previewWrapper = Insider.dom(previewWrapperSelector);
    const limit = window.scrollY + 350;

    if (limit > (($previewWrapper.offset().top || 0) - ($previewWrapper.height() || 0))) {
        Insider.dom(`${ previewWrapperSelector } .ins-image-box`).addClass('ins-custom-image');
    }
}, 200));
/* OPT-130886 END */