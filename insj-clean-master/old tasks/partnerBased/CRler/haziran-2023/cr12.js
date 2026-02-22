/* OPT-99211 START */
(function (self) {
    var builderId = 1600; /* OPT-116937 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var storageName = 'ins-click-' + variationId;
    var stocks = Number(Insider.dom('.product-quantity-selectbox option').length);
    var isClickedButton = Insider.storage.localStorage.get(storageName) || false;
    var partnerSelector = '.js-availability';

    var classes = {
        container: 'ins-container-' + variationId,
        text: 'ins-text-' + variationId,
        hide: 'ins-hide-' + variationId,
        style: 'ins-style-tag-' + variationId,
        goal: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Object.keys(classes).reduce(function (allClasses, key) {
        allClasses[key] = '.' + classes[key];

        return allClasses;
    }, {});

    self.init = function () {
        self.reset();
        self.setEvents();

        if (isClickedButton && stocks < 4) { /* OPT-116937 */
            self.hideWrapper();
            self.showWrapper();

            if (!isControlGroup) {
                self.buildHtml();
                self.addCSS();
            }
        }
    };

    self.reset = function () {
        Insider.dom(selectors.container + ', ' + selectors.style).remove();
    };

    self.hideWrapper = function () {
        Insider.fns.onElementLoaded('.stock-text-visilabs', function () {
            Insider.dom('.stock-text-visilabs').addClass(classes.hide);

            Insider.dom(selectors.hide).hide();
        }).listen();
    };

    self.buildHtml = function () {
        var $wrapper = Insider.dom(
            '<div class="' + classes.container + '">' +
                '<p class="' + classes.text + '">' +
                    '( Son ' + stocks + ' Ürün )' +
                '</p>' +
            '</div>'
        );

        Insider.dom(partnerSelector).addClass(classes.goal);

        Insider.dom('.variant-ruler-icon-link[class*="mobile"]').after($wrapper); /* OPT-116937 */
    };

    self.showWrapper = function () {
        if (stocks < 4) {
            Insider.campaign.custom.show(variationId);
        }
    };

    self.setEvents = function () {
        Insider.eventManager.once('touchend.change:size:' + variationId,
            '.size-list .size-item.js-size-item.changed-variant',
            function (event) { /* OPT-116937 */
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: 360
                });

                Insider.fns.onElementLoaded('.product-quantity-selectbox', function () {
                    !Insider.dom(event.target).find('.js-product-get-notice.product-get-notice__button')
                        .hasClass('active')
                    && setTimeout(self.init, 500); /* OPT-116937 */
                }).listen();
            });

        Insider.eventManager.once('beforeunload.ins:page:unloaded:' + variationId, window, function () {
            Insider.storage.localStorage.set({
                name: storageName,
                value: false,
                expires: 360
            });
        });

    };

    self.addCSS = function () {
        var styleTag =
                selectors.container + ' {' +
                    'width: 150px;' +
                    'position: relative;' +
                    'z-index: 2147483647;' +
                    'display: inline-block;' +
                    'margin-left: 4px;' +
                    'font-weight: 700;' +
                '} ';

        Insider.dom('<style>').addClass(classes.style).html(styleTag).appendTo('head');
    };

    self.init();
})({});

false;
/* OPT-99211 END */