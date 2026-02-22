/* OPT-54364 START */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1447 : 1446;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(
        builderId
    );
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var productId = '32367';
    var cartProductList =
        Insider.storageAccessor.cartProductList().productList || [];
    var isSpecificProductAdded = cartProductList.some(function (product) {
        return product.id === productId;
    });
    var classes = {
        style: 'ins-style-wrapper-ghost-' + variationId,
        ghostButton: 'ins-ghost-button-' + variationId,
        changePosition: 'ins-change-position-' + variationId,
        changeWidth: 'ins-change-width-' + variationId,
    };
    var ghostButtonSelector = '.' + classes.ghostButton;

    self.init = function () {
        if (
            Insider.systemRules.call('isOnCartPage') &&
            isSpecificProductAdded &&
            !Insider.storage.localStorage.get('ins-text-data-' + variationId)
        ) {
            if (!isControlGroup) {
                self.reset();
                self.addCss();
                self.buildHtml();
                self.addClass();
                self.setEvents();
            }
        }
    };

    self.reset = function () {
        Insider.dom(ghostButtonSelector + ', .' + classes.style).remove();
    };

    self.addCss = function () {
        var cssData = isMobile
            ? 'width: 100%; height: 42px; position: absolute; bottom: 0; z-index: 9999999;'
            : 'display: inline-flex; width: 100%; position: absolute; height: 100%; right: 0; cursor: pointer;';

        Insider.dom('head').append(
            '<style class="' +
            classes.style +
            '">' +
            ghostButtonSelector +
            '{' +
            cssData +
            '}' +
            '.' +
            classes.changePosition +
            '{position: relative;}' +
            '.' +
            classes.changeWidth +
            '{width: 100% !important}' +
            '</style>'
        );
    };

    self.buildHtml = function () {
        Insider.dom('.ins-submit-button').after(
            '<div class="' + classes.ghostButton + '"></div>'
        );
    };

    self.addClass = function () {
        if (isMobile) {
            Insider.dom('.Cart-ButtonsBottom .vi-btn.vi-btn--primary').addClass(
                classes.changeWidth
            );
            Insider.dom('.Cart-Footer .Cart-ButtonsBottom').addClass(
                classes.changePosition
            );
        }
    };

    self.setEvents = function () {
        var eventName = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(
            eventName + '.show:campaign:' + variationId,
            ghostButtonSelector,
            function () {
                Insider.campaign.custom.show(variationId);

                setTimeout(function () {
                    self.reset();
                }, 1000);
            }
        );
    };

    self.init();
})({});

false;
/* OPT-54364 END */
