/* OPT-143237 START */
const productRating = {};

const ratingSelector = Insider.dom('.about-all-products:contains(Rating)').exists() ?
    '.about-all-products .rating-label' : '.pdp-product-data .rating-label';

Insider.dom(ratingSelector).accessNodes((node, index) => {
    if (index < 2) {
        productRating[Insider.dom(node).text().trim()] =
            Insider.dom(`.rating-content .rating-value:eq(${ index })`).text().trim();
    }
});

Insider.fns.stringify(productRating);
/* OPT-143237 END */

Insider.dom('.pdp-price-box .price').css('color') || ''; /* OPT-143237 */


let selectedCategory = (categoryList.find((category) => (window.location.href.includes(category.link))) || {}).filter || ''; /* OPT-143260 */