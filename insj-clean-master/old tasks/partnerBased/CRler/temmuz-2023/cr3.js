/* OPT-127190 START */
const $banner = Insider.dom('.sp-inline-wrap-758');

Insider.fns.onElementLoaded('.sp-inline-wrap-758', () => {
    Insider.dom('.Loginbox').append($banner);
}).listen();

/* OPT-127332 START */
setTimeout(() => {
    const $campaign = Insider.dom('.sp-inline-wrap.sp-inline-wrap-758.sp-advanced-css-758');

    $campaign.css({ position: 'absolute', right: '-910px', top: '60px' });

    Insider.eventManager.once('resize.resize:campign:width:127332', window, Insider.fns.debounce(() => {
        if (window.innerWidth < 1260 && window.innerHeight > 1250) {
            $campaign.css('right', '-900px');
        } else if (window.innerWidth < 1250 && window.innerWidth > 1240) {
            $campaign.css('right', '-890px');
        } else if (window.innerWidth < 1240 && window.innerWidth > 1230) {
            $campaign.css('right', '-880px');
        } else if (window.innerWidth < 1230 && window.innerWidth > 1215) {
            $campaign.css('right', '-870px');
        } else if (window.innerWidth < 1215 && window.innerWidth > 1200) {
            $campaign.css('right', '-860px');
        } else {
            $campaign.css('right', '-910px');
        }
    }, 5));

    Insider.eventManager.once('scroll.hide:campaign:127332', window, Insider.fns.debounce(() => {
        const headerHeightStyle = Number(Insider.dom('.header').css('top').replace('px', '')) || 0;

        (headerHeightStyle < -90 ? $campaign.css('visibility', 'hidden') : $campaign.css('visibility', 'visible'));
    }, 5));
}, 1000);
/* OPT-127332 END */

true;
/* OPT-127190 END */

switch (window.innerWidth) {
    case window.innerWidth < 1250 && window.innerWidth > 1240:
        
        break;

    default:
        break;
}