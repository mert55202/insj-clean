/* OPT-126875 START */
if (Insider.systemRules.call('isOnCategoryPage') && !(window.location.origin).includes('stg') &&
        !(window.location.origin).includes('chk0')) { /* OPT-136786 */
    const productCategories = Insider.systemRules.call('getCategories');
    /* OPT-130198 START */
    const url = Insider.fns.parseURL().rawHref || '';
    const keyword = `${ productCategories[productCategories.length - 1] || '' }**${ url }`;

    const payload = {
        keyword
    };
    /* OPT-130198 END */

    fetch(`https://cronus.useinsider.com/api/${ Insider.partner.name }/set-searched-key-word`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: Insider.fns.stringify(payload),
    }).then(() => {
        Insider.logger.log('Search keyword send successfully ');
    }).catch(() => {
        Insider.logger.log('Search keyword send error!! ');
    });
}
/* OPT-126875 END */