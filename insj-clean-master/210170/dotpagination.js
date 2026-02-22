Insider.__external.AddSliderNavigation210170 = function (config) {
    this.currentDotNumber;
    this.currentAttribute = 'current';
    this.recommenderConfig = config;
    this.variationId = config.variationId;
    this.classCurrentDot = 'ins-current-dot';
    this.dataCurrentAttribute = 'data-current';
    this.wrapperSelector = '.ins-preview-wrapper-' + this.variationId;
    this.clickEventName = Insider.browser.isMobile() ? 'touchend' : 'click';
    this.browserSelector = Insider.browser.isDesktop() ? 'web' : 'mobile-web';
    this.selectors = {
        slideDot: '.ins-slider-dot',
        currentDot: '.ins-current-dot',
        nextArrow: this.wrapperSelector + ' .ins-slider-next',
        dotSelector: this.wrapperSelector + ' .ins-slider-dot span',
        slideSelector: this.wrapperSelector + ' .ins-slider-arrow-element',
        bodyWrapper: this.wrapperSelector + ' .ins-' + this.browserSelector + '-smart-recommender-body',
        mainWrapper: this.wrapperSelector + ' .ins-' + this.browserSelector + '-smart-recommender-main-wrapper',
        boxItemSelector: this.wrapperSelector + ' .ins-' + this.browserSelector + '-smart-recommender-box-item',
    };
    this.itemLength = Insider.dom(this.selectors.boxItemSelector).length;
    this.styleTag =
        this.wrapperSelector + ' .ins-current-dot { background: #141414 !important; transform: scale(1) !important; }' +
        this.wrapperSelector + ' .ins-slider-dot {text-align: center; display: inline-block !important;}' +
        this.wrapperSelector + ' .ins-disabled-arrow {opacity: .5 !important; cursor: default !important; }' +
        this.wrapperSelector + ' .ins-dot-element { cursor:pointer; width: 8px; height: 8px; margin: 5px 4px;' +
        ' background: #C0C0C0; display: block; -webkit-backface-visibility: visible; transition: all .3s ease;' +
        ' border-radius: 30px !important; transform-origin: center;}' +
        this.wrapperSelector + ' .ins-dot-distance-0 { transform: scale(1.2) !important; }' +
        this.wrapperSelector + ' .ins-dot-distance-1 { transform: scale(1) !important; }' +
        this.wrapperSelector + ' .ins-dot-distance-2 { transform: scale(0.8) !important; }' +
        this.wrapperSelector + ' .ins-dot-distance-3 { transform: scale(0.6) !important; }' +
        this.wrapperSelector + ' .ins-dot-distance-far { transform: scale(0.5) !important; opacity: 0.7 !important; }';
};

Insider.__external.AddSliderNavigation210170.prototype.init = function () {
    var that = this;

    Insider.fns.onElementLoaded(that.wrapperSelector, function () {
        that.reset();
        that.addStyles();
        that.editSlideDot();
        that.setSlideDotClassEvents();
        that.autoSlide();
    }).listen();
};

Insider.__external.AddSliderNavigation210170.prototype.reset = function () {
    Insider.dom(this.wrapperSelector + ' .ins-slider-dot-box').remove();
    Insider.dom('ins-custom-style-' + this.variationId).remove();
};

Insider.__external.AddSliderNavigation210170.prototype.addStyles = function () {
    Insider.dom('head').append(
        '<style class="ins-custom-style-' + this.variationId + '">' +
        this.styleTag +
        '</style>');
};

Insider.__external.AddSliderNavigation210170.prototype.editSlideDot = function () {
    var that = this;

    Insider.fns.onElementLoaded(that.selectors.boxItemSelector, function () {
        setTimeout(function () {
            var itemLeftToShow = that.itemLength - that.recommenderConfig.windowItemCount;
            var navigationDotCount = Math.ceil(itemLeftToShow / that.recommenderConfig.dotSlidingItemCount) + 1;
            var finalDotCount = navigationDotCount;
            var count = 0;
            var dotContainer = '';

            for (var index = 0; index < finalDotCount; index++) {
                var dotElement =
                    '<div class="ins-slider-dot" current="' + count + '">' +
                    '   <span class="ins-dot-element"></span>' +
                    '</div>';

                count += 1;
                dotContainer += dotElement;
            }

            var slideDotsHTML =
                '<div class="ins-slider-dot-box" style="width: 100%;display: block; text-align: center;">' +
                dotContainer +
                '</div>';

            Insider.dom(that.selectors.mainWrapper).after(slideDotsHTML);
            Insider.dom('.ins-slider-dot:first span').addClass(that.classCurrentDot);
            that.applyInitialDotSizing();
        }, 200);
    }).listen();
};

