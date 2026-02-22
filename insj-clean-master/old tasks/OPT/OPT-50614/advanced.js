/* OPT-50614 START */
(function (self) {

    var builderId = Insider.browser.isMobile() ? 2092 : 2091;
    var goalId = 116;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');
    var selectors = {
        firstOption: '.dropdown.showattribute-dropdown > li:nth-child(1):not(.ins-clicked-once)',
        firstAttributeItemStar: '.attributes-col .attributes-block .attributes-block-wrapper' +
            ' .attribute-item.attribute-item-1',
        firstAttributeItemSelect: '.cd_attributes__dropdown ul li:first',
        showAttributeDiv: '.atdevshowattribute',
        addToCart: '.ajax_add_to_cart_button, .button-add-product'
    };

    self.init = function () {
        if (!isControlGroup) {
            self.clickFirstOption();
        }

        self.setEvent();
    };

    self.clickFirstOption = function () {
        if (isOnProductPage) {
            Insider.dom(selectors.firstAttributeItemStar).click();
            Insider.dom(selectors.firstAttributeItemSelect).click();
        }

        if (Insider.browser.isMobile()) {
            Insider.dom(selectors.showAttributeDiv).accessNodes(function (wrapper) {
                Insider.dom('select > option:eq(0)', wrapper).attr('selected', true);
            });
        }

        Insider.dom(selectors.firstOption).accessNodes(function (element) {
            Insider.dom(element).click().addClass('ins-clicked-once');
        });
    };

    self.setEvent = function () {
        if (!isControlGroup ) {
            Insider.fns.onElementLoaded(selectors.showAttributeDiv, function () {
                self.clickFirstOption();
            }).listen();

            Insider.eventManager.once('DOMNodeInserted', '.products-container', function (event) {
                if ((event.target.className || '').indexOf('ajax_block_product') > -1) {
                    self.clickFirstOption();
                }
            });
        }

        Insider.eventManager.once('click.ins:add:to:cart:' + variationId, selectors.addToCart,
            function (event) {
                var dataProductID = Insider.dom(event.target).attr('data-id_product') || '0';
                var productQuantityId = Insider.dom('a[data-id-product=' + dataProductID + ']')
                    .attr('data-product-attribute') || '0';

                if (isControlGroup || isOnProductPage ||
                    Insider.dom('.ins-clicked-once[data-id-attribute=' + productQuantityId + ']').exists()) {
                    Insider.goalBuilder.manage({
                        builderId: builderId,
                        variationId: variationId,
                        goalId: goalId,
                        subId: Insider.dateHelper.now(),
                        logType: 'join',
                        goalType: 'rules',
                        selectorString: 'true',
                        expectedMatching: 'true'
                    });
                }
            });
    };

    return self.init();
})({});

true;
/* OPT-50614 END */
