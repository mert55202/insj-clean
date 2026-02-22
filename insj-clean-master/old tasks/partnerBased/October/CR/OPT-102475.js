/* OPT-101946 START */
(function (self) {
    'use strict';

    var builderId = 138;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        wrapper: 'ins-wrapper-' + variationId,
        container: 'ins-container-' + variationId,
        product: 'ins-product-' + variationId,
        productDetail: 'ins-product-detail-' + variationId,
        image: 'ins-image-' + variationId,
        info: 'ins-info-' + variationId,
        title: 'ins-title-' + variationId,
        subtitle: 'ins-subtitle-' + variationId,
        price: 'ins-price-' + variationId,
        addToCart: 'ins-add-to-cart-' + variationId,
        selection: 'ins-selection-' + variationId,
        size: 'ins-size-' + variationId,
        button: 'ins-button-' + variationId,
        style: 'ins-style-' + variationId,
        active: 'ins-active-' + variationId,
        infoAuthor: 'ins-author-' + variationId,
        goal: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.buildCSS();
        self.buildHTML();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ',' + selectors.style).remove();
    };

    self.buildCSS = function () {
        var style =
        selectors.active + ' {' +
            'display: block !important;' +
        '}' +
        selectors.wrapper + ' {' +
            'font-family: "Gotham-Medium",Arial,"Helvetica Neue",Helvetica,sans-serif;' +
            'display: none;' +
            'width: 1100px;' +
            'height: 110px;' +
            'background-color: #ffffff;' +
            'position: fixed;' +
            'bottom: -40px;' +
            'transform: translate(-50%, -50%);' +
            'left: 50%;' +
            'z-index: 99999;' +
            'box-shadow: 0 0 5px rgba(0,0,0,0.25);' +
        '}' +
        selectors.container + ' {' +
            'height: 100%;' +
            'display: flex;' +
            'justify-content: space-between;' +
            'align-items: center;' +
            'padding: 5px 10px;' +
        '}' +
        selectors.product + ' {' +
            'display: flex;' +
            'height: 100%;' +
            'margin: 23px;' +
            'padding: 7px 0px;' +
        '}' +
        selectors.image + ' {' +
            'height: 100%;' +
        '}' +
        selectors.info + ' {' +
            'display: flex;' +
            'max-width: 300px;' +
            'flex-direction: column;' +
            'justify-content: space-evenly;' +
            'margin-left: 15px;' +
        '}' +
        selectors.title + ' {' +
            'font-size: 19px;' +
            'font-weight: 500;' +
            'display: -webkit-box !important;' +
            '-webkit-line-clamp: 1;' +
            '-webkit-box-orient: vertical;' +
            'text-overflow: ellipsis;' +
            'overflow: hidden;' +
        '}' +
        selectors.subtitle + ' {' +
            'margin: -6px 9px 4px 0 !important;' +
            'font-size: 12px;' +
            'font-weight: 400 !important;' +
            'font-family: "Gotham-Book";' +
        '}' +
        selectors.subtitle + ' a {' +
            'text-decoration: underline !important!;' +
            'font-size: 13px !important;' +
        '}' +
        selectors.infoAuthor + ':after {' +
            'content: "   |   ";' +
            'padding: 5px;' +
        '}' +
        selectors.productDetail + ' {' +
            'text-transform: capitalize;' +
        '}' +
        selectors.price + '{' +
            'font-weight: 900;' +
            'font-size: 21px !important;' +
        '}' +
        selectors.button + ' {' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'padding: 10px 25px;' +
            'background-color: #cf202c;' +
            'border-color: #b91d27;' +
            'font-size: 15px;' +
            'font-weight: 500;' +
            'cursor: pointer;' +
            'border-radius: 35px;' +
            'color: #fff;' +
            'width: 275px;' +
            'margin-right: 35px;' +
        '}' +
        selectors.button + ':hover {' +
            'color: #fff;' +
            'background-color: #84141c;' +
            'border-color: #4a0c10;' +
        '}' +
        '@media (max-width: 1200px) {' +
            selectors.wrapper + ' {' +
                'display: none !important;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = function () {
        var currentProduct = Insider.systemRules.call('getCurrentProduct');
        var buttonText = Insider.dom('.product-ecommerce-buy-shop [title="Add to Cart"]').text().trim(); /* OPT-102475 */
        var infoAuthorText = Insider.dom('.product-details-author:first a:first').text();
        var infoAuthorTUrl = Insider.dom('.product-details-author:first a:first').attr('href');
        var formatText = Insider.dom('.product-details-format:first').text();
        var authorHtml = infoAuthorTUrl ? '<span class="' + classes.infoAuthor + '">' + (infoAuthorText === '' ? '' : 'By ') +
        '<a href="' + infoAuthorTUrl + '">' + infoAuthorText + '</a>' +
        '</span>' : '';

        var html =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.container + '">' +
                '<div class="' + classes.product + '">' +
                    '<img class="' + classes.image + '" src="' + currentProduct.img + '" />' +
                    '<div class="' + classes.info + '">' +
                        '<div class="' + classes.title + '">' + decodeURIComponent(currentProduct.name) + '</div>' +
                        '<div class="' + classes.subtitle + '">' + authorHtml +
                            '<span class=" ' + classes.productDetail + '">' + formatText + '</span>' +
                        '</div>' +
                        '<div class="' + classes.price + '">' + '$' + currentProduct.price + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="' + classes.addToCart + '">' +
                    '<div class="' + classes.selection + '"></div>' +
                    '<div class="' + classes.button + ' ' + classes.goal + '">' + buttonText + '</div>' + /* OPT-102475 */
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(html);
    };

    self.setEvents = function () {
        var addToCartSelector = '.product-ecommerce-buy-shop [title="Add to Cart"]';

        Insider.eventManager.once('click.original:add:to:cart:' + variationId, addToCartSelector, function () {
            self.sendCustomGoal(102);
        });

        Insider.eventManager.once('click.add:to:cart:' + variationId, selectors.button, function () {
            setTimeout(function () {
                Insider.dom(addToCartSelector).click();
            }, 1000);
        });

        Insider.eventManager.once('scroll.scroll:page' + variationId, Insider.fns.debounce(function () {
            if (window.scrollY > 500) {
                Insider.dom(selectors.wrapper).addClass(classes.active);
            } else {
                Insider.dom(selectors.wrapper).removeClass(classes.active);
            }
        }, 50));

    };

    self.sendCustomGoal = function (goalId) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    !Insider.campaign.isControlGroup(variationId) && self.init();

})({});

true;
/* OPT-101946 END */