/* OPT-54364 START */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1447 : 1446;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var productId = '32367';
    var cartProductList = Insider.storageAccessor.cartProductList().productList || [];
    var isSpecificProductAdded = cartProductList.some(function (product) {
        return product.id === productId;
    });

    var classes = {
        popup: {
            wrapper: 'ins-popup-wrapper-' + variationId,
            content: 'ins-popup-content-' + variationId,
            closeButton: 'ins-close-button-' + variationId,
            title: 'ins-popup-title-' + variationId,
            submitButton: 'ins-submit-button-' + variationId
        },
        textData: {
            wrapper: 'ins-text-data-wrapper-' + variationId,
            productName: 'ins-product-name-' + variationId,
            input: 'ins-input-' + variationId
        },
        style: 'ins-style-wrapper-' + variationId
    };

    var selectors = {
        popup: {
            wrapper: '.ins-popup-wrapper-' + variationId,
            content: '.ins-popup-content-' + variationId,
            closeButton: '.ins-close-button-' + variationId,
            submitButton: '.ins-submit-button-' + variationId
        },
        style: '.ins-style-wrapper-' + variationId
    };

    self.init = function () {
        if (Insider.systemRules.call('isOnCartPage') && isSpecificProductAdded) {
            if (!isControlGroup) {
                self.reset();
                self.addCss();
                self.buildHtml();
            }
        }

        self.setEvents();
    };

    self.reset = function () {
        Insider.dom([selectors.popup.wrapper, selectors.style].join(',')).remove();
    };

    self.addCss = function () {
    };
    self.buildHtml = function () {

        Insider.dom('head').append(
            '<style class="' + classes.style + '">' +
			'.' + classes.popup.wrapper +
			'{' +
			'position: fixed; z-index: 99; display: flex; left: 0; top: 0; width: 100%; height: 100%;' +
			'overflow: auto; background-color: rgba(0,0,0,0.4);' +
			'}' +
			'.' + classes.popup.content +
			'{' +
			'background-color: #fefefe; margin: auto; padding: 20; ' +
			'border-radius: 5px; text-align: center;width:' + (isMobile ? 90 : 35) + '%;' +
			'}' +
			'.' + classes.popup.closeButton +
			'{' +
			'color: #aaaaaa; float: right; font-size: 28px; font-weight: bold;' +
			'}' +
			'.' + classes.popup.title +
			'{' +
			'text-align: center; font-size: 28px; margin-bottom: 30px; color: #FF3399' +
			'}' +
			'.' + classes.textData.wrapper +
			'{' +
			'font-size: 18px; margin-top: 20px;' +
			'}' +
			'.' + classes.textData.productName +
			'{' +
			'margin-bottom: 5px' +
			'}' +
			'.' + classes.textData.input +
			'{' +
			'max-width: 300px; width: 100% !important; height: 35px !important;' +
			'}' +
			'.' + classes.popup.submitButton +
			'{' +
			'margin-top: 20px; padding: 7px 43px;' +
			'}' +
			'.' + classes.popup.closeButton + ':hover' +
			'{' +
			'color: #000; text-decoration: none; cursor: pointer;' +
			'}' +
			'</style>');
        var specificProduct = self.getProductData();
        var textComponentHtml = '';
        var count = 0;

        while (count < specificProduct.quantity) {
            textComponentHtml +=
				'<div class="' + classes.textData.wrapper + '">' +
				'<p class="' + classes.textData.productName + '"> ' +
				decodeURIComponent(specificProduct.name) +
				'</p>' +
				'<input type="text" class="' + classes.textData.input + '">' +
				'</div>';

            count++;
        }

        Insider.dom('body').append(
            '<div class="' + classes.popup.wrapper + '">' +
			'<div class="' + classes.popup.content + '">' +
			'<span class="' + classes.popup.closeButton + '">&times;</span>' +
			'<p class="' + classes.popup.title + '">Ürün Üzerine Yazılacak Bilgileri Giriniz.</p>' +
			textComponentHtml +
			'<button type="button" class="' + classes.popup.submitButton + '">Gönder</button>' +
			'</div>' +
			'</div>'
        );
    };

    self.getProductData = function () {
        var specificProduct = {};

        cartProductList.some(function (product) {
            if (product.id === productId) {
                specificProduct = product;

                return true;
            }
        });

        return specificProduct;
    };

    self.setEvents = function () {
        var eventName = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(eventName + '.close:popup:' + variationId, selectors.popup.closeButton, function () {
            Insider.dom(selectors.popup.wrapper).remove();
        });

        Insider.eventManager.once(eventName + '.store:data:' + variationId, selectors.popup.submitButton, function () {
            var text = [];

            Insider.dom('.' + classes.textData.input).nodes.forEach(function (element) {
                text.push(Insider.dom(element).val());
            });

            Insider.storage.localStorage.set({
                name: 'ins-text-data-' + variationId,
                value: text.join(','),
                expires: 30
            });

            Insider.dom(selectors.popup.wrapper).remove();

            Insider.dom('.ins-submit-button').trigger('click');
        });
    };

    self.init();
})({});
/* OPT-54364 END */