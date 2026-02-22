// /* OPT-125813 START */
// const productID = (Insider.systemRules.call('getCurrentProduct') || {}).id || -1;
// let color = '';

// if (productID !== -1) {
//     Insider.request.get({
//         url: `https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pt_BR&partnerName=10008305&currency=BRL&productId=${ productID }`,
//         success(response) {
//             color = (response.data || [])[0].color || '';

//             console.log(color)
//         },
//         error(error) {
//             Insider.logger.log(error);
//         },
//         parse: true,
//     });
// }

// color;

// /* OPT-125813 END */

// /* OPT-125813 START */
// const productID = (Insider.systemRules.call('getCurrentProduct') || {}).id || -1;
// let category = '';

// const returnAttribute = (attribute) => {
//    console.log(attribute)

//    return attribute;
// }

// if (productID !== -1) {
//     Insider.request.get({
//         url: `https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pt_BR&partnerName=10008305&currency=BRL&productId=${ productID }`,
//         success(response) {
//             category = Insider.fns.stringify((response.data || [])[0].category || []);

//             returnAttribute(category);
//         },
//         error(error) {
//             Insider.logger.log(error);
//         },
//         parse: true,
//     }).then(() => {
//         console.log('hey')
//     });
// }
// /* OPT-125813 END */
// ------------------------

/* OPT-125813 START */
const getProductAttribute = async () => {
    const productID = (Insider.systemRules.call('getCurrentProduct') || {}).id || -1;

    const category = await fetch(`https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pt_BR&partnerName=10008305&currency=BRL&productId=${ productID }`, {
        method: 'GET',
      })
        .then(response => {
          return response.text();
        })
        .then((text) => {
          return Insider.fns.stringify(((Insider.fns.parse(text).data || [])[0] || {}).category || []);
      }).catch(err => Insider.logger.log(err));

    return category;
};

await getProductAttribute();
/* OPT-125813 END */

/* OPT-125813 START */
const getProductAttribute = async () => {
    const productID = (Insider.systemRules.call('getCurrentProduct') || {}).id || -1;

    const color = await fetch(`https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pt_BR&partnerName=10008305&currency=BRL&productId=${ productID }`, {
        method: 'GET',
      })
        .then(response => {
          return response.text();
        })
        .then((text) => {
          return ((Insider.fns.parse(text).data || [])[0] || {}).color || '';
      }).catch(err => Insider.logger.log(err));

    return color;
};

await getProductAttribute();
/* OPT-125813 END */

