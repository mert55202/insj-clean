/* OPT-157837 START */
const config = {
    name: 'Cancún',
    travelDate: 1715990400000
};

const { travelDate, name: configName } = config;
const basketItems = Insider.utils.getDataFromIO('basket', 'line_items') ?? [];

if (basketItems[0]?.product?.name.includes(configName) && basketItems[0]?.product?.custom?.traveldate < travelDate) {
    return true;
}
/* OPT-157837 END */