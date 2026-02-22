/* OPT-92995 Start */
Insider.__external.CustomCouponCodePopUpBuilderOpt92995 = function (data) {
    'use strict';

    var that = this;
    var variationId = Insider.campaign.userSegment.segments[data.builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var storageName = 'ins-coupon-code-copied-' + variationId;
    var storageData = Insider.storage.localStorage.get(storageName) || false;
    var isMobile = Insider.browser.isMobile();

    var classes = {
        mainWrapper: 'ins-coupon-pop-up-wrapper-' + variationId,
        overlayWrapper: 'ins-overlay-wrapper-' + variationId,
        styleWrapper: 'ins-style-coupon-pop-up-' + variationId,
        couponCode: 'ins-coupon-code-area-' + variationId,
        couponButton: 'ins-coupon-button',
        closeButton: 'ins-close-button-' + variationId /* ZEN-60034 */
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    that.init = function () {
        that.reset();

        if (!isControlGroup && !storageData) {
            that.buildHtml();
            that.addCss();
            that.setEvents();
        }
    };

    that.reset = function () {
        Insider.dom(selectors.mainWrapper + ', ' + selectors.overlayWrapper).remove();
    };

    that.buildHtml = function () {
        Insider.dom('body').prepend(
            '<div class="' + classes.mainWrapper + '">' +
            '   <div class="' + classes.closeButton + '">X</div>' + /* ZEN-60034 */
            '   <div class="' + classes.couponCode + '">' +
            '       <span></span>' +
            '   </div>' +
            '   <button class="ins-coupon-button sp-custom-' + variationId + '-1">' + data.couponCode + '</button>' +
            '   <img class="ins-coupon-image" src="' + data.image + '">' +
            '</div>' +
            '<div class="' + classes.overlayWrapper + '"></div>'
        );
    };

    that.addCss = function () {
        Insider.dom('<style>').addClass(classes.styleWrapper)
            .html(
                selectors.mainWrapper + ' {' +
                '    position: fixed;' +
                '    transform: translate(-50%, -50%);' +
                '    top: 50%;' +
                '    left: 50%;' +
                '    z-index: 9999;' +
                (isMobile ? 'width: 100%;' : '') +
                '}' +
                selectors.overlayWrapper + ' {' +
                '    position: fixed;' +
                '    background: #000;' +
                '    width: 100%;' +
                '    height: 100%;' +
                '    opacity: 0.6;' +
                '    z-index: 999;' +
                '}' +
                selectors.mainWrapper + ' .ins-coupon-image {' +
                (isMobile ? 'width: 100%; padding: 0 10px;' : '') +
                '}' +
                selectors.mainWrapper + ' .ins-coupon-button {' +
                '    position: absolute;' +
                '    display: block;' +
                '    bottom: 0;' +
                '    text-align: center;' +
                '    width: 44%;' +
                '    left: 28%;' +
                '    height: 32px;' +
                '    border-radius: 20px;' +
                '    background-color: #0095da;' +
                '    color: #fff;' +
                '    font-size: 15px;' +
                '    font-weight: 900;' +
                '}' +
                selectors.mainWrapper + ' .' + classes.couponCode + ' {' +
                '    position: absolute;' +
                '    display: none;' +
                '    bottom: 36px;' +
                '    text-align: center;' +
                '    color: #0095da;' +
                '    background-color: #fff;' +
                '    padding: 10px;' +
                '    opacity: 0.8;' +
                (isMobile ? 'width: calc(100% - 20px);margin: 0 10px;' : 'width: 100%;') +
                '}' +
                selectors.mainWrapper + ' .' + classes.couponCode + ' span {' +
                '    opacity: 1;' +
                '}' +
                /* ZEN-60034 START */
                selectors.closeButton + ' {' +
                '   color: #7e7171;' +
                '   background-color: #ffffff;' +
                '   width: 25px;' +
                '   height: 25px;' +
                '   position: absolute;' +
                '   border-radius: 30px;' +
                '   text-align: center;' +
                '   font-size: 18px;' +
                '   padding-top: 2px;' +
                '   left: ' + (isMobile ? '91%' : '100%') + ';' +
                '   top: ' + (isMobile ? '22%' : '25%') + ';' +
                '   font-weight: bolder;' +
                '   -webkit-font-smoothing: antialiased;' +
                '}' +
                selectors.closeButton + ':hover {' +
                '   cursor: pointer;' +
                '}'
                /* ZEN-60034 END */
            ).appendTo('head');
    };

    that.setEvents = function () {
        Insider.eventManager.once('click.coupon:code:button:' + variationId,
            selectors.mainWrapper + ' .ins-coupon-button', function () {
                var $couponButton = Insider.dom(selectors.mainWrapper + ' ' + selectors.couponButton);

                Insider.fns.copyToClipboard(selectors.mainWrapper + ' ' + selectors.couponButton);

                setTimeout(function () {
                    $couponButton.css('background-color', '#9bce59').text('Voucher Tersalin');
                }, 100);

                setTimeout(function () {
                    that.reset();
                }, 10000);

                Insider.storage.set({
                    name: storageName,
                    value: true,
                    expires: Insider.dateHelper.addDay(7)
                });
            });

        /* ZEN-60034 START */
        var event = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(event + '.close:button:' + variationId, selectors.closeButton, function () {
            that.reset();
        });
        /* ZEN-60034 END */
    };

    that.init();
};
/* OPT-92995 End */

true;