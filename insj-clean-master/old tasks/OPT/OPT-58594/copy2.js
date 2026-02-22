// Helpers - start
function isUrlEmpty(redirectLink) {
    return ['', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;
}

function getFormTranslation() {
    var defaultConfig = {
        language: 'en_US',
        translation: {
            form1: { day: 'Day', hour: 'Hour', minute: 'Minute', second: 'Second' },
            form2: { day: 'Days', hour: 'Hours', minute: 'Minutes', second: 'Seconds' }
        }
    };
    var language = camp.id != '0' ? spApi.getCamp(camp.id).camp.lang : ActionBuilder.settings.campaignLang;

    if (typeof Insider !== 'undefined') {
        language = camp.id != '0' ? spApi.getCamp(camp.id).camp.lang[0] :
            (ActionBuilder.settings.campaignLang || '').split(',')[0];
    }

    if (typeof spApi.translations[language] === 'undefined') {
        language = spApi.getLang();
    }

    return {
        language: language || defaultConfig.language,
        translation: (spApi.translations[language] || {}).date || defaultConfig.translation
    };
}

function initCouponCode() {
    var self = {};

    var mainWrapper = sQuery('.ins-preview-wrapper-' + camp.id);
    var elements = {
        insCouponButton: '.ins-coupon-button',
        clipboardButton: mainWrapper.find('.ins-element-copy-to-clipboard-button'),
        copyButton: mainWrapper.find('.ins-coupon-button'),
        insCopyToClipboard: '.ins-copy-to-clipboard',
        insCopyToClipboardButton: '.ins-element-copy-to-clipboard-button',
        helloBarWrapper: '.ins-hello-bar-inner',
    };
    var coupon = 'sp-info-c-' + camp.id;
    var isOnActionBuilder = camp.id === 0;

    self.construct = function () {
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
            spApi.loadScript(spApi.staticUrl + 'js/clipboard.min.js', self.setCopyButton);
        } else {
            self.setCopyButton();
        }
    };

    self.setEvents = function () {
        var clickEvent = 'click.insSideMenuCoupon';

        elements.clipboardButton.on(clickEvent, function () {
            var $this = Insider.dom(this);
            var backgroundColor = $this.parent().data('after-click-color') || '#515252';
            var $couponButton = Insider.dom(elements.helloBarContainer).exists()
                ? Insider.dom(elements.helloBarContainer).find(elements.insCouponButton)
                : $this.closest(elements.insCouponButton);

            $this.text('#{{After Click Text}}');

            $couponButton
                .attr('style', $couponButton.attr('style') + '; background-color: ' + backgroundColor + ' !important;');
        });
    };

    /**
     * @returns {boolean}
     */
    self.isCouponExist = function () {
        return spApi.storageData(coupon) !== null;
    };

    self.useCoupon = function () {
        var couponCode = self.isCouponExist() ? spApi.storageData(coupon) : '';

        if (couponCode) {
            var couponContent = sQuery(elements.insCopyToClipboard, mainWrapper);

            elements.clipboardButton.attr('data-clipboard-text', couponCode);
            couponContent.html(couponContent.html().replace('@COUPONCODE', couponCode));
        }
    };

    self.getCoupon = function () {
        if (!spApi['insGetCoupon' + camp.id]) {
            spApi['insGetCoupon' + camp.id] = true;

            sQuery(document).trigger('getCoupon' + camp.id, self.useCoupon);
        }
    };

    self.setCopyButton = function () {
        if (!elements.clipboardButton.hasClass('ins-show-assistant')) {
            sQuery(document).trigger('setCopyButton' + camp.id, elements.insCopyToClipboardButton);
        }
    };

    self.construct();
}

function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR'];

    return rightToLeftLangList.indexOf(spApi.getLang()) > -1;
}

