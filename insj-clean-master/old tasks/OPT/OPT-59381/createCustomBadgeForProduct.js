Insider.__external.createCustomBadgeForProduct = function (builderId, rate) {
    'use strict';

    var self = {};
    var isMobile = Insider.browser.isMobile();
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var productPriceClassName = 'product-price';
    var goalClassName = 'sp-custom-' + variationId + '-1';
    var discountRate = 100 - rate;
    var discount = (Number(Insider.dom('.' + productPriceClassName + ' span:last').text().replace('TL', '')
        .replace(',', '.').trim()) * discountRate / 100).toFixed(2);
    var discountText = 'Sepette %' + rate + ' İndirim: ' + discount + ' TL';

    discount = discount.replace('.', ',');

    self.init = function () {
        self.reset();
        self.appendHtml();
    };

    self.reset = function () {
        isMobile ? Insider.dom('.ins-custom-span').remove() : Insider.dom('.ins-discount-badge').remove();

        Insider.dom('#AddToCartContainer button').removeClass(goalClassName);
    };

    self.appendHtml = function () {
        if (isMobile) {
            Insider.dom('.' + productPriceClassName).after('<span class="ins-custom-span" style="font-weight: bold; font-size: 12px;">Sepette %' + rate + ' İndirim:  <span class="ins-discount-rate">' + discount + ' TL</span></span>');
        } else {
            Insider.dom('.' + productPriceClassName).after('<span class="ins-discount-badge"> ' +
                '<img src="https://image.useinsider.com/hotic/c118/p63Wppo3RAGWg5A4ZYn11549029988.png" style="margin-bottom:5px;margin-right:5px;width:6%;">' + discountText + ' </span>' + '<br><br>');
        }

        Insider.dom('#AddToCartContainer button').addClass(goalClassName);
    };

    return self.init();
};

true;