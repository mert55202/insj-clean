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
        actionButton: mainWrapper.find('.ins-action-button'),
        redirectImage: mainWrapper.find('.ins-ghost-redirect-element'), /* OPT-142009 */
        sideCloseButton: mainWrapper.find('.ins-banner-close-button ') /* OPT-143365 */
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
        sideClosed: 'ins-side-closed' /* OPT-143365 */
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
        const isClosed = Insider.storage.localStorage.get(`ins-toggle-side-menu-opened-${ camp.id }`) || false /* OPT-142009 */

        if (!isClosed || isOnActionBuilder) {
            currentVisibilityClass = toggles.expandClassName;
        } else if (isClosed) {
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
    }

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
        const { couponContainer, clipboardButton, sideCloseButton } = elements;

        Insider.eventManager.on(clickEvent, couponContainer, function (event) { /* OPT-142009 */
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

        console.log(sideCloseButton)
        Insider.eventManager.on('click.close:button', sideCloseButton, function (event) { /* OPT-142009 */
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

        Insider.eventManager.on(clickEvent, clipboardButton, function () { /* OPT-142009 */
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

/* OPT-142009 START */
setTimeout(() => {
    initSideMenuCoupon();

    Insider.eventManager.on('framelessInited' + camp.id, initSideMenuCoupon);
}, 500);
/* OPT-142009 END */



