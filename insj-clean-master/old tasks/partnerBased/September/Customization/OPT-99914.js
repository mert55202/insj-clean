/* OPT-37188 Start */
(function (self) {
    var builderId = 414;
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var $addToCartButton = Insider.dom('#product-addtocart-button'); /* OPT-99914 */
    /* var $engravingButton = Insider.dom('.engraving-box .engraving-button');  OPT-99914 */
    var className = {
        addToCart: 'ins-custom-sticky-button-' + variationId,
        /* engraving: 'ins-custom-sticky-engraving-' + variationId, OPT-99914 */
        arrow: 'ins-custom-arrow-position-' + variationId,
        toggleVisible: 'ins-toggle-visible-' + variationId
    };

    self.init = function () {
        self.reset();

        Insider.fns.onElementLoaded($addToCartButton, function () {
            $addToCartButton.addClass('sp-custom-' + variationId.replace('c', '') + '-' + Insider.dateHelper.now());
            /* $engravingButton.addClass('sp-custom-' + variationId.replace('c', '') + '-' + Insider.dateHelper.now()); OPT-99914 */

            !isControlGroup && self.buildHtml();
        }).listen();
    };

    self.reset = function () {
        Insider.dom('.' + className.addToCart).remove();
        /* Insider.dom('.' + className.engraving).remove(); OPT-99914 */
    };

    self.buildHtml = function () {
        var addToCartWidth = '100%';

        /* OPT-99914 START if ($engravingButton.exists()) {
            var mobileEngravingButtonStyle =
                '.' + className.engraving + ' {position: fixed; bottom: 0; left: 0; width: 50%; ' +
                'display: inline-block; padding: 10px; text-align: center; font-size: 14px !important;' +
                ' color: #fff; font-family: inherit; z-index: 99999; line-height: 36px; transition: all 0.3s ease;' +
                'background-color: #3b80ae!important; background-position: 8% 50%; background-repeat: no-repeat; ' +
                '-webkit-transition: all 0.3s ease; -moz-transition: all 0.3s ease; -o-transition: all 0.3s ease; ' +
                'background-image:url(https://intl.royalselangor.com/skin/frontend/puro/puro01/images/personalisation-pen-icon.png);' +
                ' font-weight: bold; } .' + className.toggleVisible + ' {transform: translateY(56px);}';

            Insider.dom('head').append('<style id="ins-mobile-engraving-style-' + variationId + '">' +
                mobileEngravingButtonStyle + '</style>');
            Insider.dom('body').append('<div class="' + className.engraving + '" >' +
                $engravingButton.children('.text-button').text().toUpperCase() + '</div>');

            addToCartWidth = '50%';
        } OPT-99914 END */

        var mobileButtonStyle =
            '.' + className.addToCart + ' {position: fixed; bottom: 0; right: 0; width: ' + addToCartWidth + '; ' +
            'display: inline-block; padding: 10px 0; text-align: center; font-size: 18px !important; color: #fff;' +
            ' font-family: inherit; z-index: 99999; line-height: 36px; background-color: #0b1b59!important; ' +
            '-webkit-transition: all 0.3s ease; -moz-transition: all 0.3s ease; -o-transition: all 0.3s ease;' +
            ' transition: all 0.3s ease; text-transform: uppercase; font-weight: 600; } .' +
            className.toggleVisible + ' {transform: translateY(56px);}';

        Insider.dom('.footer-wrapper #back-top').css('bottom', '60px').addClass(className.arrow);

        Insider.dom('head').append('<style id="ins-mobile-style-' + variationId + '">' +
            mobileButtonStyle + '</style>');
        Insider.dom('body').append('<div class="' + className.addToCart + '">' +
            '<i class="mgp-icon-shopping-bag margin-right-5"></i> ' + $addToCartButton.text().trim() + '</div>'); /* OPT-99914 */

        self.controlPartnerButton(className);
        self.setEvents();
    };

    self.controlPartnerButton = function (classNames) {
        if (variationId === 'c276') {
            if (document.documentElement.scrollTop > $addToCartButton.height() +
                ($addToCartButton.offset() || {}).top ||
                document.documentElement.scrollTop + window.innerHeight < ($addToCartButton.offset() || {}).top) {
                Insider.dom('.' + classNames.addToCart).removeClass(classNames.toggleVisible);
                /* Insider.dom('.' + classNames.engraving).removeClass(classNames.toggleVisible); OPT-99914 */
            } else {
                Insider.dom('.' + classNames.addToCart).addClass(classNames.toggleVisible);
                /* Insider.dom('.' + classNames.engraving).addClass(classNames.toggleVisible); OPT-99914 */
            }
        }
    };

    self.setEvents = function () {
        if (variationId === 'c276') {
            Insider.eventManager.once('scroll.ins:sticky:toggle:visible:' + variationId, window, function () {
                self.controlPartnerButton(className);
            });
        }

        Insider.eventManager.once('click.ins:add:to:cart' + variationId, '.' + className.addToCart, function () {
            $addToCartButton.click();

            /* OPT-99914 START */
            Insider.dom('.' + className.addToCart).text('ADDING...').css('background-color', '#838191', 'important');

            setTimeout(function () {
                Insider.dom('.' + className.addToCart).text('ADDED');

                setTimeout(function () {
                    Insider.dom('.' + className.addToCart).text('ADD TO CART')
                        .css('background-color', 'black', 'important');
                }, 500);
            }, 1250);
            /* OPT-99914 END */
        });

        /* Insider.eventManager.once('click.ins:engraving:' + variationId, '.' + className.engraving, function () {
            $engravingButton.click();
        }); OPT-99914 */
    };

    self.init();
})({});

true;
/* OPT-37188 End */