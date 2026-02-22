/* OPT-40709 Start */
(function (self) {
    var builderId = 1365;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-reorder-opt40709-' + variationId;
    var storageData = Insider.storage.get(storageName) || {};
    var classes = {
        goal: 'sp-custom-' + variationId,
        wrapper: 'ins-reorder-wrapper-' + variationId,
        container: 'ins-reorder-container-' + variationId,
        title: 'ins-reorder-title-' + variationId,
        reorderButton: 'ins-reorder-button-' + variationId
    };

    self.init = function () {
        self.setStorageProductsInformation();

        if (!!storageData.products && !storageData.isShownBefore && !Insider.systemRules.call('isOnCartPage') &&
            !Insider.systemRules.call('isOnAfterPaymentPage') && !Insider.fns.hasParameter('checkout')) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildHtml();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.setStorageProductsInformation = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            storageData.products = Insider.storageAccessor.paidProducts();
            storageData.isShownBefore = false;

            self.setStorage();
        }
    };

    self.setStorage = function () {
        Insider.storage.set({
            name: storageName,
            value: storageData,
            expires: 999
        });
    };

    self.reset = function () {
        Insider.dom('.' + classes.wrapper).remove();
    };

    self.buildHtml = function () {
        var helloBarHtml = '<div class="' + classes.wrapper + '"><div class="' + classes.container + '">' +
            '<div class="' + classes.title + '">' +
            '<div>TOISTA EDELLINEN TILAUS</div></div><div class="' + classes.reorderButton + '">' +
            '<div class="' + classes.goal + '"> TILAA UUDELLEEN </div>' +
            '</div></div></div>';

        Insider.dom(helloBarHtml).insertAfter(Insider.dom('.header'));
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.ins:reorder:clicked:' + variationId, '.' + classes.reorderButton,
            function () {
                var buttonElement = Insider.dom('.' + classes.goal);

                storageData.products.forEach(function (product) {
                    for (var i = 0; i < product.quantity; i++) {
                        Insider.systemRules.spAddToCart().addToBasket(product.id);
                    }
                });

                storageData.isShownBefore = true;

                self.setStorage();

                buttonElement.text('Ordering...');

                setTimeout(function () {
                    buttonElement.text('Redirecting...');

                    setTimeout(function () {
                        window.location.href = storageData.products[0].url; /* OPT-98764 */
                    }, 200);
                }, 1000);
            });
    };

    self.init();
})({});

false;
/* OPT-40709 End */