function helloBarManageRedirect() {
    var enums = {
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        helloBarContainer: '.ins-hello-bar-element-container',
        namespace: '.ins:wrapper-redirect-' + camp.id,
    };

    if (camp.id === 0) {
        return;
    }

    var helloBarContainer = Insider.dom(enums.contentWrapper + ' ' + enums.helloBarContainer);

    helloBarContainer.accessNodes(function (slide) {
        var slideElement = Insider.dom(slide);
        var config = { link: slideElement.data('href'), blank: slideElement.data('blank') };

        if (!isUrlEmpty(config.link)) {
            slideElement.css('cursor', 'pointer');

            Insider.eventManager
                .off('click' + enums.namespace, slide).on('click' + enums.namespace, slide, function () {
                    if (config.blank) {
                        window.open(config.link, '_blank');
                    } else {
                        window.location.href = config.blank;
                    }
                });
        }
    });
}

function getNumberTranslation(type, number) {
    var formTranslation = getFormTranslation();
    var campLang = formTranslation.language;
    var dateTrans = formTranslation.translation;

    return spApi.pluralForm.get(
        campLang,
        number,
        dateTrans.form1[type],
        (dateTrans.form2 || [])[type],
        (dateTrans.form3 || [])[type],
        (dateTrans.form4 || [])[type]
    );
}

