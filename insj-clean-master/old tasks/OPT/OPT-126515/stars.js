/* OPT-48181 Start */
Insider.__external.recommederCustomisation48181 = function (variationID) {
    var self = {};
    var isMobile = Insider.browser.isMobile();
    var builderID = Insider.campaign.getBuilderIdByVariationId(variationID);
    var selectors = {
        productSelector: '.ins-preview-wrapper-' + variationID + (isMobile ?
            ' .ins-mobile-web-smart-recommender-box-item' : ' .ins-web-smart-recommender-box-item'),
        starCountSelector: '[data-element-name="@product_stars"]',
        promotionTextSelector: '[data-element-name="@product_promotion"]',
        onlyInWatsonsImageSelector: '[data-element-name="@only_watsons_image"]',
        productReviewCountSelector: '[data-element-name="@product_number_of_review"]'
    };

    self.init = function () {
        Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationID + ' .ins-wishlist-button', function () {
            setTimeout(function () {
                self.manageProductAttributes();
                self.event();
            }, 500);
        }).listen();
    };

    self.manageProductAttributes = function () {
        Insider.dom(selectors.starCountSelector + ', ' + selectors.promotionTextSelector + ', ' +
            selectors.onlyInWatsonsImageSelector + ', ' + selectors.productReviewCountSelector).attr('style',
            'display: none !important;');

        Insider.dom(selectors.productSelector).nodes.forEach(function (element, index) {
            var starCount = Number(Insider.dom(selectors.starCountSelector, element).text());
            var productReviewCount = Number(Insider.dom(selectors.productReviewCountSelector, element).text());
            var promotionText = Insider.dom(selectors.promotionTextSelector, element).text();
            var onlyInWatsonsImage = Insider.dom(selectors.onlyInWatsonsImageSelector, element).text();
            var $starContainer = Insider.dom('.ins-product-star-container', element);
            var $promotionElement = Insider.dom('.ins-product-promotion', element);

            Insider.dom('div', $starContainer).remove();
            Insider.dom('.ins-review-count', $starContainer).remove();

            if (starCount) {
                for (var starNumber = 0; starNumber < starCount; starNumber++) {
                    $starContainer.append('<div class="ins-product-star"></div>');
                }

                for (var emptyStar = 0; emptyStar < 5 - starCount; emptyStar++) {
                    $starContainer.append('<div class="ins-product-empty-star"></div>');
                }

                if (productReviewCount) {
                    $starContainer.append('<span class="ins-review-count"> (' + productReviewCount + ')</span>');
                }
            }

            if (promotionText.length) {
                $promotionElement.text(promotionText);
            } else {
                $promotionElement.hide();
            }

            if (onlyInWatsonsImage) {
                Insider.dom('.ins-only-in-watsons', element).css({
                    'background': 'url(' + onlyInWatsonsImage + ')',
                    'background-size': '35px'
                });
            }

            if (isMobile) {
                Insider.dom('.ins-wishlist-button:eq(' + index + ')').insertBefore(
                    '.ins-add-to-cart-wrapper:eq(' + index + ')');
            }
        });
    };

    self.event = function () {
        Insider.eventManager.once('click.smart:recommender:add:to:cart:' + variationID,
            selectors.productSelector + ' .ins-add-product-to-cart-button',
            function () {
                if (typeof Insider.__external.sendCustomGoal === 'function') {
                    Insider.__external.sendCustomGoal(builderID, 50, true);
                }
            });
    };

    self.init();
};

true;
/* OPT-48181 End */