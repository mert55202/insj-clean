/* OPT-110627 START */
Insider.fns.onElementLoaded('.sp-fancybox-wrap-3660', () => {
    Insider.storage.localStorage.set({
        name: 'ins-has-seen-3660-OPT-110627',
        value: true,
        expires: Insider.dateHelper.addDay(365)
    });
}).listen();

true;
/* OPT-110627 END */

Insider.storage.localStorage.get('ins-has-seen-3660-OPT-110627') || false; /* OPT-110627 */