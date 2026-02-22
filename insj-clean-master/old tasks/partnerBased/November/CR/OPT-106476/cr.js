/* OPT-106476 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 256 : 255;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isChangeVariant = false;
    var classes = {
        style: 'ins-custom-style-' + variationId,
        previewWrapper: 'ins-preview-wrapper-' + variationId,
        img: 'ins-img-' + variationId,
        stockText: 'ins-stock-' + variationId,
        log: 'sp-custom-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        self.reset();

        var stock = ((insider_object || {}).product || {}).stock || 0;

        if (Insider.systemRules.call('isOnProductPage') && (stock <= 10)) {
            if (!isControlGroup) {
                self.setCss();
                self.buildHtml(stock);
            }

            Insider.campaign.custom.show(variationId);
        }

        self.setEvents();

        return false;
    };

    self.reset = function () {
        Insider.dom([selectors.style, selectors.previewWrapper].join(',')).remove();

        isChangeVariant = false;
    };

    self.setCss = function () {
        var style =
        selectors.previewWrapper + ' {' +
            'width: max-content;' +
            'display: flex;' +
            'position: absolute;' +
            (isMobile ? 'top: -30px;' : 'top: 5px;') +
            'left: 5px;' +
            'background: #fff;' +
            'z-index: 3;' +
            'padding: 2px 10px;' +
            'gap: 10px;' +
            (isMobile ? 'font-size: .8rem; align-items: flex-end;' : '') +
        '}' +
        selectors.img + ' {' +
            'width: 20px !important;' +
        '}' +
        selectors.stockText + ' {' +
            'color: #c51e28 !important;' +
            'font-weight: 600 !important;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function (stock) {
        var html =
        '<div class="' + classes.previewWrapper + '">' +
            '<img class="' + classes.img + '" src="https://image.useinsider.com/defactotr/defaultImageLibrary/alerticon-1669376405.jpeg">' +
            '<div>Son ' +
                '<span class="' + classes.stockText + '">' + stock + '</span>' +
            ' ürün</div>' +
        '</div>';

        var appendSelector = isMobile ? '.product-card__right' : '.product-card__left';

        Insider.dom(appendSelector).prepend(html);
    };

    self.setEvents = function () {
        Insider.eventManager.once('cart:amount:update.cart:update:' + variationId, function () {
            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 12, false);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not function! Variation: ' + variationId);
            }
        });

        Insider.eventManager.once('click.change:variant:' + variationId, '.product-variants__slider .product-card',
            function () {
                isChangeVariant = true;
            });

        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (url.indexOf('/Product/GetPartialProductDetail?id') > -1) {
                    var $response = document.createElement('div');

                    $response.innerHTML = response;

                    if (Insider.dom('.product-card__left', $response).exists() && isChangeVariant) {
                        setTimeout(function () {
                            self.init();
                        }, 1500);
                    }
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not function! Variation: ' + variationId);
        }
    };

    return self.init();
})({});
/* OPT-106476 END */