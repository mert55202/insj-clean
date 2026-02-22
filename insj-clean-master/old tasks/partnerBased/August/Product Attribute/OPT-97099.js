/* OPT-97099 START */
var selectedColor = Insider.dom('.pro_color.selected').attr('data-key');
var selectedSize = Insider.dom('.pro_size.selected').text();
var productColor;

(window.aInsiderSpecs || []).forEach(function (spec) {
    if (selectedColor === (spec.color || '') && selectedSize === (spec.size || '')) {
        productColor = spec.color || '';
    }
});

productColor;
/* OPT-97099 END */

/* OPT-97099 START */
var selectedColor = Insider.dom('.pro_color.selected').attr('data-key');
var selectedSize = Insider.dom('.pro_size.selected').text();
var productSize;

(window.aInsiderSpecs || []).forEach(function (spec) {
    if (selectedColor === (spec.color || '') && selectedSize === (spec.size || '')) {
        productSize = spec.size || '';
    }
});

productSize;
/* OPT-97099 END */

/* OPT-97099 START */
var selectedColor = Insider.dom('.pro_color.selected').attr('data-key');
var selectedSize = Insider.dom('.pro_size.selected').text();
var productStock;

(window.aInsiderSpecs || []).forEach(function (spec) {
    if (selectedColor === (spec.color || '') && selectedSize === (spec.size || '')) {
        productStock = spec.stock || 0;
    }
});

parseInt(productStock);
/* OPT-97099 END */

/* OPT-97099 START */
var selectedColor = Insider.dom('.pro_color.selected').attr('data-key');
var selectedSize = Insider.dom('.pro_size.selected').text();
var productStockId;

(window.aInsiderSpecs || []).forEach(function (spec) {
    if (selectedColor === (spec.color || '') && selectedSize === (spec.size || '')) {
        productStockId = spec.stockId || '';
    }
});

productStockId;
/* OPT-97099 END */

/* OPT-97099 START */
var selectedColor = Insider.dom('.pro_color.selected').attr('data-key');
var selectedSize = Insider.dom('.pro_size.selected').text();
var productImageUrl;

(window.aInsiderSpecs || []).forEach(function (spec) {
    if (selectedColor === (spec.color || '') && selectedSize === (spec.size || '')) {
        productImageUrl = spec.stockImage || '';
    }
});

encodeURI(productImageUrl);
/* OPT-97099 END */