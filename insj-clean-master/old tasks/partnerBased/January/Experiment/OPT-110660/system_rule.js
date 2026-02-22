var ngElement = Insider.dom('[ng-controller*=indexCtrl]').nodes[0] || {};
var ngSelector = Object.keys(ngElement).filter(function (props) {
    return props.indexOf('jQuery') !== -1;
})[0] || '';
var currencyValueOnProductPage = (Insider.dom('#totalAmountSel').text().trim().split(' ')[1] ||
    Insider.dom('.currency-text.currency:eq(0)').text().trim() ||
    Insider.dom('.total-price:eq(0)').text().split(' ')[0] || '').trim();
var currencyValueOnCartPage = (((((ngElement[ngSelector] || {}).$scope || {}).main || {}).quoteDetails || {})
    .selectedCurrency || '').toString().trim();

return Insider.dom('.selected-currency .selected:first').text().trim() ||
    Insider.dom('.currancy-type > .currency-txt:visible:first').text().trim() ||
    currencyValueOnProductPage || currencyValueOnCartPage || Insider.dom('[currency]').attr('currency') ||
    Insider.storage.localStorage.get('ins-selected-currency') || 'USD';