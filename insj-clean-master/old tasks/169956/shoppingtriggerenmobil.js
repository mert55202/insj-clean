// Helpers - start
function isUrlEmpty(redirectLink) {
    return [undefined, '', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;
}
function getFormTranslation() {
    var isOnApi = camp.id !== 0;
    var defaultConfig = {
        language: 'en_US',
        translation: {
            form1: { day: 'Day', hour: 'Hour', minute: 'Minute', second: 'Second' },
            form2: { day: 'Days', hour: 'Hours', minute: 'Minutes', second: 'Seconds' }
        }
    };
    var language = isOnApi
        ? Insider.campaign.get(camp.id).lang[0]
        : ((window.ActionBuilder && ActionBuilder.settings.campaignLang) || '').split(',')[0];

    if (Insider.fns.isUndefined(getFormTranslation.language)) {
        getFormTranslation.language = Insider.systemRules.call('getLang');
    }

    if (typeof Insider.utils.pluralForm[language] === 'undefined') {
        language = getFormTranslation.language;
    }

    return {
        language: language || defaultConfig.language,
        translation: Insider.utils.pluralForm.translations[language] || defaultConfig.translation,
    };
}
function initCouponCode() {
    var self = {};

    var mainWrapper = Insider.dom('.ins-preview-wrapper-' + camp.id);
    var elements = {
        insCouponButton: '.ins-coupon-button',
        clipboardButton: mainWrapper.find('.ins-element-copy-to-clipboard-button'),
        copyButton: mainWrapper.find('.ins-coupon-button'),
        insCopyToClipboard: '.ins-copy-to-clipboard',
        insCopyToClipboardButton: '.ins-element-copy-to-clipboard-button',
        helloBarWrapper: '.ins-hello-bar-inner',
        responsiveBanner: '#ins-responsive-banner',
        inputError: '.ins-input-error-text',
        checkboxError: '.ins-validation-error',
        submitButton: 'a[id^="link-button-"]',
        slideContainer: '.ins-slider-container',
    };
    var coupon = 'sp-info-c-' + camp.id;
    var isOnActionBuilder = camp.id === 0;

    self.construct = function () {
        setCouponStatus(); // helper

        if (isOnActionBuilder) {
            return false;
        }

        self.triggerCoupon();
        self.triggerClipBoard();
        self.setEvents();
    };

    self.triggerCoupon = function () {
        if (!self.isCouponExist()) {
            self.getCoupon();
        } else {
            self.useCoupon();
        }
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

    self.setEvents = function () {
        var clickEvent = 'click.insSideMenuCoupon';

        Insider.eventManager.on(clickEvent, elements.clipboardButton, function () {
            var $this = Insider.dom(this);
            var backgroundColor = $this.parent().data('after-click-color') || '#515252';
            var $couponButton = Insider.dom(elements.helloBarContainer).exists()
                ? Insider.dom(elements.helloBarContainer).find(elements.insCouponButton)
                : $this.closest(elements.insCouponButton);
            var afterClickText = $this.parent().attr('data-after-click-text') || '#{{After Click Text}}';

            if (Insider.dom(elements.slideContainer).exists()) {
                $couponButton =  $this;
            }

            $this.text(afterClickText);

            $couponButton
                .attr('style', $couponButton.attr('style') + '; background-color: ' + backgroundColor + ' !important;');
        });
    };

    /**
     * @returns {boolean}
     */
    self.isCouponExist = function () {
        return Insider.storage.get(coupon, 'localStorage', true) !== null;
    };

    self.useCoupon = function () {
        var couponCode = self.isCouponExist() ? Insider.storage.get(coupon, 'localStorage', true) : '';

        if (couponCode) {
            var couponContent = Insider.dom(elements.insCopyToClipboard, mainWrapper);

            elements.clipboardButton.attr('data-clipboard-text', couponCode);
            couponContent.html(couponContent.html().replace('@COUPONCODE', couponCode));
        }
    };

    self.getCoupon = function () {
        if (!Insider.__external['insGetCoupon' + camp.id]) {
            Insider.__external['insGetCoupon' + camp.id] = true;

            if (!mainWrapper.find(elements.responsiveBanner).exists()) {
                Insider.eventManager.dispatch('getCoupon' + camp.id, self.useCoupon);
            } else {
                Insider.eventManager
                    .off('click.insGetCoupon', elements.submitButton)
                    .on('click.insGetCoupon', elements.submitButton, () => {
                        if (!mainWrapper.find(elements.inputError).exists()
                            && !mainWrapper.find(elements.checkboxError).exists()
                            && mainWrapper.find(elements.insCopyToClipboard).exists()) {
                            Insider.eventManager.dispatch('getCoupon' + camp.id, self.useCoupon);
                        }
                    });
            }
        }
    };

    self.setCopyButton = function () {
        Insider.eventManager.dispatch('setCopyButton' + camp.id, elements.insCopyToClipboardButton);
    };

    self.construct();
}
function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;
}
function helloBarManageRedirect() {
    var enums = {
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        helloBarContainer: '.ins-hello-bar-element-container',
        namespace: '.ins:wrapper-redirect-' + camp.id,
        elementLink: 'ins-element-link',
    };

    if (camp.id === 0) {
        return;
    }

    var helloBarContainer = Insider.dom(enums.contentWrapper + ' ' + enums.helloBarContainer);

    helloBarContainer.accessNodes(function (slide) {
        var slideElement = Insider.dom(slide);
        var config = { link: slideElement.data('href'), blank: slideElement.data('blank') };

        if (!isUrlEmpty(config.link)) {
            slideElement.css('cursor', 'pointer').addClass(enums.elementLink);

            Insider.eventManager
                .off('click' + enums.namespace, slide).on('click' + enums.namespace, slide, function () {
                    if (config.blank) {
                        window.open(config.link, '_blank');
                    } else {
                        window.location.href = config.link;
                    }
                });
        }
    });
}
function getNumberTranslation(type, number) {
    var formTranslation = getFormTranslation();
    var campLang = formTranslation.language;
    var dateTrans = formTranslation.translation;

    return Insider.utils.pluralForm.getFormText(
        campLang,
        number,
        [
            dateTrans.form1[type],
            (dateTrans.form2 || [])[type],
            (dateTrans.form3 || [])[type],
            (dateTrans.form4 || [])[type],
        ]
    );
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
function insSlider() {
    var previewWrapper = '.ins-preview-wrapper-' + camp.id;
    var classes = {
        transitionUnset: 'ins-transition-unset',
        delayUnset: 'ins-transition-delay-unset',
        cloneSlide: 'ins-clone-slide',
        rtl: 'ins-hello-bar-rtl',
    };
    var attr = {
        messageCount: 'ins-message-count',
        animation: 'ins-animation',
    };
    var selectors = {
        container: previewWrapper + ' #ins-hello-bar',
        slideContainer: previewWrapper + ' .ins-slider-container',
        slideItem: previewWrapper + ' .ins-slider-item',
        elementContainer: previewWrapper + ' .ins-hello-bar-element-container',
        closeButton: previewWrapper + ' .ins-element-close-button',
        couponContainer: previewWrapper + ' .ins-coupon-content',
    };
    var $container = Insider.dom(selectors.container);
    var $sliderContainer = Insider.dom(selectors.slideContainer);
    var $sliderItems = Insider.dom(selectors.slideItem);
    var options = {
        messageDuration: Number('#{{Message Duration}}'),
        isSticky: ['true', true].indexOf(camp.locationConfig.isSticky) > -1,
        isOnApi: camp.id !== 0,
        timeoutName: 'camp:timeout:no:' + camp.id,
    };
    var pageIndex = 0;
    var isHelloBar = Boolean(Insider.dom(selectors.container).attr(attr.messageCount));
    var arabic = isArabic();

    /**
     * @returns {string}
     */
    var getAxis = function () {
        return $container.attr(attr.animation) === 'vertical' ? 'translateY' : 'translateX';
    };

    /**
     * @returns {number}
     */
    var getItemCount = function () {
        return Number($container.attr(attr.messageCount)) || $sliderItems.length - 1;
    };

    /**
     * @returns {void}
     */
    var next = function () {
        if (pageIndex >= getItemCount()) {
            backToTop();
        }

        clearTimeout(Insider.__external[options.timeoutName]);

        Insider.__external[options.timeoutName] = setTimeout(function () {
            $sliderItems.removeClass(classes.transitionUnset);
            goToPage(++pageIndex);
        }, options.messageDuration * 1000);
    };

    /**
     * @param {number} pageIndex
     * @returns {void}
     */
    var goToPage = function (pageIndex) {
        $sliderItems.css('transform', getAxis() + getTransformValue(pageIndex));
    };

    /**
     * @param {number} pageIndex
     * @returns {string}
     */
    var getTransformValue = function (pageIndex) {
        return arabic ? '(' + (pageIndex * 100) + '%)' : '(-' + (pageIndex * 100) + '%)';
    };

    /**
     * @returns {void}
     */
    var backToTop = function () {
        pageIndex = 0;

        $sliderItems.addClass(classes.transitionUnset);
        goToPage(pageIndex);
    };

    /**
     * @returns {void}
     */
    var triggerSlider = function () {
        if (getItemCount() === 1) {
            return;
        }

        $sliderItems.nodes[0].removeEventListener('transitionend', next);
        $sliderItems.nodes[0].addEventListener('transitionend', next);
        window.requestAnimationFrame(next);
    };

    /**
     * @returns {void}
     */
    var start = function () {
        if (!options.isOnApi) {
            return;
        }

        backToTop();
        triggerSlider();
    };

    /**
     * @returns {void}
     */
    var continueSlide = function () {
        if (!options.isOnApi) {
            return;
        }

        triggerSlider();
    };

    /**
     * @returns {void}
     */
    var changeRightToLeft = function () {
        Insider.dom(selectors.elementContainer + ', ' + selectors.closeButton).addClass(classes.rtl);
    };

    /**
     * @returns {void}
     */
    var setABEvents = function () {
        if (options.isOnApi) {
            return;
        }

        Insider.eventManager.off('goToSelectedPage').on('goToSelectedPage', function (event, pageId) {
            if (pageId.indexOf('ins-notification') > -1 && pageId.indexOf('close') > -1) {
                return;
            }

            goToPage(Insider.dom('#' + pageId).closest(selectors.slideItem).index());
        });
        Insider.eventManager.once('after:adding:element:from:library', init);
    };

    /**
     * @returns {void}
     */
    var setDelayStatus = function () {
        !options.isOnApi ? $sliderItems.addClass(classes.delayUnset) : $sliderItems.removeClass(classes.delayUnset);
    };

    /**
     * @returns {void}
     */
    var cloneFirstSlide = function () {
        if (!options.isOnApi) {
            return;
        }

        $sliderContainer.append($sliderItems.first().clone().addClass(classes.cloneSlide));

        $sliderItems = Insider.dom(selectors.slideItem);
    };

    /**
     * @returns {void}
     */
    var removeUnusedSlides = function () {
        if (!$container.attr(attr.messageCount)) {
            return;
        }

        var activeCount = -($sliderItems.length - getItemCount());

        if ($sliderItems.length > getItemCount()) {
            $sliderItems.slice(activeCount).remove();
        }
    };

    /**
     * @returns {void}
     */
    var setVariables = function () {
        $container = Insider.dom(selectors.container);
        $sliderContainer = Insider.dom(selectors.slideContainer);
        $sliderItems = Insider.dom(selectors.slideItem);
    };

    /**
     * @returns {void}
     */
    var destroy = function () {
        if (Insider.__external[options.timeoutName]) {
            clearTimeout(Insider.__external[options.timeoutName]);
        }

        ($sliderItems.nodes[0].removeEventListener || Insider.fns.noop)('transitionend', next);
        Insider.eventManager.off('scroll.slider:continue:' + camp.id);
    };

    /**
     * @returns {void}
     */
    var init = function () {
        destroy();
        changeText();/* OPT-169956 */
        setVariables();
        removeUnusedSlides();
        cloneFirstSlide();
        setDelayStatus();
        setABEvents();
        !isHelloBar && countdown(previewWrapper);
        helloBarManageRedirect();
        arabic && changeRightToLeft();

        if (Insider.dom(selectors.couponContainer).exists()) {
            initCouponCode();
        }

        if (options.isSticky) {
            Insider.eventManager
                .off('scroll.slider:continue:' + camp.id, continueSlide)
                .on('scroll.slider:continue:' + camp.id, continueSlide);
        }

        start();
    };

    /* OPT-169956 START */
    setTimeout(() => {
        if (!!Insider.storage.localStorage.get('ins-default-attributes')?.last_visited_product_name) {
            init();

            Insider.eventManager.once(`framelessInited${ camp.id }`, init);
            Insider.eventManager.once(`info:campaign:closed:${ camp.id }`, destroy);
        }
    }, 333);
    /* OPT-169956 END */
}

const changeText =  () => { /* OPT-169956 */
    /* OPT-169480 START */
    const previewWrapper = `.ins-preview-wrapper-${ camp.id }`;

    const selectors = {
        helloBarContent: `${ previewWrapper } .ins-element-editable:first`,
        redirectCtaButton: `${ previewWrapper } .ins-adaptive-button-container a`
    };
    const storageName = 'ins-default-attributes';

    const { helloBarContent, redirectCtaButton } = selectors;
    const { last_visited_product_name, last_visited_product_url } = Insider.storage.get(storageName) ?? {};
    const productName = camp.id !== 0
        ? `Honda ${ decodeURIComponent(last_visited_product_name).replace(/\s\d{4}$/, '') }`
        : '{product_name}';

    Insider.fns.onElementLoaded(previewWrapper, () => {
        const replacedText = Insider.dom(helloBarContent).text().replace('{product_name}', productName );

        Insider.dom(helloBarContent).text(replacedText);
        Insider.dom(redirectCtaButton).attr('href', last_visited_product_url ?? '');
    }).listen();
    /* OPT-169480 END */
/* OPT-169956 START */
};

Insider.utils.opt.ajaxListener((url, response, method) => {
    if (method === 'GET' && Insider.fns.has(url, 'hit.api.useinsider.com/hit')) {
        changeText();
    }
});

changeText();

/* OPT-169956 END */
function countdown(mainWrapper) {
    var enums = {
        countdownElement: '.ins-element-countdown',
        visibleCountdown: '.ins-element-countdown:visible',
        contentWrapper: '.ins-content-wrapper',
        elementContent: '.ins-element-content',
        couponContent: '.ins-coupon-content',
        days: '.ins-days',
        hours: '.ins-hours',
        minutes: '.ins-min',
        seconds: '.ins-sec',
        firstFigure: '.ins-figure:nth-child(1)',
        secondFigure: '.ins-figure:nth-child(2)',
        top: '.top',
        bottom: '.bottom',
        topBack: '.top-back',
        bottomBack: '.bottom-back',
        countTitle: '.count-title',
        requestUrls: {
            countdown: Insider.__external.EITRI_URL + 'ins-countdown.js',
            animation: Insider.__external.EITRI_URL + 'ins-animation.js',
        },
    };
    var wrapperElement = Insider.dom(mainWrapper);

    if (!Insider.dom(enums.visibleCountdown).exists()) {
        wrapperElement.show();

        return;
    }

    Insider.request.script({
        src: enums.requestUrls.countdown,
        success: function () {
            Insider.request.script({ src: enums.requestUrls.animation, success: templateInit });
        }
    });

    /**
     * @returns {void}
     */
    var templateInit = function () {
        var contentWrapper = Insider.dom(enums.contentWrapper + '-' + camp.id);
        var countdownElement = contentWrapper.find(enums.countdownElement).find(enums.elementContent);
        var couponElement = contentWrapper.find(enums.couponContent);

        if (couponElement.exists()) {
            initCouponCode();
        }

        if (!countdownElement.exists()) {
            wrapperElement.show();

            countdownElement.remove();

            return;
        }

        var days = Insider.dom(enums.days, countdownElement);
        var hours = Insider.dom(enums.hours, countdownElement);
        var minutes = Insider.dom(enums.minutes, countdownElement);
        var seconds = Insider.dom(enums.seconds, countdownElement);

        var $dayFigureOne = days.find(enums.firstFigure);
        var $dayFigureTwo = days.find(enums.secondFigure);
        var $hourFigureOne = hours.find(enums.firstFigure);
        var $hourFigureTwo = hours.find(enums.secondFigure);
        var $minuteFigureOne = minutes.find(enums.firstFigure);
        var $minuteFigureTwo = minutes.find(enums.secondFigure);
        var $secondFigureOne = seconds.find(enums.firstFigure);
        var $secondFigureTwo = seconds.find(enums.secondFigure);

        /**
         * @param {number} value
         * @param {jQuery} $figureOne
         * @param {jQuery} $figureTwo
         * @returns {void}
         */
        var checkTime = function (value, $figureOne, $figureTwo) {
            var newFirstDigit = (value || 0).toString().charAt(0);
            var newSecondDigit = (value || 0).toString().charAt(1);
            var $figureOneDigit = $figureOne.find(enums.top).eq(0).html();
            var $figureTwoDigit = $figureTwo.find(enums.top).eq(0).html();

            if (value >= 10) {
                // Animate only if the figure has changed
                if ($figureOneDigit !== newFirstDigit) {
                    animateFigure($figureOne, newFirstDigit);
                }

                if ($figureTwoDigit !== newSecondDigit) {
                    animateFigure($figureTwo, newSecondDigit);
                }
            } else {
                // If we are under 10, replace first figure with 0
                if ($figureOneDigit !== '0') {
                    animateFigure($figureOne, 0);
                }

                if ($figureTwoDigit !== newFirstDigit) {
                    animateFigure($figureTwo, newFirstDigit);
                }
            }
        };

        /**
         * @param {jQuery} $figure
         * @param {number} value
         * @returns {void}
         */
        var animateFigure = function ($figure, value) {
            var $topPart = $figure.find(enums.top);
            var $bottomPart = $figure.find(enums.bottom);
            var $backTopPart = $figure.find(enums.topBack);
            var $backBottomPart = $figure.find(enums.bottomBack);

            // Before we begin, change the back value
            $backTopPart.find('span').html(value);

            // Also change the back bottom value
            $backBottomPart.find('span').html(value);

            if ('#{{Design}}' !== 'ins-countdown-default') {
                $topPart.html(value);
                $bottomPart.html(value);

                return;
            }

            // Then animate
            window.InsAnimation.Animate.to($topPart, 0.8, {
                rotationX: '-180deg',
                transformPerspective: 300,
                ease: window.InsAnimation.Quart.easeOut,
                onComplete: function () {
                    $topPart.html(value);
                    $bottomPart.html(value);
                    window.InsAnimation.Animate.set($topPart, {rotationX: 0});
                }
            });

            window.InsAnimation.Animate.to($backTopPart, 0.8, {
                rotationX: 0,
                transformPerspective: 300,
                ease: window.InsAnimation.Quart.easeOut,
                clearProps: 'all'
            });
        };

        new insCountdown(
            {
                campID: camp.id,
                type: countdownElement.attr('data-countdown-type'),
                timerEndHour: countdownElement.attr('data-countdown-hour'),
                timerEndMinute: countdownElement.attr('data-countdown-minute'),
                recurringStartHour: countdownElement.attr('data-countdown-recurring-start-hour'),
                recurringEndHour: countdownElement.attr('data-countdown-recurring-end-hour'),
                endDate: countdownElement.attr('data-countdown-end-date'),
                endHour: countdownElement.attr('data-countdown-end-hour'),
                closeOnClick: countdownElement.attr('data-countdown-close') || 'off',
                countdownSecond: countdownElement.attr('data-countdown-second') || 'off',
                countdownHideDays: countdownElement.attr('data-countdown-hide-days') || 'off',
                elements: {
                    days: days,
                    hours: hours,
                    minutes: minutes,
                    seconds: seconds
                }
            },
            function (values) {
                Insider.dom(enums.countTitle, days)
                    .html(getNumberTranslation('day', values.days) || 'Days');
                Insider.dom(enums.countTitle, hours)
                    .html(getNumberTranslation('hour', values.hours) || 'Hours');
                Insider.dom(enums.countTitle, minutes)
                    .html(getNumberTranslation('minute', values.minutes) || 'Minutes');
                Insider.dom(enums.countTitle, seconds)
                    .html(getNumberTranslation('second', values.seconds) || 'Seconds');
                // Days
                checkTime(values.days, $dayFigureOne, $dayFigureTwo);
                // Hours
                checkTime(values.hours, $hourFigureOne, $hourFigureTwo);
                // Minutes
                checkTime(values.minutes, $minuteFigureOne, $minuteFigureTwo);
                // Seconds
                checkTime(values.seconds, $secondFigureOne, $secondFigureTwo);

                wrapperElement.show();
            }
        );

        initCouponCode();
    };
}
// Helpers - end
insSlider();

