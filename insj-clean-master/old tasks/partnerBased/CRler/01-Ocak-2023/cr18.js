/* OPT-148561 START */
Insider.utils.opt.ajaxListener((url, response, method) => {
    if (method === 'POST' && !Insider.fns.has(url, '/users/') && Insider.fns.has(url, '/users') && response) {
        const parsedResponse = Insider.fns.parse(response);

        if (parsedResponse.status === 'Success') {
            Insider.__external.isOnRegSuccessPageOpt148561 = true;
        }
    }
});

return Insider.__external.isOnRegSuccessPageOpt148561 === true;
/* OPT-148561 END */