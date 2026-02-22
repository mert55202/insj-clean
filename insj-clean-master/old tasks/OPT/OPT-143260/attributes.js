const productRating = {};

Insider.dom('.rating-label').accessNodes((node, index) => {
    if (index < 2) {
        productRating[Insider.dom(node).text().trim()] =
            productRating[Insider.dom(`.rating-content .rating-value:eq(${ index })`).text().trim()];
    }
});



for (let i = 0; i < 2; i++) {
    productRating[Insider.dom(`.rating-content .rating-label:eq(${ i })`).text().trim()]
    = Insider.dom(`.rating-content .rating-value:eq(${ i })`).text().trim();
}