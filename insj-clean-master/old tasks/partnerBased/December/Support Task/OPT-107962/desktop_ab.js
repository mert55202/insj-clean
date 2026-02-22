// Helpers - start
function initSideMenuCoupon() {
    var self = {};

    var mainWrapper = Insider.dom('.ins-preview-wrapper-' + camp.id);
    var elements = {
        couponContainer: mainWrapper.find('.ins-coupon-container'),
        clipboardButton: mainWrapper.find('.ins-element-copy-to-clipboard-button'),
        sideMenuContainer: mainWrapper.find('.ins-coupon-container .ins-side-menu-container'),
        sideMenuArrow: mainWrapper.find('.ins-side-menu-arrow'),
        content: mainWrapper.find('.ins-content-area'),
        contentText: mainWrapper.find('.ins-coupon-title'),
        copyButton: mainWrapper.find('.ins-coupon-button'),
        actionButton: mainWrapper.find('.ins-action-button')
    };
    var storages = {
        isClosed: 'ins-side-menu-closed-' + camp.id,
        coupon: 'sp-info-c-' + camp.id,
        campaign: 'sp-camp-' + camp.id
    };
    var toggles = {
        coupon: '#{{Coupon Code}}',
        button: '#{{Button}}',
        expandClassName: '#{{Show Expanded}}',
        closeButton: '#{{Close Button}}'
    };
    var classes = {
        open: 'ins-opened',
        close: 'ins-closed',
        right: 'ins-coupon-position-right',
        left: 'ins-coupon-position-left',
        top: 'ins-coupon-position-top',
        bottom: 'ins-coupon-position-bottom',
        hide: 'ins-display-none',
        flex: 'ins-flex',
        animation: 'ins-coupon-animation',
    };
    var isOnActionBuilder = camp.id === 0;

    self.construct = function () {
        self.reset();

        self.setPosition();
        self.triggerCoupon();
        self.setEvents();
        self.triggerClipBoard();
        self.adjustVisibilityOfButtons();
        setCouponStatus(); // helper
    };

    self.reset = function () {
        var positionClasses = classes.right + ' ' + classes.left + ' ' + classes.bottom + ' ' + classes.top;

        placementPosition = mainWrapper.css('margin');
        mainWrapper.attr('style', '');
        elements.couponContainer.removeClass(positionClasses);
        self.toggleAnimation(false);

        self.resetButtonVisibility([elements.copyButton, elements.actionButton]);
    };

    /**
     * @param {array} buttons
     */
    self.resetButtonVisibility = function (buttons) {
        buttons.forEach(function (button) {
            button.removeClass(classes.hide + ' ' + classes.flex);
        });
    };

    self.setPosition = function () {
        if (camp.locationConfig.gridConfig) {
            self.adjustPlacementClass(camp.locationConfig.gridConfig);
        }

        self.adjustVisibilityOfContent();
        self.setAnimation();

        if (isArabic()) {
            elements.content.attr('dir', 'rtl');
        }
    };

    self.adjustVisibilityOfContent = function () {
        var currentVisibilityClass = classes.open;
        var isClosed = Insider.storage.get(storages.isClosed, 'localStorage', true);

        if (!isClosed || isOnActionBuilder) {
            currentVisibilityClass = toggles.expandClassName;
        } else if (isClosed === 1) {
            currentVisibilityClass = classes.close;
        }

        [elements.content, elements.sideMenuArrow].forEach(function (content) {
            content.removeClass(classes.open + ' ' + classes.close);
            content.addClass(currentVisibilityClass);
        });
    };

    /**
     * @param {{ yDirection: string, xDirection: string }} gridConfig
     */
    self.adjustPlacementClass = function (gridConfig) {
        var position = gridConfig.yDirection === 'middle' ? gridConfig.xDirection : gridConfig.yDirection;

        elements.couponContainer.addClass(classes[position]);
    };

    /**
     * @returns {void}
     */
    self.setAnimation = function () {
        setTimeout(function () {
            self.toggleAnimation(true);
        }, 1000);
    };

    /**
     * @param {boolean} add
     * @returns {void}
     */
    self.toggleAnimation = function (add) {
        /** @type {HTMLElement} */
        var contentArea = elements.content.getNode(0);
        var expandedContent = contentArea.firstElementChild;

        Insider.dom([contentArea, expandedContent]).toggleClass(classes.animation, add);
    };

    self.triggerCoupon = function () {
        if (!self.isCouponExists()) {
            self.getCoupon();
        } else {
            self.useCoupon();
        }
    };

    /**
     * @returns {boolean}
     */
    self.isCouponExists = function () {
        return Insider.storage.get(storages.coupon, 'localStorage', true) !== null;
    };

    self.useCoupon = function () {
        var couponCode = self.isCouponExists() ? Insider.storage.get(storages.coupon, 'localStorage', true) : '';

        if (couponCode) {
            var couponContent = Insider.dom('.ins-copy-to-clipboard', mainWrapper);

            elements.clipboardButton.attr('data-clipboard-text', couponCode);
            couponContent.html(couponContent.html().replace('@COUPONCODE', couponCode));
        }
    };

    self.getCoupon = function () {
        if (!Insider.__external['insGetSideMenuCoupon' + camp.id]) {
            Insider.__external['insGetSideMenuCoupon' + camp.id] = true;

            Insider.eventManager.dispatch('getCoupon' + camp.id, self.useCoupon);
        }
    };

    self.adjustVisibilityOfButtons = function () {
        if (toggles.coupon === 'block') {
            if (toggles.button === 'block') {
                self.toggleContentClasses(classes.flex, classes.hide);
            } else {
                self.toggleContentClasses(classes.hide, classes.hide);
            }
        } else if (toggles.coupon === 'none') {
            if (toggles.button === 'block') {
                self.toggleContentClasses(classes.hide, classes.flex);
            } else if (toggles.closeButton === 'hidden') {
                self.toggleContentClasses(classes.hide, classes.hide);
            } else {
                self.toggleContentClasses(classes.hide, classes.hide);
            }
        }
    };

    /**
     * @param {string} copy
     * @param {string} action
     */
    self.toggleContentClasses = function (copy, action) {
        elements.copyButton.addClass(copy);
        elements.actionButton.addClass(action);
    };

    self.setEvents = function () {
        var clickEvent = 'click.insSideMenuCoupon';

        Insider.eventManager.on(clickEvent, elements.couponContainer, function (event) {
            if (Insider.dom(event.target).closest('.ins-content-area').exists()) {
                return;
            }

            var params = {
                storageValue: '1',
                sideBarDisplayClass: classes.open,
                contentDisplayClass: classes.close
            };

            if (Insider.dom('.ins-content-area', this).hasClass(classes.close)) {
                params = {
                    storageValue: '0',
                    sideBarDisplayClass: classes.close,
                    contentDisplayClass: classes.open
                };
            }

            self.toggleCouponContainer(params);
        });

        Insider.eventManager.on(clickEvent, elements.clipboardButton, function () {
            if (isOnActionBuilder) {
                return;
            }

            setAfterClickText(this);
            setAfterClickColor(this);

            setTimeout(function () {
                elements.sideMenuContainer.click();
            }, 1500);
        });

        Insider.eventManager.on(clickEvent, elements.content, function () {
            if (
                isOnActionBuilder ||
                toggles.coupon !== 'none' ||
                toggles.button !== 'none' ||
                Insider.dom(this).closest('.ins-coupon-close-text.' + classes.flex).exists()
            ) {
                return;
            }

            Insider.dom('.ins-content-link', mainWrapper).getNode(0).click();
        });
    };

    /**
     * @param {{ sideBarDisplayClass: string, contentDisplayClass: string, storageValue: string }} data
     */
    self.toggleCouponContainer = function (data) {
        var campaignExpireDuration = JSON.parse(localStorage.getItem(storages.campaign) || '{}')._expires;

        elements.content.removeClass(data.sideBarDisplayClass).addClass(data.contentDisplayClass);
        elements.sideMenuArrow.removeClass(data.sideBarDisplayClass).addClass(data.contentDisplayClass);

        Insider.storage.set({ name: storages.isClosed, value: data.storageValue, expires: campaignExpireDuration });
    };

    self.triggerClipBoard = function () {
        if (typeof InsClipboard === 'undefined') {
            Insider.request.script({
                src: Insider.__external.EITRI_URL + 'clipboard.min.js',
                success: self.setCopyButton,
            });
        } else {
            self.setCopyButton();
        }
    };

    self.setCopyButton = function () {
        Insider.eventManager.dispatch('setCopyButton' + camp.id, '.ins-element-copy-to-clipboard-button');
    };

    self.construct();
}