function initHelloBarV2() {
    var previewWrapper = '.ins-preview-wrapper-' + camp.id;
    var helloBar = {
        previewWrapper: '.ins-preview-wrapper',
        container: previewWrapper + ' #ins-hello-bar',
        slideContainer: previewWrapper + ' .ins-hello-bar-slide-container',
        slideItem: previewWrapper + ' .ins-hello-bar-slide',
        elementContainer: previewWrapper + ' .ins-hello-bar-element-container',
        closeButton: previewWrapper + ' .ins-element-close-button',
        width: 0,
        fullWidth: 0,
        buttonSelector: '.ins-hello-bar-element-container > div[id^=wrap-button]',
        textSelector: '.ins-hello-bar-element-container > div[id^=wrap-text]',
        cloneSlide: 'ins-clone-slide',
        horizontal: 'horizontal',
        vertical: 'vertical',
        verticalContainer: 'ins-vertical-container',
        sticky: '.ins-sticky',
        stickyWrapper: '.ins-sticky-wrapper',
        rtl: 'ins-hello-bar-rtl',
        defaultCursor: 'ins-default-cursor',
        sliderContainerTransition: 'ins-hello-bar-slide-container-transition',
        notification: 'ins-notification',
        close: 'close',
        slide: 'div[class*="ins-hello-bar-slide"]',
        height: '#{{Height}}',
    };
    var elementLibrary = {
        image: '.ins-sticker-element',
        text: '.adaptive-title',
        countdown: '.ins-countdown-element-content',
        button: '.ins-adaptive-button-wrapper',
        couponCode: '.ins-coupon-content'
    };
    var isOnApi = camp.id !== 0;
    var slideCount;
    var helloBarInterval;
    var isResize = false;

    /**
     * @returns {void}
     */
    var initialize = function () {
        reset();
        initSlider();
        startAnimation();
        setEvents();
        helloBarManageRedirect();
    };

    /**
     * @returns {void}
     */
    var reset = function () {
        Insider.dom(helloBar.slideContainer).css('transform', 'unset');

        clearInterval(helloBarInterval);
    };

    /**
     * @returns {boolean}
     */
    var initSlider = function () {
        setContainerDetails();
        cloneFirstSlide();
        setSliderDimensions();

        if (isArabic()) {
            changeRightToLeft();
        }

        if (isResize) {
            return false;
        }

        countdown(helloBar.previewWrapper + '-' + camp.id);
        setDefaultCursor();

        return true;
    };

    /**
     * @returns {void}
     */
    var setContainerDetails = function () {
        var $container = Insider.dom(helloBar.container);

        helloBar.width = $container.width();
        helloBar.fullWidth = Insider.dom(document).width();
        helloBar.height = $container.height();
        helloBar.animationType = $container.attr('ins-animation') || helloBar.horizontal;
    };

    /**
     * @returns {boolean}
     */
    var cloneFirstSlide = function () {
        if (!isOnApi) {
            return false;
        }

        Insider.dom(helloBar.slideContainer)
            .append(Insider.dom(helloBar.slideItem).first().clone().addClass(helloBar.cloneSlide));

        return true;
    };

    /**
     * @returns {boolean}
     */
    var setSliderDimensions = function () {
        var sliderDimensions = getContainerDimensions();
        var $slideContainer = Insider.dom(helloBar.slideContainer);

        if (sliderDimensions.width === 0 && sliderDimensions.height === 0) {
            return false;
        }

        if (Insider.browser.isDesktop()) {
            $slideContainer.width(sliderDimensions.width).height(sliderDimensions.height);
        } else {
            var wrapperWidthPercentage = Insider.dom(previewWrapper).width() / window.innerWidth;
            var slideContainerWidth = (
                100 / 100 * Number('#{{Width}}') * getSlideCount() * wrapperWidthPercentage
            ) + 'vw';
            var slideContainerHeight = sliderDimensions.height + 'px';

            $slideContainer.attr('style', 'width:' + slideContainerWidth + '; height:' + slideContainerHeight);
        }

        if (helloBar.animationType === helloBar.vertical) {
            $slideContainer.addClass(helloBar.verticalContainer);
        }

        Insider.dom(helloBar.slideItem).css({
            height: sliderDimensions.height / slideCount + 'px',
            width: 100 / slideCount + '%'
        });

        return true;
    };

    /**
     * @returns {object}
     */
    var getContainerDimensions = function () {
        slideCount = getSlideCount();

        return { width: stickyWidth() * slideCount, height: helloBar.height * slideCount };
    };

    /**
     * @returns {number}
     */
    var getSlideCount = function () {
        return Insider.dom(helloBar.slideItem).length;
    };

    /**
     * @returns {number}
     */
    var stickyWidth = function () {
        return Insider.dom(helloBar.sticky).exists() || Insider.dom(helloBar.stickyWrapper).exists()
            ? helloBar.fullWidth
            : helloBar.width;
    };

    /**
     * @returns {void}
     */
    var changeRightToLeft = function () {
        Insider.dom(helloBar.elementContainer + ', ' + helloBar.closeButton).addClass(helloBar.rtl);
    };

    /**
     * @returns {void}
     */
    var setDefaultCursor = function () {
        if (isOnApi) {
            Insider.dom(elementLibrary.image + ', ' + elementLibrary.couponCode + ', ' +
                elementLibrary.countdown + ', ' + elementLibrary.button + ', ' + elementLibrary.text)
                .addClass(helloBar.defaultCursor);
        }
    };

    /**
     * @returns {boolean}
     */
    var startAnimation = function () {
        var animationConfig = {
            speed: parseFloat('#{{Animation Speed}}'),
            duration: parseFloat('#{{Message Duration}}')
        };
        var $slideItem = Insider.dom(helloBar.slideItem).not('.' + helloBar.cloneSlide);

        if (!isOnApi || $slideItem.length === 1) {
            return false;
        }

        var pageIndex = 0;
        var $slideContainer = Insider.dom(helloBar.slideContainer);

        helloBarInterval = setInterval(function () {
            $slideContainer.addClass(helloBar.sliderContainerTransition);

            pageIndex++;

            changeSlide(pageIndex);

            if ((pageIndex + 1) === slideCount) {
                setTimeout(function () {
                    $slideContainer.removeClass(helloBar.sliderContainerTransition);

                    pageIndex = 0;

                    changeSlide(pageIndex);
                }, animationConfig.speed * 1000);
            }
        }, (animationConfig.speed + animationConfig.duration) * 1000);

        return true;
    };

    /**
     * @param {number} slideIndex
     * @returns {void}
     */
    var changeSlide = function (slideIndex) {
        var translateDirection = 'translateX';
        var targetTransform = (slideIndex * stickyWidth());

        if (!isAnimationHorizontal()) {
            translateDirection = 'translateY';
            targetTransform = (slideIndex * helloBar.height);
        }

        var translate = translateDirection + '(-' + targetTransform + 'px)';

        Insider.dom(helloBar.slideContainer).css('transform', translate);
    };

    /**
     * @returns {boolean}
     */
    var isAnimationHorizontal = function () {
        return helloBar.animationType === helloBar.horizontal;
    };

    /**
     * @returns {void}
     */
    var setEvents = function () {
        if (!isOnApi) {
            Insider.eventManager.once('goToSelectedPage', function (event, pageId) {
                if (pageId.indexOf(helloBar.notification) === -1) {
                    if (pageId.indexOf(helloBar.close) > -1) {
                        return false;
                    }

                    var pageIndex = Insider.dom('#' + pageId).closest(helloBar.slide).index();

                    setContainerDetails();
                    changeSlide(pageIndex);
                }
            });
        }

        /* OPT-58594 START */
        Insider.eventManager.once('click.ins:copy:text:' + camp.id,
            previewWrapper + ' ' + helloBar.buttonSelector + ':eq(0)', function () {
                Insider.dom('body').append('<input class="ins-copy-input-' + camp.id + '">');

                var $insCopyInput = Insider.dom('.ins-copy-input-' + camp.id);
                var copyText = (Insider.dom(previewWrapper + ' ' + helloBar.textSelector)
                    .first().text().split(/[「」]/) || [])[1] || '';

                $insCopyInput.val(copyText);
                ($insCopyInput.getNode(0) || {}).select();

                document.execCommand('copy');

                $insCopyInput.remove();
            });
        /* OPT-58594 END */

        Insider.eventManager.once('resize.helloBar', window, function () {
            isResize = true;

            initialize();
        });

        Insider.eventManager.once('framelessInited' + camp.id, initialize);

        Insider.eventManager.once('framelessClose' + camp.id, clearInterval.bind(this, helloBarInterval));
    };

    initialize();
}

