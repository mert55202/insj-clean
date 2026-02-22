const recommenderItem = this.global.itemContainer;
let flagsHTML = '';

const badges = {
    'flag-new': 'https://image.useinsider.com/shopat24/defaultImageLibrary/new-1682547205.png',
    'flag-bestseller': 'https://image.useinsider.com/shopat24/defaultImageLibrary/bestseller-1682547244.png',
    'flag-flashsale': 'https://image.useinsider.com/shopat24/defaultImageLibrary/flashsale_icon%20%281%29-1682547365.png',
    'bo-client': 'https://image.useinsider.com/shopat24/defaultImageLibrary/1GET1-th-1682547227.png',
};

[].forEach((element) => {
    flagsHTML += `<img class="ins-flag ins-'${ element }" src="${ badges[element] }" alt=""></img>`;
});

recommenderItem.find('.ins-flag').remove();
recommenderItem.find('.ins-image-box').append(flagsHTML);
recommenderItem.find('.ins-percentage-icon').addClass('ins-show-item');

recommenderItem.find('div[data-element-name="Dynamic Badge"]').parent().parent()
    .addClass('ins-custom-discount-badge');

const $discount = recommenderItem.find('div[data-element-name="Dynamic Badge"] p');

$discount.text($discount.text().replace(/\s/g, ''));