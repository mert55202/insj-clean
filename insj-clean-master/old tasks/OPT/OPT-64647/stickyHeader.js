/* OPT-64647 START */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 674 : 673;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var classes = {
        style: 'ins-custom-style-' + variationId,
        stickyWrapper: 'ins-sticky-wrapper-' + variationId,
        stickyImage: 'ins-sticky-image-' + variationId,
        stickyName: 'ins-sticky-name-' + variationId,
        stickyCta: 'ins-sticky-addToCart-' + variationId,
        stickyPrice: 'ins-sticky-price-' + variationId,
        stickyRight: 'ins-sticky-right-' + variationId,
    };

    self.init = function () {
        self.reset();

        if (!isControlGroup) {
            self.setCss();
            self.buildHtml();

            Insider.dom('.' + classes.stickyWrapper).hide();
        }

        self.setEvents();

        return true;
    };

    self.reset = function () {
        Insider.dom('.' + classes.stickyWrapper + ', .' + classes.style).remove();
    };

    self.setCss = function () {
        var style = isMobile ? (
            '.' + classes.stickyWrapper + ' {' +
            '   display: flex;' +
            '   align-items: center;' +
            '   padding: 0 2vw;' +
            '   height: 110px;' +
            '   width: 100%;' +
            '   background: #fff;' +
            '   position: fixed; ' +
            '   left: 0; ' +
            '   bottom: 0; ' +
            '   z-index: 159;' +
            '}' +
            '.' + classes.stickyWrapper + ' .cart-action {' +
            '   width: 100%;' +
            '}' +
            '.' + classes.stickyWrapper + ' .AddToCart {' +
            '   display: flex;' +
            '   justify-content: space-between' +
            '}' +
            '.' + classes.stickyWrapper + ' .limit {' +
            '   text-align: center;' +
            '   font-size: 12px' +
            '}' +
            '.' + classes.stickyWrapper + ' .QtySelector   {' +
            '   -webkit-flex-basis: 50%;' +
            '   -ms-flex-preferred-size: 50%;' +
            '   flex-basis: 50%;' +
            '}' +
            '.' + classes.stickyWrapper + ' .btnAddToCart {' +
            '   -webkit-flex-basis: calc(50% - 10px);' +
            '   -ms-flex-preferred-size: calc(50% - 10px);' +
            '   flex-basis: calc(50% - 10px);' +
            '}') : (
            '.' + classes.stickyWrapper + ' {' +
            '   display: flex;' +
            '   align-items: center;' +
            '   padding: 0 2vw;' +
            '   height: 110px;' +
            '   width: 100%;' +
            '   background: #fff;' +
            '}' +
            '' +
            '.' + classes.stickyImage + ' img {' +
            '   height: 65px;' +
            '}' +
            '' +
            '.' + classes.stickyName + ' {' +
            '   margin: 0;' +
            '   line-height: .9;' +
            '   color: #333;' +
            '   font-family: "MetricWeb-Bold",Verdana,Geneva,Tahoma,sans-serif;' +
            '   font-weight: 400;' +
            '   font-size: 35px;' +
            '   margin-left: 2vw;' +
            '}' +
            '' +
            '.' + classes.stickyCta + ' {' +
            '   margin-left:auto' +
            '}' +
            '.' + classes.stickyCta + ' .QtySelector {' +
            '   display: none;' +
            '}' +
            '' +
            '.' + classes.stickyPrice + ' {' +
            '   font-size: 35px;' +
            '}' +
            '.' + classes.stickyRight + '{' +
            '   display: flex;' +
            '   margin-left: auto;' +
            '}'
        );

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var currentProductInfo = Insider.systemRules.call('getCurrentProduct');
        var addToCartButtonHtml = Insider.dom('.product-main-info .AddToCart').html();
        var productPriceHtml = (Insider.dom('.product-main-info .ProductPrice').getNode(0) || {}).outerHTML || '';
        var appendSelector = isMobile ? 'footer' : '.top-section';
        var stickyContent = (Insider.dom('.PDP .product-main-info .cart-action').getNode(0) || {}).outerHTML || '';

        Insider.dom(appendSelector).append('<div class="' + classes.stickyWrapper + '">' +
            (isMobile ? stickyContent + '</div>' :
                '<div class="' + classes.stickyImage + '"><img src="' + currentProductInfo.img + '"></div> ' +
                '<div class="' + classes.stickyName + '">' + decodeURIComponent(currentProductInfo.name) + '</div> ' +
                '<div class="' + classes.stickyRight + '">' +
                '<div class="' + classes.stickyPrice + '">' + productPriceHtml + '</div> ' +
                '<div class="' + classes.stickyCta + '"> ' + addToCartButtonHtml + '</div> ' +
                '</div>' +
                '</div>'));
    };

    self.setEvents = function () {
        if (isMobile) {
            Insider.eventManager.once('click.ins:add:product:' + variationId, '.' + classes.stickyWrapper + ' .btnAdd',
                function () {
                    self.adjustQuantity('.btnAdd');

                    Insider.dom('.' + classes.stickyWrapper + ' .btnSubtract').prop('disabled', false);
                });

            Insider.eventManager.once('click.ins:substrack:product:' + variationId,
                '.' + classes.stickyWrapper + ' .btnSubtract', function () {
                    self.adjustQuantity('.btnSubtract');
                });
        }

        Insider.eventManager.once('scroll.ins:show:sticky:' + variationId, window, function () {
            var scrollTop = isMobile ? 640 : 525;

            if (Insider.dom(window).scrollTop() > scrollTop) {
                Insider.dom('.' + classes.stickyWrapper).show();
            } else {
                Insider.dom('.' + classes.stickyWrapper).hide();
            }
        });

        Insider.eventManager.once('click.ins:add:to:cart:' + variationId,
            '.' + classes.stickyWrapper + ' .btnAddToCart', function () {
                Insider.dom('.PDP .product-main-info .btnAddToCart').click();

                self.adjustQuantity();

                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, 13, true);
                }
            });
    };

    self.adjustQuantity = function (buttonSelector) {
        if (buttonSelector) {
            Insider.dom('.PDP .product-main-info ' + buttonSelector).click();
        }

        var quantity = Insider.dom('.PDP .product-main-info .txtQty').val();

        Insider.dom('.' + classes.stickyWrapper + ' .txtQty').val(quantity);
    };

    return self.init();
})({});
/* OPT-64647 END */

var builderId = 75;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var isScrolling = false;

setTimeout(function () {
    if (!isScrolling) {
        document.querySelector('#gbefggq5z7').scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'nearest'
        });
    }

}, 10000);

Insider.eventManager.once('scroll.ins:show:sticky:' + variationId, window, function () {
    isScrolling = true;
});

true;