function countdown(mainWrapper) {
    var enums = {
        countdownElement: '.ins-element-countdown',
        contentWrapper: '.ins-content-wrapper',
        elementContent: '.ins-element-content',
        couponContent: '.ins-coupon-content',
        days: '.ins-days',
        hours: '.ins-hours',
        minutes: '.ins-min',
        seconds: '.ins-sec',
        figure: '.ins-figure',
        top: '.top',
        bottom: '.bottom',
        topBack: '.top-back',
        bottomBack: '.bottom-back',
        countTitle: '.count-title',
        requestUrls: {
            countdown: 'https://assets.api.useinsider.com/js/third-party/ins-countdown.js',
            animation: 'https://assets.api.useinsider.com/js/third-party/ins-animation.js'
        },
    };
    var wrapperElement = Insider.dom(mainWrapper);

    if (Insider.dom(enums.countdownElement).css('display') === 'none') {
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

        var $dayFigureOne = days.find(enums.figure).eq(0);
        var $dayFigureTwo = days.find(enums.figure).eq(1);
        var $hourFigureOne = hours.find(enums.figure).eq(0);
        var $hourFigureTwo = hours.find(enums.figure).eq(1);
        var $minuteFigureOne = minutes.find(enums.figure).eq(0);
        var $minuteFigureTwo = minutes.find(enums.figure).eq(1);
        var $secondFigureOne = seconds.find(enums.figure).eq(0);
        var $secondFigureTwo = seconds.find(enums.figure).eq(1);

        /**
         * @param {number} value
         * @param {jQuery} $figureOne
         * @param {jQuery} $figureTwo
         * @returns {void}
         */
        var checkTime = function (value, $figureOne, $figureTwo) {
            var newFirstDigit = value.toString().charAt(0);
            var newSecondDigit = value.toString().charAt(1);
            var $figureOneDigit = $figureOne.find(enums.top).html();
            var $figureTwoDigit = $figureTwo.find(enums.top).html();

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
            spApi.InsAnimation.to($topPart, 0.8, {
                rotationX: '-180deg',
                transformPerspective: 300,
                ease: spApi.Quart.easeOut,
                onComplete: function () {
                    $topPart.html(value);
                    $bottomPart.html(value);
                    spApi.InsAnimation.set($topPart, { rotationX: 0 });
                }
            });

            spApi.InsAnimation.to($backTopPart, 0.8, {
                rotationX: 0,
                transformPerspective: 300,
                ease: spApi.Quart.easeOut,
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
initHelloBarV2();
