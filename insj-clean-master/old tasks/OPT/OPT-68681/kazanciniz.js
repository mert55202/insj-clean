/* OPT-68681 START */
(function (self) {
    var builderId = 942;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId) || '008';
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isProductPage = Insider.systemRules.call('isOnProductPage');
    var classes = {
        style: 'ins-custom-style-variationId',
        discountText: 'ins-discount-text-variationId',
    };
    var selectors = {};
    var discount = 0;

    Object.keys(classes).forEach(function (key) {
        classes[key] = classes[key].replace(/variationId/g, variationId);
        selectors[key] = '.' + classes[key];
    });

    self.init = function () {
        self.reset();

        if (isProductPage && self.checkDiscount()) {
            self.setCss();
            self.buildHtml();
        }

        return isProductPage && self.checkDiscount();
    };

    self.reset = function () {
        Insider.dom([selectors.style, selectors.discountText].join(',')).remove();
    };

    self.checkDiscount = function () {
        var currentProduct = Insider.systemRules.call('getCurrentProduct');

        discount = currentProduct.originalPrice - currentProduct.price;

        return discount > 0;
    };

    self.setCss = function () {
        var style = (
            selectors.discountText + '{' +
            '   text-align: center;' +
            '   font-size: 14px;' +
            '   font-weight: 700;' +
            '   margin-top: 10px;' +
            '   letter-spacing: .1em;' +
            '   clear: both;' +
            '   float: right;' +
            '   align-items: flex-end;' +
            '   justify-content: flex-end;' +
            '   display: flex;' +
            '   width: 70%;' +
            '}'
        );

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        Insider.dom('.prices').append('<div class="' + classes.discountText +
            '"> Kazancınız:<span class="price-sales"><span class="salesprice TL" style="color: #48A960;">' +
            discount.toFixed(2).replace('.', ',') + '</span></span></div>');
    };

    return self.init();
})({});
/* OPT-68681 END */