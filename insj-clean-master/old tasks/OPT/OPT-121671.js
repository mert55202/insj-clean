/*product_color*/
Insider.dom('.varitan-bold:first').text().trim() || ''; /* OPT-121671 */

/*  urun_kodu */
Insider.dom('.product-detail__basecode:first').text().trim() || ''; /* OPT-121671 */

/* brand */
(((Insider.utils.getDataFromDataLayer('ecommerce').detail || {}).products || [])[0] || {}).brand || ''; /* OPT-121671 */

/* description */
(Insider.dom('.product-content__description:visible:first').text().trim().replaceAll('\n', '')).slice(0, 512) || ''; /* OPT-121671 */

/* OPT-121671 START */
const productBadge = Insider.dom('.product-slider .product-image-badge:first').attr('src') || '';
const attributes =
    [
        (productBadge === 'https://14231c.cdn.akinoncloud.com/cms/2022/05/09/daa0baf0-4ff9-4a6c-b4ec-ac6c54e4b573.png'
            ? 'Sürdürülebilirlik' : ''),
        (productBadge === 'https://14231c.cdn.akinoncloud.com/cms/2018/10/09/843e2464-546b-4c23-b690-f063b86f9d41.png'
            ? 'Çift taraflı' : ''),
        (Insider.dom('.product-personalization').exists() ? 'Kişiselleştirilebilir' : '')
    ];

Insider.fns.stringify(attributes.filter((attribute) => attribute !== ''));
/* OPT-121671 END */

/* OPT-121671 START */
const sizes = [];

Insider.dom('.variant-sizes__item:not([class*="js-disable-variant"])').accessNodes((element) => {
    sizes.push(Insider.dom(element).text().trim());
});

Insider.fns.stringify(sizes);
/* OPT-121671 END */