function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;
}

function setAfterClickText(element) {
    var afterClickText = Insider.dom(element).parents('.ins-preview-wrapper')
        .find('[data-after-click-text]').attr('data-after-click-text') || '';

    Insider.dom('.ins-element-editable', element).find('div, span').text(afterClickText);
}

function setAfterClickColor(element) {
    var targetElement = Insider.dom(element).closest('[data-after-click-color]');

    if (!targetElement.exists()) {
        targetElement = Insider.dom(element).find('[data-after-click-color]');
    }

    targetElement.css('background-color', targetElement.attr('data-after-click-color'));
}

function setCouponStatus(status) {
    var $couponButton = Insider.dom('.ins-element-copy-to-clipboard-button');
    var hasCoupon = status
        || '#{{Show Coupon Code}}' === 'block'
        || '#{{Coupon Code}}' === 'block'
        || '#{{Coupon}}' === 'true'
        || '#{{Coupon}}' === 'block'
        || $couponButton.closest('.ins-add-element-area').exists();

    $couponButton.attr('data-coupon-status', hasCoupon);
}

// Helpers - end
initSideMenuCoupon();

Insider.eventManager.on('framelessInited' + camp.id, initSideMenuCoupon);

/* OPT-96810 START */
(function (self) {
    'use strict';

    var builderId = 3438;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var couponSelector = '#link-button-1503346603';

    var classes = {
        customStyle: 'ins-custom-style-pop-up-' + variationId,
        previewWrapper: 'ins-preview-wrapper-pop-up-' + variationId,
        couponCode: 'ins-coupon-code-pop-up-' + variationId,
        copyButton: 'ins-copy-button-pop-up-' + variationId,
        closeButton: 'ins-close-button-pop-up-' + variationId,
        /* overlay: 'ins-overlay-' + variationId, OPT-107962 */
        goCartPage: 'ins-go-cart-page-' + variationId /* OPT-105913 */
    };

    var selectors = Object.keys(classes).reduce(
        function (createdSelector, key) {
            createdSelector[key] = '.' + classes[key];

            return createdSelector;
        }, {});

    self.init = function () {
        self.reset();
        self.setCSS();
        self.buildHtml();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.previewWrapper + ', ' + selectors.customStyle).remove(); /* OPT-197962 */
    };

    self.setCSS = function () {
        var popup =
            '<style class="' + selectors.customStyle + '">' +
            selectors.previewWrapper + '{' +
                'display: flex;' +
                'position: fixed;' +
            /* OPT-101622 START */
                'width: 500px;' + /* OPT-105913 */
                'height: 330px;' + /* OPT-105913 */
                'margin: 0 auto;' +
                'top: 25%;' + /* OPT-105913 */
                'left: 0;' +
                'right: 0;' +
                'background-image: url(https://image.useinsider.com/kozmetikavon/defaultImageLibrary/firsat-1665060366.png);' +
                'background-size: contain;' +
                'background-position: center;' +
                'background-repeat: no-repeat;' +
                /* OPT-101622 END */
                'flex-direction: column-reverse;' +
                'align-items: center;' +
                'z-index: 1001;' +
            '}' +
            selectors.couponCode + '{' +
                'width: 23%;' +
                'height: 8%;' +
                'color: black;' +
                'font-weight: bolder;' +
                'font-size: 12px;' +
                'text-align: center;' +
                'position: relative;' +
                'bottom: 23.5%;' + /* OPT-107962 */
            '}' +
            /* OPT-101622 START */
            '@media screen and (min-height: 739px) and (max-width: 427px) {' +
                selectors.couponCode +  '{' +
                    'bottom: 26.7% !important;' +
                '}' +
            '}' +
            '@media screen and (min-width: 413px) and (max-width: 415px) {' +
                selectors.closeButton +  '{' +
                    'right: 10.3% !important;' +
                '}' +
            '}' +
            /* OPT-101622 END */
            selectors.copyButton + '{' +
                'width: 20%;' +
                'height: 10%;' +
                /* OPT-105913 START */
                'position: absolute;' +
                'bottom: 24%;' +
                'cursor: pointer;' +
            /* OPT-105913 END */
            '}' +
            selectors.closeButton + '{' +
                'width: 7%;' +
                'height: 8%;' +
                'position: absolute;' +
                /* OPT-101622 START */
                'top: 8%;' +
                'right: 3%;' +
                /* OPT-101622 END */
                'font-weight: bolder;' +
                'font-size: 17px;' +
                'text-align: center;' +
                'color: white;' +
                'cursor: pointer;' +
            '}' +
            /* selectors.overlay + '{' +
                'position: fixed;' +
                'display: block;' +
                'height: 100%;' +
                'top: 0;' +
                'left: 0;' +
                'right: 0;' +
                'bottom: 0;' +
                'background-color: rgba(0, 0, 0, 0.5);' +
                'z-index: 1000;' +
                'cursor: pointer;' +
            '}' + OPT-107962 */
            /* OPT-105913 START */
          selectors.goCartPage + '{' +
              'width: 20%;' +
              'position: absolute;' +
              'height: 7%;' +
              'bottom: 11%;' +
              'cursor: pointer;' +
          '}' +
            /* OPT-105913 END */
            '</style>';

        Insider.dom('head').append(popup);
    };

    self.buildHtml = function () {
        Insider.dom('.ins-preview-wrapper-' + variationId).attr('style', 'display: none !important;');

        Insider.fns.onElementLoaded(couponSelector, function () {
            Insider.dom('header').append(
                '<div class="' + classes.previewWrapper + '">' +
                    '<div class="' + classes.closeButton + '">X</div>' +
                    '<div class="' + classes.couponCode + '">' + self.getCouponCode() + '</div>' +
                    '<div class="' + classes.copyButton + '"></div>' +
                    '<div class="' + classes.goCartPage + '"></div>' + /* OPT-105913 */
                '</div>'
                /* '<div class="' + classes.overlay + '"></div>' OPT-107962 */
            );
        }).listen();
    };

    self.getCouponCode = function () {
        var couponCode = Insider.dom(couponSelector).attr('data-clipboard-text');

        return couponCode;
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.copy:coupon:code:' + variationId, selectors.copyButton, function () {
            Insider.dom(couponSelector).click();

            Insider.dom(selectors.couponCode).text('Kopyalandı');
        });

        Insider.eventManager.once('click.close:button:' + variationId, selectors.closeButton, function () { /* OPT-107962 */
            self.reset();
        });

        /* OPT-105913 START */
        Insider.eventManager.once('click.go:cart:page:' + variationId, selectors.goCartPage, function () {
            window.location.href = 'https://kozmetik.avon.com.tr/sepet/';
        });
        /* OPT-105913 END */
    };

    self.init();
})({});
/* OPT-96810 END */
