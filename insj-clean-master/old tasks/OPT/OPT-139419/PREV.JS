/* OPT-43080 Start */
Insider.__external.showRecommenderWithDelayOpt43080 = function (triggerSettings) {
    var self = {};
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(triggerSettings.builderId);
    var campaign = Insider.campaign.get(variationId);
    var classes = {
        preventScroll: 'ins-prevent-scroll-' + variationId,
        recommenderWrapper: 'ins-preview-wrapper-' + variationId,
        styleWrapper: 'ins-button-style-wrapper-' + variationId,
        buttonLoader: 'ins-button-loader-' + variationId,
        isArabic: 'ins-arabic'
    };
    var selectors = {
        overlay: '#ins-frameless-overlay',
        closeButton: '.' + classes.recommenderWrapper + ' .ins-element-close-button',
        /* OPT-138477 START */
        recommenderWrapper: '.ins-preview-wrapper-' + variationId,
        partnerPopUpOpened: '.rec-modal-wrapper--open',
        partnerPopUpClosed: '.rec-modal-wrapper--close',
        partnerCloseButton: '[aria-label="Close"]',
        notificationContentVisible: '.ins-notification-content-' + variationId + ':not(.ins-display-none)'
        /* OPT-138477 END */
    };
    var loadingAnimationName = 'ins-loading-animation-' + variationId;
    var currentProduct = Insider.systemRules.call('isOnProductPage')
        ? Insider.systemRules.call('getCurrentProduct') : {};

    self.init = function () {
        if (currentProduct.quantity === 0 && !Insider.dom(selectors.recommenderWrapper).exists()) { /* OPT-138477 */
            self.checkEndpointProducts(function () {
                setTimeout(function () {
                    if (!Insider.campaign.isControlGroup(campaign.id)) {
                        self.reset();
                        self.addStyle();
                        self.addClasses();
                        self.setEvents();
                        self.closePartnerPopUpListener(); /* OPT-138477 */
                    }

                    self.showRecommender();
                }, (triggerSettings.delay - 1) * 1000);
            });
        }

        return false;
    };

    self.checkEndpointProducts = function (callback) {
        var algorithmType = triggerSettings.algorithm || '/similar/product/'; /* OPT-55208 */

        Insider.request.get({
            url: 'https://recommendation.api.useinsider.com/' + Insider.partner.partnerId + '/' +
                Insider.systemRules.call('getLang') + algorithmType + currentProduct.id + '?categoryList=[' +
                '\'' + currentProduct.cats.join('\', \'') + '\'' +
                ']&details=true&size=10&currency=AED&filter=[item_id][!=][' + currentProduct.id + ']&', /* OPT-96486 */
            success: function (xhr) {
                var response = JSON.parse(xhr.response || xhr.responseText || '{}');

                if (response.success && response.total >= 1 /* OPT-87898 */ /* && !(Insider.storage.localStorage
                        .get('sp-camp-' + variationId) || {}).closed OPT-138477*/) { /* OPT-131619 */
                    callback();
                }
            }
        });
    };

    self.reset = function () {
        Insider.dom('.' + classes.styleWrapper).remove();
    };

    self.addStyle = function () {
        var buttonStyle = '' +
            '<style class="' + classes.styleWrapper + '">' +
            '   .' + classes.buttonLoader + ' {' +
            '       position: absolute;' +
            '       left: 50%;' +
            '       top: 50%;' +
            '       transform: translate(-50%, -160%);' +
            '       display: inline-block;' +
            '       width: 6px;' +
            '       height: 6px;' +
            '       background: #fff;' +
            '       border-radius: 64px;' +
            '       animation: ' + loadingAnimationName + ' 0.7s infinite;' +
            '       opacity: 0;' +
            '       visibility: hidden;' +
            '       text-indent: -9999px;' +
            '       overflow: hidden;' +
            '       transition-property: opacity, transform;' +
            '       transition-duration: 0.25s;' +
            '       transition-timing-function: cubic-bezier(0.4, 0, 0.4, 1);' +
            '   }' +
            '   @keyframes ' + loadingAnimationName + ' {' +
            '       0%,to {' +
            '           transform: translate(-50%, -160%);' +
            '           animation-timing-function: ease-in;' +
            '       }' +
            '       40% {' +
            '           transform: translate(-50%, 20%);' +
            '           animation-timing-function: cubic-bezier(0, 0, 0, 1);' +
            '       }' +
            '   }' +
            '   .' + classes.preventScroll + ' {' +
            '       position: fixed;' +
            '       width: 100%;' +
            '       overflow: hidden;' +
            '   }' +
            '   ' + selectors.overlay + ':not(.ins-shown) {' +
            '       display: none !important;' +
            '   }' +
            '</style>';

        Insider.dom('head').append(buttonStyle);
    };

    self.addClasses = function () {
        Insider.fns.onElementLoaded('.' + classes.recommenderWrapper, function ($recommender) {
            if (triggerSettings.isArabic) {
                $recommender.addClass(classes.isArabic);
            }

            setTimeout(function () {
                if (Insider.dom(selectors.notificationContentVisible).exists()) { /* OPT-138477 */
                    Insider.dom('body').css('top', -1 * window.scrollY).addClass(classes.preventScroll);
                }
                Insider.dom('.' + classes.recommenderWrapper + ', ' + selectors.overlay).addClass('ins-shown');
            }, 1000);
        }).listen();
    };

    self.setEvents = function () {
        var isMobile = Insider.browser.isMobile();
        /* OPT-43081 Start */
        var eventNames = {
            mobileClickStart: 'touchstart.mobile:click:start:' + variationId,
            mobileMove: 'touchmove.mobile:move:' + variationId,
            closeRecommender: (isMobile ? 'touchend' : 'mouseup') + '.close:recommender:' + variationId
        };
        var checkClickOnMobile = false;
        /* OPT-43081 End */

        Insider.fns.onElementLoaded(selectors.closeButton, function () {
            /* OPT-43081 Start */
            if (isMobile) {
                Insider.eventManager.once(eventNames.mobileClickStart, selectors.closeButton + ', ' + selectors.overlay,
                    function () {
                        checkClickOnMobile = true;
                    });

                Insider.eventManager.once(eventNames.mobileMove, selectors.closeButton + ', ' + selectors.overlay,
                    function () {
                        checkClickOnMobile = false;
                    });
            }
            /* OPT-43081 End */

            Insider.eventManager.once(eventNames.closeRecommender, selectors.closeButton + ', ' + selectors.overlay,
                function (event) {
                    if (isMobile && checkClickOnMobile || event.button === 0) { /* OPT-43081 */
                        Insider.dom('body').css('top', '').removeClass(classes.preventScroll);

                        window.scrollTo(0, Number((Insider.dom('body').css('top') || '').replace(/[^\d]/g, '')));

                        /* OPT-43081 Start */
                        if (isMobile) {
                            setTimeout(function () {
                                Insider.dom(selectors.closeButton).click();
                            }, 200);
                        }
                        /* OPT-43081 End */
                    }
                });
        }).listen();
    };

    /* OPT-138477 START */
    self.closePartnerPopUpListener = function () {
        Insider.fns.onElementLoaded(selectors.partnerPopUpOpened, function () {
            if (Insider.dom(selectors.recommenderWrapper).exists()) {
                Insider.dom(selectors.partnerCloseButton).click();

                Insider.fns.onElementLoaded(selectors.partnerPopUpClosed, function () {
                    self.closePartnerPopUpListener();
                }).listen();
            }
        }).listen();
    };
    /* OPT-138477 END */

    self.showRecommender = function () {
        var storageName = 'sp-camp-' + variationId;
        var campaignData = Insider.storage.localStorage.get(storageName) || {};

        campaignData.closed = false;

        Insider.storage.localStorage.set({
            name: storageName,
            value: campaignData,
            expires: 14
        });

        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

        Insider.campaign.info.show(variationId);
    };

    return self.init();
};

true;
/* OPT-43080 End */