Insider.__external.AddSliderNavigation210170.prototype.setSlideDotClassEvents = function () {
    var that = this;

    Insider.fns.onElementLoaded(that.selectors.dotSelector, function () {
        setTimeout(function () {
            that.bindEvents();
            Insider.eventManager.once(that.clickEventName + '.ins:set:class:' + that.variationId,
                that.selectors.mainWrapper + ', ' + that.selectors.dotSelector, function () {
                    that.editSlideDotClass();
                });
        }, 500);
    }).listen();
};

Insider.__external.AddSliderNavigation210170.prototype.bindEvents = function () {
    var that = this;
    var slideDotSelector = that.wrapperSelector + ' ' + that.selectors.slideDot;

    Insider.fns.onElementLoaded(slideDotSelector, function () {
        setTimeout(function () {
            that.currentDotNumber = Number(Insider.dom(that.selectors.currentDot)
                .parent(that.selectors.slideDot).attr(that.currentAttribute));

            Insider.eventManager.once(that.clickEventName + '.ins:versus:dot:' + that.variationId, slideDotSelector,
                function (event) {

                    if (event.target.nodeName === 'SPAN') {
                        var selectedDotNumber = Number(Insider.dom(event.target)
                            .parent(that.selectors.slideDot).attr(that.currentAttribute));

                        if (that.currentDotNumber > selectedDotNumber) {
                            that.slideToLeft(that.currentDotNumber - selectedDotNumber);
                        } else if (that.currentDotNumber < selectedDotNumber) {
                            that.slideToRight(selectedDotNumber - that.currentDotNumber);
                        }

                        that.currentDotNumber = selectedDotNumber;
                    }
                });
        }, 300);
    }).listen();
};

Insider.__external.AddSliderNavigation210170.prototype.slideToLeft = function (customData) {
    var currentItem = Number(Insider.dom(this.selectors.bodyWrapper).attr(this.dataCurrentAttribute));
    var newCurrentItem = currentItem -
        (this.recommenderConfig.dotSlidingItemCount * (typeof customData === 'number' ? customData : 1));

    if (newCurrentItem + this.recommenderConfig.dotSlidingItemCount === 0) {
        if (!this.recommenderConfig.isLoopActive) {
            return;
        }

        newCurrentItem = this.itemLength - Math.floor(this.recommenderConfig.windowItemCount);
    } else if (newCurrentItem < 0) {
        newCurrentItem = 0;
    }

    this.slideTo(newCurrentItem);
};

Insider.__external.AddSliderNavigation210170.prototype.slideToRight = function (customData) {
    var currentItem = Number(Insider.dom(this.selectors.bodyWrapper).attr(this.dataCurrentAttribute));
    var newCurrentItem = currentItem +
        (this.recommenderConfig.dotSlidingItemCount * (typeof customData === 'number' ? customData : 1));
    var windowItemCount = Math.floor(this.recommenderConfig.windowItemCount);
    var itemCount = Math.floor(this.itemLength);
    var emptyAreaCount = Math.abs(windowItemCount - this.recommenderConfig.dotSlidingItemCount);

    if (newCurrentItem + emptyAreaCount >= itemCount) {
        if (!this.recommenderConfig.isLoopActive) {
            return;
        }

        newCurrentItem = 0;
    } else if (itemCount - newCurrentItem < windowItemCount) {
        newCurrentItem = itemCount - windowItemCount;
    }

    this.slideTo(newCurrentItem);
};

