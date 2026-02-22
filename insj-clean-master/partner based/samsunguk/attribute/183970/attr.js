/* OPT-183970 START */
let customName = '';

if (Insider.fns.isObject(Insider.__external.cp)) {
    const name = Insider.__external.cp.getAttribute('name');

    if (name) {
        customName = name.replace(/^\w/, (c) => c.toUpperCase());
    }

} else {
    Insider.logger.log('[Error][OPT-183970] Contact Profile: not defined');
}

customName;
/* OPT-183970 END */
