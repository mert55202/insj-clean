/* OPT-60002 START */
(function (self) {
    var builderId = 19;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var selectors = {
        originalPrice: '.ems-prd-price-first',
        discountPrice: '.ems-prd-price-selling'
    };
    var discountGainClass = 'ins-discount-gain-' + variationId;

    self.init = function () {
        var gain = self.getGain();

        self.reset();

        if (gain > 0 && !Insider.campaign.isControlGroup(variationId)) {
            self.buildHtml(gain);
        }

        return gain > 0;
    };

    self.getGain = function () {
        var originalPrice = self.getPrice(selectors.originalPrice);
        var discountPrice = self.getPrice(selectors.discountPrice);

        return parseFloat(originalPrice - discountPrice).toFixed(2);
    };

    self.reset = function () {
        Insider.dom('.' + discountGainClass).remove();
    };

    self.buildHtml = function (gain) {
        var html = '<div class="' + discountGainClass + '">' +
            'Kazancınız: ' + gain.replace('.', ',') + ' TL' +
            '</div>';

        Insider.dom(selectors.discountPrice).after(html);
    };

    self.getPrice = function (selector) {
        var price = Insider.dom(selector).text();

        return parseFloat((price.split(' ')[1] || '').replace(',', '.')) || 0;
    };

    return self.init();
})({});
/* OPT-60002 END */