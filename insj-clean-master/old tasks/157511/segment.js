/* OPT-157511 START */
const storageName = 'ins-user-1001-1800cc-157511';
const attributeValue =  '1001 - 1800cc';

const payload = {
    partner_name: Insider.partner.name,
    insider_id: Insider.getUserId(),
    attributes: [
        'c_wanted_cc'
    ]
};

Insider.request.post({
    url: 'https://cronus.useinsider.com/api/inone/',
    headers: {
        'Content-Type': 'application/json'
    },
    data: Insider.fns.stringify(payload),
    parse: true,
    success(response) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: response.data.attributes?.c_wanted_cc === attributeValue
        });
    },
    error(error) {
        Insider.logger.log(`${ error } - OPT-Number: 157511`);
    }
});

Insider.storage.localStorage.get(storageName);
/* OPT-157511 END */