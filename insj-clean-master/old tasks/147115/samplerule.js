/* OPT-147115 START */
(() => {
    const payload = {
        partner_name: Insider.partner.name,
        insider_id: Insider.getUserId(),
        Attr: {
            confirmation_page_view: {
                params: ['src','ta']
            }
        }
    };

    Insider.request.post({
        url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
        headers: {
            'Content-Type': 'application/json'
        },
        data: Insider.fns.stringify(payload),
        parse: true,
        success(response) {
            debugger;
            console.log(response.data);
            const oflineOrders = response?.data?.events?.confirmation_page_view ?? [];
        },
        error(error) {
            Insider.logger.log(`${ error } - OPT-Number: 1470115`);
        }
    });
})();
/* OPT-147115 END */    
