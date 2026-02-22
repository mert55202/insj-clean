// Brand name
Insider.dom('.product__title .product__title-brand-link ').text().trim(); /* OPT-61417 */
/* OPT-38018 START */
//Insider.dom('.product-info .prod-name a').text().trim();
/* OPT-38018 END */

//Product Label
/* OPT-61417 START */
Insider.dom('.product-badges .product-badge').css('display') !== 'none' ?
    Insider.dom('.product-badges .product-badge').parent().html().trim() : '';
/* OPT-61417 END */
//Insider.dom('.product-tile-badges .badge').css('display') !== 'none' &&
//    Insider.dom('.product-tile-badges .badge').parent().html().trim();

//Gift Label
/* OPT-61417 START */
Insider.dom('.product-roundel.product-roundel--gwp').exists() ?
    Insider.dom('.product__gallery-promo-badge.promo-badge').html().trim() : '';
/* OPT-61417 END */
//Insider.dom('.promo-badge-image').attr('src') !== undefined ?
//  'https://www.iciparisxl.be/' + Insider.dom('.promo-badge-image').attr('src') : undefined;

//brand tag
Insider.dom('.product__title .product__title-description').text().trim(); /* OPT-61417 */
//Insider.dom('.product-info h1.prod-name .arial.description').text().trim();

//Ml option
Insider.dom('.variant-selector__swiper-container .button__text ').text().indexOf('ML') > -1; /* OPT-61417 */
//Insider.dom('.variant-details .size').text().indexOf('ML') > -1;

//Brand name 2
Insider.dom('e2-text-content[name="product.details.rangeName"]').text().trim(); /* OPT-61417 */
//Insider.dom('.product-info h1.prod-name a').text().trim(); 