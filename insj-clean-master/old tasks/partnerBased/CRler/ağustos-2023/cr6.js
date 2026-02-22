(function (self) {
    'use strict';

    /* OPT-104115 START */
    var message = Insider.systemRules.call('getLang') ===
        'fr_FR' ? '*à l\'achat de deux articles' : '*bij aankoop van twee artikelen';
    var isCampaignShownBefore = false;
    var isMobile = Insider.browser.isMobile();
    /* OPT-104115 END */

    var discountRate = 0.50;
    var discountedItemIds = [
        /* OPT-104115 START */
        'V17515',
        '6L6W01',
        '616402',
        'KXJA01',
        'ZH4801',
        'K6MG04',
        'Z9F201',
        '6F4901'
        /* OPT-104115 END */
    ];
    /* OPT-71725 End */

    /* OPT-104115 START */
    var builderId = isMobile ? 493 : 492;

    if (Insider.browser.isTablet()) {
        builderId = 494;
    }
    /* OPT-104115 END */

    var variationId = Insider.campaign.userSegment.segments[builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');
    var isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var isOnMainPage = Insider.systemRules.call('isOnMainPage');

    var classes = {
        style: 'ins-style-' + variationId,
        discountPrice: 'ins-discount-price-' + variationId,
        textMessage: 'ins-text-message-' + variationId,
        joinGoal: 'sp-custom-' + variationId + '-1' /* OPT-104112 */
    };

    var selectors = {
        normalPrice: '[data-test-id="product_price"]',
        rangedPrice: '[data-test-id="product_price_range"]',
        productBrief: '.elc-product-brief',
        productPrice: '.js-product-full .elc-product-prices-wrapper:last'
    };

    self.init = function () {
        self.reset();
        self.processItems();

        if (!isControlGroup) {
            self.setEvents();
        }

    };

    self.reset = function () {
        Insider.dom('.' + classes.style + ' ,.' + classes.discountPrice + ' ,.' + classes.textMessage).remove();
    };

    self.processItems = function () {
        Insider.fns.onElementLoaded(selectors.normalPrice, function () { /* OPT-104112 */
            Insider.dom(selectors.normalPrice).nodes.forEach(function (item) {
                var $item = Insider.dom(item);

                if (self.isItemDiscounted($item)) {
                    /* OPT-71725 */
                    var discountPrice = isOnMainPage && $item.text().indexOf('-') > -1 ?
                        self.calculateRangedDiscount($item) : self.calculateDiscount($item.text());

                    self.addHtml(discountPrice, isOnMainPage ? selectors.normalPrice :
                        '.elc-price-formatted-wrapper', $item);

                    isCampaignShownBefore = true;
                }
            });
        }).listen();

        Insider.fns.onElementLoaded(selectors.normalPrice, function () {
            Insider.dom(selectors.rangedPrice).nodes.forEach(function (item) {
                var $item = Insider.dom(item);

                if (self.isItemDiscounted($item)) {
                    var discountPrice = self.calculateRangedDiscount($item);

                    self.addHtml(discountPrice, '.elc-product-price-range', $item);
                }
            });
        }).listen();
    };

    self.isItemDiscounted = function ($item) {
        var currentItemId;
        var productImageTagSelector = isMobile ? '.slick-current img' : '.elc-product-image-list img'; /* OPT-104112 */

        if (Insider.systemRules.call('isOnProductPage')) { /* OPT-104112 */
            if ($item.parents('.elc-product-full').exists()) {
                currentItemId = (($item.parents('.elc-product-full').find(productImageTagSelector)
                    .attr('src') || '').split('sku_')[1] || '').split('_')[0] || ''; /* OPT-104112 */
            }
        } else if (isOnCategoryPage) {
            /* OPT-104112 START */
            currentItemId = $item.parents(selectors.productBrief).find('.elc-shade-image').attr('data-sku-id') || '';

            if (!currentItemId) {
                currentItemId = (($item.parents(selectors.productBrief).find('img').attr('data-src') || '')
                    .split('sku_')[1] || '').split('_')[0] || '';
            }
            /* OPT-104112 END */
        } else if (isOnMainPage) {
            currentItemId = (($item.parents(selectors.productBrief).find('img')
                .attr('data-src') || '').split('sku_')[1] || '').split('_')[0] || ''; /* OPT-104112 */
        }

        return discountedItemIds.indexOf(currentItemId) > -1; /* OPT-71725 */
    };

    self.calculateRangedDiscount = function ($item) {
        var price = $item.text();
        var firstPrice = price.split('-')[0].trim();
        var lastPrice = price.split('-')[1].trim();

        return self.calculateDiscount(firstPrice) + ' - ' + self.calculateDiscount(lastPrice);
    };

    /* OPT-71725 Start */
    self.calculateDiscount = function (price) {
        var productPrice = price.replace('€', '').replace(',', '.');

        return ('€' + (productPrice - Number(productPrice * discountRate)).toFixed(2)).replace('.', '.');
    };
    /* OPT-71725 End */

    self.addHtml = function (discountPrice, appendElement, $item) {
        /* OPT-104112 START */
        if (!isCampaignShownBefore) {
            Insider.campaign.custom.show(variationId);
        }
        /* OPT-104112 END */

        if (!isControlGroup) {/* OPT-104112 START*/
            var discountPriceHTML = '<h4 class="' + classes.discountPrice + ' ' + classes.joinGoal + '">'
                + discountPrice + ' *' + '</h4>';
            var textMessage = '<div class="' + classes.textMessage + ' ' + classes.joinGoal + '">' + message + '</div>'; /* OPT-104112 END */

            if (appendElement === '.elc-product-price-range') {
                Insider.dom($item).append(discountPriceHTML); /* OPT-104112 */
            } else {
                isOnMainPage ? Insider.dom($item).append(discountPriceHTML) :
                    Insider.dom(appendElement, $item).append(discountPriceHTML); /* OPT-104112 */
            }

            Insider.dom($item).after(textMessage); /* OPT-104112 */

            self.addCss();
        }
    };

    self.addCss = function () {
        Insider.fns.onElementLoaded(selectors.normalPrice, function () { /* OPT-104112 */
            Insider.dom('head').append(
                '<style class="' + classes.style + '">' +
                '.' + classes.discountPrice + '{color: red;font-weight: 600;' +
                (!isOnMainPage ? 'display: inline-block;text-decoration: none;' : '') +
                '</style>'
            );

            Insider.dom('.js-product-full .' + classes.discountPrice).css('font-size', '26px');
            Insider.dom('.js-add-to-bag-sku-inventory-status-message').css('margin-top', '20px')
                .addClass('ins-margin-top-' + variationId);

            isOnMainPage ?
                Insider.dom('.ins-discount-price-' + variationId).parent().find('.product-price').css({
                    'text-decoration': 'line-through',
                    'text-decoration-color': 'red'
                }).addClass('ins-text-decoration-' + variationId) :
                Insider.dom('.ins-discount-price-' + variationId).parent().css({
                    'text-decoration': 'line-through',
                    'text-decoration-color': 'red'
                }).addClass('ins-text-decoration-' + variationId);
        }).listen();
    };

    self.setEvents = function () {
        (Insider.__external.ajaxListener || Insider.fns.noop)(function (url, response, method) {
            if (isOnCategoryPage && method === 'POST' && url.indexOf('/rpc/jsonrpc.tmpl?dbgmethod=prodcat') > -1) {
                self.init();
            }
        });

        /* OPT-104112 START */
        /*if (Insider.systemRules.call('isOnProductPage')) {
            var originalPrice = Insider.dom(selectors.productPrice).text().trim();
        
            Insider.eventManager.once('DOMSubtreeModified.price:' + variationId, selectors.productPrice,
                function () {
                    setTimeout(function () {
                        if (Insider.dom(selectors.productPrice).text() !== originalPrice) {
                            originalPrice = Insider.dom(selectors.productPrice).text();
        
                            self.init();
                        }
                    }, 150);
                });
        }*/

        if (isOnProductPage) {
            Insider.eventManager.once('DOMSubtreeModified.listen:variant:change' + variationId,
                'div[role="combobox"], .elc-product-shades-view-button',
                Insider.fns.debounce(function () {
                    self.init();
                }), 1000
            );
        }

        if (isOnMainPage || isOnCategoryPage) {
            Insider.eventManager.once('DOMSubtreeModified.listen:img:upload:' + variationId,
                selectors.productBrief + ' img',
                Insider.fns.debounce(function () {
                    self.init();
                }), 1000
            );
        }
        /* OPT-104112 END */

        Insider.eventManager.once('click.size:' + variationId, '.slick-list', function () {
            setTimeout(function () {
                self.init();
            }, 150);
        });
    };

    self.init();
}) ({});

false;