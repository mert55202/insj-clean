/* OPT-134950 START */
var productBulletInfo = [];

Insider.dom('#see-all-benefits .p-bullets li').accessNodes(function (element) {
    productBulletInfo.push(element.textContent);
});

Insider.fns.stringify(productBulletInfo);
/* OPT-134950 END */

https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pl_PL&partnerName=10002275&currency=PLN&productId=BHD829%252F00&
https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pl_PL&partnerName=10002275&currency=PLN&productId=BHD829%252F00
https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pl_PL&partnerName=10002275&currency=PLN&productId=0
https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pl_PL&partnerName=10002275&currency=PLN&productId=0,1



var url = 'https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=pl_PL&partnerName=10002275&currency=PLN&productId=0'

var productList = Insider.storage.localStorage.get('ins-chatbot-product-list-134950') || '';

url.replace('productId=0',)