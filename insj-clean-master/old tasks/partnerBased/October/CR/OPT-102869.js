/* OPT-82663 START */
(function (self) {
    var builderId = 900; /* OPT-102869 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId); /* OPT-102869 */
    var partnerElementSelector = '.product-image-photo';

    self.init = function () {
        self.setProductImages(); /* OPT-102869 */

        if (!isControlGroup) { /* OPT-102869 */
            self.changeProductImages();
        }
    };

    self.setProductImages = function () {
        Insider.dom(partnerElementSelector).accessNodes(function (element) { /* OPT-102869 */
            var elementHoverData = Insider.dom(element).attr('data-image-hover');

            if (elementHoverData !== undefined) {
                /* OPT-102869 START*/
                Insider.dom(element).closest('li.product-item').addClass('sp-custom-' + variationId + '-1');

                !isControlGroup && Insider.dom(element).attr('src', elementHoverData);
                /* OPT-102869 END*/
            }
        });
    };

    self.changeProductImages = function () {
        var changeImage;

        Insider.eventManager.once('mouseover.hover:action:' + variationId, partnerElementSelector, function (event) {
            var $targetElement = Insider.dom(event.target);
            var actualData = $targetElement.attr('data-image');

            changeImage = setInterval(function () {
                if (actualData !== undefined) {
                    $targetElement.attr('src', actualData);
                }
            }, 100);
        });

        Insider.eventManager.once('mouseout.left:action:' + variationId, partnerElementSelector, function (event) {
            var $targetElement = Insider.dom(event.target);
            var hoverData = $targetElement.attr('data-image-hover');

            if (hoverData !== undefined) {
                $targetElement.attr('src', hoverData);
            }

            clearInterval(changeImage);
        });
    };

    self.init();
})({});

true;
/* OPT-82663 END */