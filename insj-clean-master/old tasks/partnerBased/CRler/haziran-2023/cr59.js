/* OPT-119396 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 1984 : 1985;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    /* OPT-125550 START */
    var storageName = 'ins-products-from-filter-d68048-' + variationId;
    var storageData = Insider.storage.localStorage.get(storageName) || {};
    /* OPT-125550 END */
    var isOnCartPage = Insider.systemRules.call('isOnCartPage');
    var eventType = isDesktop ? 'click' : 'touchend';
    var appendLocation = isOnCartPage ? 'div[data-qa=freight-and-delivery-container]' : '#cep-box';

    /* OPT-125550 START */
    var config = {
        redirectURL: 'https://www.extra.com.br/?Filtro=D68048&Ordenacao=_MaisVendidos&icid=166457_hp_stc_c7_ps1_b0_pb1',
        imageURLs: {
            button: 'https://image.useinsider.com/extra/defaultImageLibrary/button-1686072691.png',
            pack: 'https://image.useinsider.com/extra/defaultImageLibrary/car-1686072697.png',
            logo: 'https://image.useinsider.com/extra/defaultImageLibrary/carv3-1686262716.png',
            threshold: 'https://image.useinsider.com/extra/defaultImageLibrary/text-1686072707.png',
        },
        textFirstPart: 'Faltam ',
        textSecondPart: ' em produtos selecionados para ganhar frete grátis',
        textCompleted: 'Parabéns! Você conseguiu frete grátis!',
    };
    /* OPT-125550 END */

    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId,
        container: 'ins-custom-container-' + variationId,
        packContainer: 'ins-custom-pack-container-' + variationId,
        thresholdContainer: 'ins-custom-threshold-container-' + variationId,
        thresholdText: 'ins-custom-threshold-text-' + variationId,
        buttonContainer: 'ins-custom-button-container-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    /* OPT-125548 START */
    self.init = function () {
        if (variationId) {
            var productId = Insider.systemRules.call('getCurrentProduct').id;

            if ((Insider.systemRules.call('isOnProductPage') &&
                (productId === storageData.selectedProductId ||
                (storageData.productIds || []).indexOf(productId) > -1)) ||
                (isOnCartPage && (storageData.productIds || storageData.selectedProductId))) {
                if (!isControlGroup) {
                    if (isOnCartPage) {
                        self.checkPapumProductsAmount();

                        if (!(storageData.productIds || []).length) {
                            return false;
                        }
                    }

                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                }

                self.setEvents();

                return true;
            }

            if (Insider.fns.getParameter('filtro') === 'd68048') { /* OPT-125550 */
                Insider.eventManager.once(eventType + '.set:storage:with:product:id:' + variationId,
                    'div[data-cy=divContainerGrid] div[data-cy=divProduct]', function (event) {
                        storageData.selectedProductId = (Insider.dom(event.currentTarget).find('a').attr('href') || '')
                            .split('/').pop();

                        self.setStorage(storageData);
                    });
            }
        }

        return false;
    };

    self.checkPapumProductsAmount = function () {
        var totalPrice = 0;
        var tempArray = [];

        Insider.systemRules.call('getPaidProducts').forEach(function (item) {
            if (storageData.selectedProductId === item.id || (storageData.productIds || []).indexOf(item.id) > -1) {
                tempArray.push(item.id);

                totalPrice += item.price * item.quantity;
            }
        });

        storageData.totalAmount = totalPrice.toFixed(2);
        storageData.productIds = tempArray;

        self.setStorage(storageData);
    };

    self.setStorage = function (value) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: value,
            expires: 30
        });
    };
    /* OPT-125548 END */

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
    };

    self.buildCSS = function () {
        /* OPT-125550 START */
        var customStyle =
        selectors.wrapper + ' {' +
            'background-color: #C11926;' +
            'border-radius: 6px;' +
            (isOnCartPage ? 'width: 100%;' : '') +
        '}' +
        selectors.container + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: space-evenly;' +
        '}' +
        selectors.packContainer + ' {' +
            'padding: 6px;' +
        '}' +
        selectors.thresholdContainer + ' {' +
            'padding: 3px;' +
        '}' +
        selectors.thresholdContainer + ' * {' +
            'padding: 3px;' +
        '}' +
        selectors.thresholdContainer + ' img {' +
            'margin: auto;' +
            'display: block;' +
        '}' +
        (!isDesktop && isOnCartPage ? selectors.thresholdContainer + ' img {' +
            'width: auto;' +
            'max-width: 100%;' +
        '}' : '') +
        selectors.thresholdText + ' {' +
            'font-family: Muli, Arial, sans-serif;' +
            'font-size: 0.875rem;' +
            'line-height: 1.5;' +
            'color: #FFFFFF;' +
            'font-weight: 700;' +
            'cursor: default;' +
            'text-align: center;' +
        '}' +
        selectors.buttonContainer + ' {' +
            'padding: 6px 15px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
            'cursor: pointer;' +
        '}' +
        '@media screen and (max-width: 1199px) {' +
            selectors.wrapper + ' {' +
                (isOnCartPage ? '' : 'margin: 0px 16px;') +
            '}' +
        '}' +
        '@media screen and (max-width: 668px) and (orientation: landscape) {' +
            selectors.thresholdContainer + ' img {' +
                'width: unset;' +
            '}' +
            selectors.packContainer + ' img {' +
                'width: unset;' +
            '}' +
        '}';
        /* OPT-125550 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        /* OPT-125550 START */
        var $appendLocation = Insider.dom(appendLocation);
        var isPortrait = (!isDesktop && isOnCartPage && $appendLocation.width() < 450) ||
        window.innerHeight > window.innerWidth;
        var differentToThreshold = (69.90 - Number(storageData.totalAmount || 0)).toFixed(2);
        /* OPT-125550 END */
        var thresholdText = differentToThreshold < 0 ? config.textCompleted :
            config.textFirstPart + 'R$ ' + differentToThreshold.replace('.', ',') + config.textSecondPart;

        var outerHTML =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.container + '">' +
                '<div class="' + classes.packContainer + '">' +
                    '<img src="' + config.imageURLs.pack + '">' +
                '</div>' +
                '<div class="' + classes.thresholdContainer + '">' +
                    '<img src="' + config.imageURLs.logo + '">' +
                    '<img src="' + config.imageURLs.threshold + '">' +
                    '<div class="' + classes.thresholdText + '">' + thresholdText + '</div>' +
                '</div>' +
                (isPortrait ? '</div>' : '') +
                '<div class="' + classes.buttonContainer + ' ' + classes.goal + '">' +
                        '<img src="' + config.imageURLs.button + '">' +
                '</div>' +
            (isPortrait ? '' : '</div>') +
        '</div>';

        $appendLocation.after(outerHTML); /* OPT-125550 */
    };

    /* OPT-125550 START */
    self.setEvents = function () {
        if (Insider.systemRules.call('getTotalCartAmount') === 0 && storageData.totalAmount) {
            delete storageData.totalAmount;

            self.setStorage(storageData);
        }

        if (!isControlGroup) {
            isOnCartPage && Insider.eventManager.once('cart:amount:update.' + variationId,
                Insider.fns.debounce(function () {
                    self.checkPapumProductsAmount();
                }, 250));

            !isDesktop && Insider.eventManager.once('resize.landscape:' + variationId, window,
                Insider.fns.debounce(function () {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                }, 100));

            Insider.eventManager.once(eventType + '.redirect:page:' + variationId,
                selectors.buttonContainer, function () {
                    window.location.href = config.redirectURL;
                });
        }
    };
    /* OPT-125550 END */

    return self.init();
})({});
/* OPT-119396 END */

