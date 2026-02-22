/* eslint-disable strict */
/* OPT-45197 Start */
(function (self) {
    var builderId = 90; /* OPT-49631 */
    var goalId = 28;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var selectors = {
        comment: '.netreviews_reviews_section .netreviews_review_part',
        addToCart: '.product-add-to-cart .add'
    };
    var classes = {
        superComment: 'ins-super-comment-' + variationId,
        closeButton: 'ins-close-super-comment-' + variationId
    };
    var $superComment;

    self.init = function () {
        $superComment = Insider.dom(selectors.comment + ' .netreviews_reviews_rate:contains("5/5"):eq(0)')
            .closest(selectors.comment);

        if (!isControlGroup && $superComment.exists()) {
            self.reset();
            self.buildHtml();
            self.setEvents();

            $superComment.addClass(classes.superComment);
        }

        return isControlGroup || Insider.dom(selectors.comment).exists();
    };

    self.reset = function () {
        Insider.dom('.' + classes.closeButton).remove();
    };

    self.buildHtml = function () {
        var $averageRate = Insider.dom('.stock-price .left div:eq(0)');

        Insider.dom('.product-manufacturer-top').before($averageRate).after($superComment);

        $superComment.prepend('<div class="' + classes.closeButton + '">x</div>');
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:super:comment:' + variationId, '.' + classes.closeButton,
            function () {
                Insider.dom('.' + classes.superComment).hide();
            });

        Insider.eventManager.once('click.add:to:cart:' + variationId, selectors.addToCart, function () {
            var currentProductId = (Insider.systemRules.call('getCurrentProduct') || {}).id || 0;
            var cartProducts = Insider.storageAccessor.cartProductList().productList || [];
            var checkProductExists = cartProducts.some(function (product) {
                return product.id === currentProductId;
            });

            if (!checkProductExists) {
                Insider.__external.sendCustomGoal(builderId, goalId, false);
            }
        });
    };

    return self.init();
})({});
/* OPT-45197 End */