Insider.__external.AddSliderNavigation210170.prototype.slideTo = function (newCurrentItem) {
    let additonalTranslate = 0;

    if (Insider.browser.isDesktop()) {
        if ((Insider.dom(this.selectors.boxItemSelector)).parent().attr('data-current') - newCurrentItem < 0) {
            additonalTranslate = -10;
        } else if (newCurrentItem === 0) {
            additonalTranslate = 0;
        } else {
            additonalTranslate = -20;
        }
    }

    var eachItemWidth = parseFloat(Insider.dom(this.selectors.boxItemSelector).attr('style')?.match(/width:\s*([\d.]+)px/)?.[1]);
    var betweenItemMargin = parseFloat(Insider.dom(this.selectors.boxItemSelector).parent().css('gap') || 0);
    var newPosition = (newCurrentItem * (eachItemWidth + betweenItemMargin)) + additonalTranslate;

    Insider.dom(this.selectors.bodyWrapper).attr(this.dataCurrentAttribute, newCurrentItem);
    Insider.dom(this.selectors.bodyWrapper).css('transform', 'translateX(-' + newPosition + 'px)');
};

Insider.__external.AddSliderNavigation210170.prototype.applyInitialDotSizing = function () {
    var totalDots = Insider.dom('.ins-slider-dot').length;
    var currentCount = 0;

    for (var i = 0; i < totalDots; i++) {
        var distance = Math.abs(i - currentCount);
        var distanceClass;

        if (distance === 0) {
            distanceClass = 'ins-dot-distance-0';
        } else if (distance === 1) {
            distanceClass = 'ins-dot-distance-1';
        } else if (distance === 2) {
            distanceClass = 'ins-dot-distance-2';
        } else if (distance === 3) {
            distanceClass = 'ins-dot-distance-3';
        } else {
            distanceClass = 'ins-dot-distance-far';
        }

        Insider.dom('.ins-slider-dot[current="' + i + '"] span').addClass(distanceClass);
    }
};

Insider.__external.AddSliderNavigation210170.prototype.editSlideDotClass = function () {
    var that = this;

    setTimeout(function () {
        var dataCurrent = Number(Insider.dom(that.selectors.bodyWrapper).attr(that.dataCurrentAttribute)) || 0;
        var currentCount;
        var dataCurrentMode = dataCurrent % that.recommenderConfig.dotSlidingItemCount;

        if (dataCurrent === 0) {
            currentCount = 0;
        } else if (dataCurrentMode === 0) {
            currentCount = dataCurrent / that.recommenderConfig.dotSlidingItemCount;
        } else if (dataCurrentMode !== 0) {
            currentCount = ((dataCurrent - dataCurrentMode) / that.recommenderConfig.dotSlidingItemCount) + 1;
        }

        Insider.dom('.ins-slider-dot span').removeClass(that.classCurrentDot);
        Insider.dom('.ins-slider-dot span').removeClass('ins-dot-distance-0 ins-dot-distance-1 ins-dot-distance-2 ins-dot-distance-3 ins-dot-distance-far');

        var totalDots = Insider.dom('.ins-slider-dot').length;

        for (var i = 0; i < totalDots; i++) {
            var distance = Math.abs(i - currentCount);
            var distanceClass;

            if (distance === 0) {
                distanceClass = 'ins-dot-distance-0';
                Insider.dom('.ins-slider-dot[current="' + i + '"] span').addClass(that.classCurrentDot);
            } else if (distance === 1) {
                distanceClass = 'ins-dot-distance-1';
            } else if (distance === 2) {
                distanceClass = 'ins-dot-distance-2';
            } else if (distance === 3) {
                distanceClass = 'ins-dot-distance-3';
            } else {
                distanceClass = 'ins-dot-distance-far';
            }

            Insider.dom('.ins-slider-dot[current="' + i + '"] span').addClass(distanceClass);
        }

        that.currentDotNumber = currentCount;
    }, 300);
};

Insider.__external.AddSliderNavigation210170.prototype.autoSlide = function () {
    if (this.recommenderConfig.autoSlide) {
        var attributeName = 'ins-intervalId' + this.variationId;
        var that = this;

        clearInterval(Insider.dom('body').attr(attributeName));

        var intervalId = setInterval(function () {
            Insider.dom(that.selectors.nextArrow).click();
        }, 5000);

        Insider.dom('body').attr(attributeName, intervalId);
    }
};

true;