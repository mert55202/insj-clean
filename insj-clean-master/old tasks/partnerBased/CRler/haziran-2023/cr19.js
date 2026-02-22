/* OPT-105097 START */
(function (self) {
    'use strict';

    var builderId = 15169;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var classes = {
        style: 'ins-style-' + variationId,
        outer: 'ins-banner-outer-' + variationId,
        inner: 'ins-banner-inner-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    var productsList = ['1209483', '1209422', '1217011', '1222708', '1218184', '1217372', '1222618', '1222707', '1222706', '1217379', '1217371', '1221522', '1222621', '1221785', '1221611', '1222705', '1218175', '1221524', '1221780', '1222454', '1221513', '1221514', '1217370', '1221520', '1222884', '1221515', '1221781', '1221612', '1221516', '1221784', '1221523', '1221788', '1221518', '1221504', '1221512', '1222455', '1221521', '1223205', '1221506', '1221610', '1221525', '1221509', '1221519', '1221507', '1221505', '1221786', '1221517', '1221787', '1223206', '1221799', '1221511', '1221510', '1221508', '1221608', '1222620', '1222457', '1222453', '1222653', '1221605', '1221606', '1221607', '1222456', '1222458'];

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.addStyle();
            self.buildHTML();
            self.setEvents();
        } else {
            Insider.dom('.product-box').each(function (index, productBox) {
                var hasProductId =
                    productsList.indexOf(Insider.dom('.product-box .product-image a', productBox)
                        .attr('data-gtm-event-ext') || 0) > -1;

                if (!Insider.storage.localStorage.get('sp-camp-' + variationId) && hasProductId) {
                    Insider.campaign.custom.show(variationId);
                }
            });
        }

    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.outer).remove();
    };

    self.addStyle = function () {
        var style =
            selectors.outer + '{' +
            'font-size: 13px;' +
            'padding: 4px;' +
            'background-color: #090 !important;' +
            'color: #fff;' +
            'white-space: nowrap;' +
            '}' +
            selectors.inner + '{' +
            'font-size: 17px !important;' +
            'font-weight: 700;' +
            '}' +
            '@media (orientation: landscape) {' +
            selectors.outer + '{' +
            'font-size: 11px !important;' +
            '}' +
            selectors.inner + '{' +
            'font-size: 14px !important;' +
            '}' +
            '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = function () {
        /* ZEN-82786 START */
        if (Insider.dom('article[data-product-id]').exists()) {
            Insider.dom('article[data-product-id]').each(function (index, productBox) {
                /* OPT-117602 START */
                var productPrice = parseFloat(Insider.dom('.price.product-teaser-price', productBox).text() || '0');
                var hasProductId = productsList.indexOf(productBox.dataset.modelnumber) > -1;
                /* OPT-117602 END */

                if (productPrice && hasProductId) {
                    /* OPT-117602 START */
                    var discountPercentage = 10;
                    var html =
                        '<div class="' + classes.outer + ' ' + classes.goal + '">' +
                            'Sepette <span class="' + classes.inner + '">' + (((100 - discountPercentage) * productPrice) / 100).toFixed(3) + ' TL</span>' +
                        '</div>';
                    /* OPT-117602 END */

                    Insider.dom('.wrapper-price', productBox).append(html);

                    Insider.campaign.custom.show(variationId);
                }
            });
        }
        /* ZEN-82786 END */
        else {
            Insider.dom('.product-box').each(function (index, productBox) {
                /* OPT-117602 START */
                var productPrice = Insider.dom('.product-box-bottom .bottom .price-main .mm-price', productBox).text()
                    .split(' ')[0] || 0;
                var productId = ((Insider.dom('.product-box .product-image a', productBox)
                    .attr('data-gtm-event-ext') || '').split('product') || [])[1] || 0;
                var hasProductId = productsList.indexOf(productId) > -1;
                /* OPT-117602 END */
                var parsedPrice = parseFloat(productPrice) || 0;

                if (productPrice && hasProductId) {
                    var discountPercentage = 10;
                    var html =
                        '<div class="' + classes.outer + ' ' + classes.goal + '">' +
                        'Sepette <span class="' + classes.inner + '">' + ((100 - discountPercentage) * parsedPrice) / 100 + '  TL</span>' +
                        '</div>';

                    Insider.dom('.product-box-bottom .bottom .mm-club-box', productBox).append(html);

                    Insider.campaign.custom.show(variationId);
                }
            });
        }
    };

    self.setEvents = function () {
        Insider.eventManager.once('touchend.ins:pagination:105097', 'ul.pagination', function () {
            setTimeout(function () {
                self.init();
            }, 2500);
        });
    };

    setTimeout(function () {
        self.init();
    }, 2000);
})({});

false;
/* OPT-105097 END */