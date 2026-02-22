const selectors = {
    productPrice: '.ins-product-price',
    productDiscount: '.ins-product-discount',
    productReview: '.ins-product-review',
    wrapArea: '.ins-dynamic-wrap-area',
    starRating: '.ins-star-rating > div',
    reviewCount: '.ins-review-count',
    secondImage: '.ins-second-image',
    styleImage: '.ins-style-banner'
};

const recommenderItem = this;
const productAttributes = product.product_attributes || {};
const rating = productAttributes.star_rating || 0;
const reviewCounts = productAttributes.review_counts || 0;
const secondPictureURL = productAttributes.second_image_url || product.img || '';
const $price = recommenderItem.global.itemContainer.find('.ins-product-price');
const $discount = recommenderItem.global.itemContainer.find('.ins-product-discount');
const productCategories = product.category || [];
let starPersentage;
let starFilling;

const styleCategories = {
    'O2 Motion Styles': 'https://cdn7.bigcommerce.com/s-w9ndtozuw7/product_images/uploaded_images/o2.png',
    'Crystal Sole Styles': 'https://cdn7.bigcommerce.com/s-w9ndtozuw7/product_images/uploaded_images/sym2.png',
    'Crystal Sole Work': 'https://cdn11.bigcommerce.com/s-w9ndtozuw7/product_images/uploaded_images/jm-crystal-sole-work.png'
};

const matchedCategory = productCategories.filter((value) =>
    Object.keys(styleCategories).includes(value));
const styleImageSrc = styleCategories[matchedCategory[0]] || '';

$price.css('color', '#000000', 'important');

if (product.discount[recommenderItem.global.currency] !== 0) {
    $price.css('color', '#e6194b', 'important');
}

let starsHTML =
`<div class="ins-product-review" href="">
    <div class="bv_stars_component_container" aria-hidden="true">
        <div class="bv_stars_button_container">
            <span class="bv_stars_svg_no_wrap" aria-hidden="true">`;

for (let i = 0; i < 5; i++) {
    if (i < Math.floor(rating)) {
        starPersentage = 99;
        starFilling = '99.99';
    } else if (i === Math.floor(rating)) {
        starPersentage = Math.floor((rating % 1) * 100);
        starFilling = starPersentage;
    } else if (i > Math.floor(rating)) {
        starPersentage = 0;
        starFilling = '0.00';
    }

    starsHTML +=
    `<svg focusable="false" xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 25 25"
        style="width: 20px !important; height: 20px !important;">
        <polygon points=""
            style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_${ starPersentage }.00_sjIwscqG8u&quot;) !important;">
        </polygon>
        <path
            d="M24.8676481,9.0008973 C24.7082329,8.54565507 24.2825324,8.23189792 23.7931772,8.20897226 L16.1009423,8.20897226 L13.658963,0.793674161 C13.4850788,0.296529881 12.9965414,-0.0267985214 12.4623931,0.00174912135 L12.4623931,0.00174912135 C11.9394964,-0.00194214302 11.4747239,0.328465149 11.3146628,0.81767189 L8.87268352,8.23296999 L1.20486846,8.23296999 C0.689809989,8.22949161 0.230279943,8.55030885 0.0640800798,9.0294023 C-0.102119784,9.50849575 0.0623083246,10.0383495 0.472274662,10.3447701 L6.69932193,14.9763317 L4.25734261,22.4396253 C4.08483744,22.9295881 4.25922828,23.4727606 4.68662933,23.7767181 C5.11403038,24.0806756 5.69357086,24.0736812 6.11324689,23.7595003 L12.6333317,18.9599546 L19.1778362,23.7595003 C19.381674,23.9119158 19.6299003,23.9960316 19.8860103,23.9994776 C20.2758842,24.0048539 20.6439728,23.8232161 20.8724402,23.5127115 C21.1009077,23.202207 21.1610972,22.8017824 21.0337405,22.4396253 L18.5917612,14.9763317 L24.6967095,10.3207724 C25.0258477,9.95783882 25.0937839,9.43328063 24.8676481,9.0008973 Z"
            style="fill: url(&quot;#bv_inline_ratings_star_filled_${ i }_${ starPersentage }.00_sjIwscqG8u&quot;) !important;">
        </path>
        <defs>
            <linearGradient id="bv_inline_ratings_star_filled_${ i }_${ starPersentage }.00_sjIwscqG8u" x1="${ starFilling }%" y1="0%" x2="100%"
                y2="0%">
                <stop offset="0%" style="stop-color: rgb(24, 55, 98); stop-opacity: 1;"></stop>
                <stop offset="1%" style="stop-color: rgb(229, 229, 229); stop-opacity: 1;"></stop>
            </linearGradient>
        </defs>
    </svg>`;
}

starsHTML +=
            `</span>
        </div>
    </div>
    <div class="ins-star-rating" aria-hidden="true">
        <div class="bv_text">0.0</div>
    </div>
    <div class="ins-review-count" aria-hidden="true">
        <div class="bv_text">(0)</div>
    </div>
</div>`;

recommenderItem.global.itemContainer.find(selectors.productReview).remove();
recommenderItem.global.itemContainer.find(selectors.wrapArea).prepend(starsHTML);
recommenderItem.global.itemContainer.find(selectors.starRating).text(rating.toFixed(1));
recommenderItem.global.itemContainer.find(selectors.reviewCount).text(`(${ reviewCounts })`);
recommenderItem.global.itemContainer.find(selectors.secondImage).attr('src', secondPictureURL);
recommenderItem.global.itemContainer.find(selectors.styleImage).attr('src', styleImageSrc);

$price.text($price.text().replace(/\s/g, ''));
$discount.text($discount.text().replace(/\s/g, ''));