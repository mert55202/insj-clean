/* OPT-64326 START */
(function (self) {
    var builderId = 211;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var storageName = 'ins-colecao-product-count-' + variationId;
    var colecaoProductIds = Insider.storage.localStorage.get(storageName) || [];
    var productCount = colecaoProductIds.length;
    var classes = {
        style: 'ins-custom-style-variationId',
        popupWrapper: 'ins-popup-wrapper-variationId',
        popupArrow: 'ins-popup-arrow-variationId',
        popupContent: 'ins-popup-content-variationId',
    };
    var selectors = {
        addToCartButton: '.vtex-flex-layout-0-x-flexRow--product__buy .vtex-button'
    };

    self.init = function () {
        self.convertClassToSelector();
        self.reset();

        if ((self.checkCollection() ||
            window.location.href.indexOf('hopelingerie.com.br/voce-de-calcinha-nova') > -1) &&
            !isControlGroup && 6 > productCount && productCount > 0) {
            self.setCss();
            self.buildHtml();
        }

        self.setEvents();

        return (self.checkCollection() ||
            window.location.href.indexOf('hopelingerie.com.br/voce-de-calcinha-nova') > -1) &&
            6 > productCount && productCount > 0;
    };

    self.convertClassToSelector = function () {
        Object.keys(classes).forEach(function (key) {
            classes[key] = classes[key].replace(/variationId/g, variationId);
            selectors[key] = '.' + classes[key];
        });
    };

    self.reset = function () {
        Insider.dom([selectors.style, selectors.popupWrapper].join(',')).remove();
    };

    self.setCss = function () {
        var minicartOffset = Insider.dom('.vtex-minicart-2-x-minicartIconContainer').offset();
        var style = (
            selectors.popupWrapper + ' {' +
            '    position: absolute;' +
            '    height: 80px;' +
            '    width: 300px;' +
            '    background: #e06a6a;' +
            '    top: 54px;' +
            '    left: ' + (((minicartOffset || {}).left || 260) - 260) + 'px;' +
            '    display: flex;' +
            '    align-items: center;' +
            '    z-index: 998;' +
            '  }' +
            '  ' +
            selectors.popupContent + ' {' +
            '    font-family: Museo Sans,-apple-system,BlinkMacSystemFont,avenir next,avenir,helvetica neue,helvetica,ubuntu,roboto,noto,segoe ui,arial,sans-serif;' +
            '    font-weight: 400;' +
            '    color: #fff;' +
            '    margin: 0 40px;' +
            '    width: 100%;' +
            '    text-align: center;' +
            '  }' +
            '  ' +
            selectors.popupArrow + ' {' +
            '    width: 0;' +
            '    height: 0;' +
            '    border-left: 8px solid transparent;' +
            '    border-right: 8px solid transparent;' +
            '    border-bottom: 8px solid #e06a6a;' +
            '    position: absolute;' +
            '    top: -8px;' +
            '    left: 87%;' +
            '  }');

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var message = self.getMessage();

        Insider.dom('.vtex-minicart-2-x-minicartWrapperContainer').after(
            '<div class="' + classes.popupWrapper + '">' +
            '   <div class="' + classes.popupArrow + '"></div>' +
            '   <div class="' + classes.popupContent + '">' + message + '</div>' +
            '</div>');
    };

    self.setEvents = function () {
        Insider.eventManager.once('mousedown.ins:add:to:cart:' + variationId, selectors.addToCartButton,
            function (event) {
                if (event.button === 0 && self.checkCollection() && productCount < 6) {
                    colecaoProductIds.push(Insider.systemRules.call('getCurrentProduct').id);

                    Insider.storage.set({
                        name: storageName,
                        value: colecaoProductIds,
                        expires: 45
                    });

                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, 40, true);
                    }
                }
            });

        Insider.eventManager.once('cart:amount:update.add:to:cart:' + variationId, function () {
            colecaoProductIds.forEach(function (productId) {
                var hasColecaoProduct = (Insider.storageAccessor.cartProductList().productList || []).some(
                    function (product) {
                        return product.id === productId;
                    });

                if (!hasColecaoProduct) {
                    colecaoProductIds = colecaoProductIds.filter(function (colecaoProductId) {
                        return colecaoProductId !== productId;
                    });
                }
            });

            Insider.storage.set({
                name: storageName,
                value: colecaoProductIds,
                expires: 45
            });
        });

        Insider.eventManager.once('resize.ins:resize:window:' + variationId, window, function () {
            colecaoProductIds = Insider.storage.localStorage.get(storageName) || [];
            productCount = colecaoProductIds.length;

            self.init();
        });
    };

    self.checkCollection = function () {
        var collectionFirstName = Insider.dom('.vtex-product-specification-badges-0-x-badgeText--collection:eq(0)')
            .text().trim().toLowerCase();
        var collectionSecondName = Insider.dom('.vtex-product-specification-badges-0-x-badgeText--collection:eq(1)')
            .text().trim().toLowerCase();
        var identifierValue = Insider.dom('.vtex-product-identifier-0-x-product-identifier__value').text().trim();
        var idStatus = [3784, 3584, 3884, 3773, 3473].some(function (id) {
            return identifierValue.indexOf(id) > -1;
        });

        return collectionFirstName.indexOf('coleção') > -1 &&
            (collectionSecondName.indexOf('touch') > -1 || collectionSecondName.indexOf('happy') > -1) && idStatus;
    };

    self.getMessage = function () {
        return productCount < 3 ? 'Compre mais ' + (3 - productCount) + ' calcinha(s) da promoção e <b>PAGUE R$102</b>' :
            'Compre mais ' + (6 - productCount) + ' calcinha(s) da promoção e <b>PAGUE R$198</b>';
    };

    return self.init();
})({});
/* OPT-64326 END */