/* OPT-55045 Start */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 262 : 261;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var selectors = {
        productRowDiv: '.c-product__row',
        priceWrapper: '.c-product__row .c-price',
        oldPriceDiv: '.c-product__row .c-price__val_old',
        newPriceDiv: '.c-product__row .c-price__val_new',
        mobilePriceDiv: '.ins-mobile-price-' + variationId + ' .c-price'
    };
    var classes = {
        discountPriceDiv: 'ins-gain-wrapper-' + variationId,
        mobilePriceWrapper: 'ins-mobile-price-' + variationId,
        goal: 'sp-custom-' + variationId + '-1'
    };

    self.init = function () {
        if (Insider.systemRules.call('isOnProductPage') && Insider.dom(selectors.oldPriceDiv).exists()) {
            if (!isControlGroup) {
                self.reset();
                self.addClass();
                self.createDiscountElement();
            }

            Insider.dom('.add-to-basket').addClass(classes.goal);

            return true;
        }

        return false;
    };

    self.reset = function () {
        if (isMobile) {
            var $productRow = Insider.dom(selectors.priceWrapper).closest(selectors.productRowDiv);

            $productRow.append(Insider.dom(selectors.mobilePriceDiv));

            Insider.dom('.' + classes.mobilePriceWrapper).remove();
        } else {
            Insider.dom('.' + classes.discountPriceDiv).remove();
        }
    };

    self.addClass = function () {
        Insider.dom('head').append('<style class="ins-style-wrapper-' + variationId + '">' +
            '.' + classes.discountPriceDiv + '{' +
            'display: flex;' +
            'align-items: center;' +
            'color: #000;' +
            'font-family: Lato, sans-serif;' +
            'font-size: 14px;' +
            '}' +
            '.' + classes.mobilePriceWrapper + '{' +
            'display: flex;' +
            'flex-direction: column;' +
            'gap: 5px;' +
            '}' +
            '</style>');
    };

    self.createDiscountElement = function () {
        var oldPrice  = self.getPrice(selectors.oldPriceDiv);
        var newPrice  = self.getPrice(selectors.newPriceDiv);
        var discountPrice = oldPrice - newPrice;

        if (discountPrice > 0) {
            self.buildHtml(discountPrice);
        }
    };

    self.getPrice = function (priceSelector) {
        return parseFloat(Insider.dom(priceSelector).text().replace(/\s+/g, '')) || 0;
    };

    self.buildHtml = function (discountPrice) {
        if (isMobile) {
            var $productRow = Insider.dom(selectors.priceWrapper).closest(selectors.productRowDiv);

            $productRow.append('<div class="' + classes.mobilePriceWrapper +
                '"><div class="' + classes.discountPriceDiv + '">' +
                'Экономия: <span> ' + discountPrice + ' ₽</span></div></div>');
            Insider.dom('.' + classes.mobilePriceWrapper).prepend(Insider.dom(selectors.priceWrapper));
        } else {
            Insider.dom(selectors.priceWrapper).append('<div class="' + classes.discountPriceDiv + '" ' +
                'style="margin-left: 20px;">Экономия: <span> ' + discountPrice + ' ₽</span></div>');
        }
    };

    return self.init();
})({});
/* OPT-55045 End */