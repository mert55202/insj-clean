Insider.request.post({
    url: 'https://unification.useinsider.com/api/attribute/v1/update',
    data: Insider.fns.stringify({
        partner: Insider.partner.name,
        source: Insider.browser.getPlatform(),
        users: [{
            insider_id: Insider.getUserId(),
            attributes: {
                wbo: true,
            }
        }]
    })
});



// yada
const payload = {
    partner: Insider.partner.name,
    source: 'email',
    users: [{
        insider_id: Insider.getUserId(),
        attributes: {
            wbo: true,
        }
    }]
};

fetch('https://unification.useinsider.com/api/attribute/v1/update', {
    body: JSON.stringify(payload),
    method: 'POST',
});