/* opt-69567 start */
Insider.__external.changePositionOPT69567 = function (variationId) {
    var classes = {
        style: 'ins-custom-styles-' + variationId,
        background: 'ins-custom-background-' + variationId,
        addToCartButton: 'ins-custom-add-to-cart-button-' + variationId,
        quantity: 'ins-custom-quantity-' + variationId,
        productActionWrapper: 'ins-product-actions-' + variationId
    };
    var customStyle = '<style class="' + classes.style + '" type="text/css">' +
        '.' + classes.productActionWrapper + ' {padding-top: 20px; background-color: #f6f6f6; } ' +
        '.' + classes.quantity + ' {display: flex !important; justify-content: center !important;' +
        'margin-bottom: 10px !important;' + (Insider.browser.isMobile() ? '    margin-bottom: 5px !important;' : '')
        + '} </style>';

    Insider.dom('.' + classes.style).remove(); /* OPT-70331 START-END */

    Insider.dom('head').append(customStyle);

    Insider.dom('.product-actions').addClass(classes.productActionWrapper);
    Insider.dom('.variants-and-qty').before(Insider.dom('.add').addClass(classes.addToCartButton));
    Insider.dom('.add').before(Insider.dom('.qty-add').addClass(classes.quantity));

    Insider.dom('.add')
        .wrap('<div class="ins-custom-add-wrapper-' + variationId + ' sp-custom-' + variationId + '-1"></div>');

    var nodesLength = Insider.dom('.product-quantity.clearfix .ins-custom-add-wrapper-' + variationId).nodes.length - 1;

    Insider.dom('.product-quantity.clearfix .ins-custom-add-wrapper-' + variationId)
        .nodes.forEach(function (target, index) {
            if (nodesLength !== index) {
                Insider.dom(target).nodes[index].remove();
            }
        });
};

true;
/* opt-69567 end */