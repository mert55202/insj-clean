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

    /* OPT-116787 START */
    const config = {
        whichCommentNeedsToShow: 0,
        starCount: 0,
        commentUserName: '',
        productName: '',
        commentText: '',
        productImage: ''
    };

    const selectors = {
        customWholeWrapper: '.ins-custom-wrapper-116787',
        customImageContainer: '.ins-custom-image-container-116787',
        customDetailsContainer: '.ins-custom-details-container-116787',
        customStarRating: '.ins-custom-star-rating-116787',
        customCommentName: '.ins-custom-comment-name-116787',
        customText: '.ins-custom-comment-text-116787',
        customProductName: '.ins-custom-product-name-116787',
        reviewContainer: '.reviewMobileContainer',
        productTitle: '.productPriceContent .title',
        productImage: '.swiper-slide.swiper-slide-active>a',
        commentDetails: '.cl.commentDetail',
        commentLine: '.commentLine',
        commentRating: '.cl.rating',
        commentUserName: '.cl.username',
        starSelector: '.krc-star-fill'
    };
    /* OPT-116787 END */

    var isOnActionBuilder = camp.id === 0;

    self.construct = function () {
        self.reset();

        self.buildReviews(); /* OPT-118970 */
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

    /* OPT-118970 START */
    self.buildReviews = () => {
        const currentProductId = (datalayer_product || {}).productid || 0;
        const fetchUrl = `https://www.karaca.com/index.php?route=module/product_inside_information/reviews&product_id=${ currentProductId }&jsonResponse=true`;
        let reviews = [];

        fetchAllReviews = async (reviews, totalPages, fetchUrl) => {
            const promises = [];
        
            for (let i = 2; i <= totalPages; i++) {
                const promise = new Promise((resolve, reject) => {
                    Insider.request.get({
                        url: `${ fetchUrl }&page=${ i }`,
                        success(response) {
                            const data = JSON.parse(response.responseText);
        
                            if (!data.error && data.reviews.length > 0) {
                                resolve(data.reviews);
                            } else {
                                reject(new Error('No reviews found'));
                            }
                        },
                        error(error) {
                            reject(error);
                        },
                    });
                });
        
                promises.push(promise);

                if (config.whichCommentNeedsToShow < i * 10) {
                    break;
                }
            }
        
            try {
                const results = await Promise.all(promises);
        
                for (let i = 0; i < results.length; i++) {
                    reviews = reviews.concat(results[i]);
                }

                return reviews;
            } catch (error) {
                Insider.logger.log(error);

                return reviews || [];
            }
        };

        Insider.request.get({
            url: fetchUrl,
            async success(response) {
                const data = JSON.parse(response.responseText);

                if (!data.error && data.reviews.length > 0) {
                    let { currentPage, totalPages } = data.pagination;

                    totalPages = totalPages > 10 ? 9 : totalPages;

                    reviews = reviews.concat(data.reviews);

                    if (currentPage < totalPages && config.whichCommentNeedsToShow > reviews.length) {
                        reviews = await fetchAllReviews(reviews, totalPages, fetchUrl);
                    }

                    self.buildComment(reviews);
                }
            }
        });
    };

    self.buildComment = (reviews) => {
        reviews = reviews.filter((review) => review.text.length > 0);

        self.getCommentDetails(reviews);
        self.showCommentDetails();

        if (elements.sideMenuArrow.hasClass(classes.close)) {
            elements.sideMenuContainer.click();
        }
    };

    self.getCommentDetails = (reviews) => {
        const review = reviews[config.whichCommentNeedsToShow];

        config.productName = Insider.dom(selectors.productTitle)
        .text().split(' ').slice(0, 4).join().replace(/,/g, ' ');
        config.productImage = Insider.dom(selectors.productImage).attr('href') || '';

        if (review) {
            config.commentUserName = review.author;
            config.starCount = review.rating;
            config.commentText = review.text;
        }
    };
    /* OPT-118970 END */

    /* OPT-116787 START */
    self.showCommentDetails = () => {
        const { customWholeWrapper, customText, customStarRating, customCommentName,
            customImageContainer, customProductName } = selectors;
        const { productName, productImage, commentUserName, starCount, commentText } = config;

        const customWrapper = Insider.dom(customWholeWrapper);

        customWrapper.find(customCommentName).text(`${ commentUserName }`);
        customWrapper.find(customImageContainer).css('background-image', `url("${ productImage }")`);
        customWrapper.find(customProductName).text(`${ productName }`);
        customWrapper.find(customText).text(`${ commentText }`);

        for (let i = 0; i < starCount; i++) {
            Insider.dom(customStarRating).append('<i class="krc-star-fill"></i>');
        }
    };
    /* OPT-116787 END */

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

















