/* OPT-101165 END */
Insider.__external.AddSliderNavigation = function (config) {
    this.currentDotNumber;
    this.currentAttribute = 'current';
    this.recommenderConfig = config;
    this.variationId = config.variationId;
    this.classCurrentDot = 'ins-current-dot';
    this.classDisableArrow = 'ins-disabled-arrow';
    this.dataCurrentAttribute = 'data-current';
    this.wrapperSelector = '.ins-preview-wrapper-' + this.variationId;
    this.clickEventName = Insider.browser.isMobile() ? 'touchend' : 'click';
    this.browserSelector = Insider.browser.isMobile() ? 'mobile-web' : 'web';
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
        this.wrapperSelector + ' .ins-current-dot { background: #000000 !important }' +
        this.wrapperSelector + ' .ins-slider-dot {text-align: center; display: inline-block !important;}' +
        this.wrapperSelector + ' .ins-disabled-arrow {cursor: pointer !important; }' +
        this.wrapperSelector + ' .ins-dot-element { cursor:pointer; width: 12px; height: 12px; margin: 5px 7px;' +
        ' background: #ffffff; display: block; -webkit-backface-visibility: visible; transition: opacity .2s ease;' +
        ' border-radius: 50% !important; border: 2px solid #000000;}';
};

Insider.__external.AddSliderNavigation.prototype.init = function () {
    var that = this;

    Insider.fns.onElementLoaded(that.wrapperSelector, function () {
        that.reset();
        that.addStyles();
        that.editSlideDot();
        that.setSlideDotClassEvents();
        that.editArrowClass();
        that.autoSlide();
    }).listen();
};

Insider.__external.AddSliderNavigation.prototype.reset = function () {
    Insider.dom(this.wrapperSelector + ' .ins-slider-dot-box').remove();
    Insider.dom('ins-custom-style-' + this.variationId).remove();
};

Insider.__external.AddSliderNavigation.prototype.addStyles = function () {
    Insider.dom('head').append(
        '<style class="ins-custom-style-' + this.variationId + '">' +
        this.styleTag +
        '</style>');
};

Insider.__external.AddSliderNavigation.prototype.editSlideDot = function () {
    var that = this;

    Insider.fns.onElementLoaded(that.selectors.boxItemSelector, function () {
        setTimeout(function () {
            var itemLeftToShow = that.itemLength - that.recommenderConfig.windowItemCount;
            var navigationDotCount = Math.ceil(itemLeftToShow / that.recommenderConfig.dotSlidingItemCount) + 1;
            var count = 0;
            var dotContainer = '';

            for (var index = 0; index < navigationDotCount; index++) {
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
        }, 200);
    }).listen();
};

Insider.__external.AddSliderNavigation.prototype.setSlideDotClassEvents = function () {
    var that = this;

    Insider.fns.onElementLoaded(that.selectors.dotSelector, function () {
        setTimeout(function () {
            that.bindEvents();
            Insider.eventManager.once(that.clickEventName + '.ins:set:class:' + that.variationId,
                that.selectors.mainWrapper + ', ' + that.selectors.dotSelector,
                function () {
                    that.editArrowClass();
                    that.editSlideDotClass();
                });
        }, 500);
    }).listen();
};

Insider.__external.AddSliderNavigation.prototype.bindEvents = function () {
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

Insider.__external.AddSliderNavigation.prototype.slideToLeft = function (customData) {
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

Insider.__external.AddSliderNavigation.prototype.slideToRight = function (customData) {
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

Insider.__external.AddSliderNavigation.prototype.slideTo = function (newCurrentItem) {
    var eachItemWidth = parseFloat(Insider.dom(this.selectors.boxItemSelector).css('width'));
    var betweenItemMargin = parseFloat(Insider.dom(this.selectors.boxItemSelector).css('margin') || 0) * 2;
    var newPosition = newCurrentItem * (eachItemWidth + betweenItemMargin);

    Insider.dom(this.selectors.bodyWrapper).attr(this.dataCurrentAttribute, newCurrentItem);
    Insider.dom(this.selectors.bodyWrapper).css('transform', 'translateX(-' + newPosition + 'px)');
};

Insider.__external.AddSliderNavigation.prototype.editArrowClass = function () {
    var that = this;

    Insider.dom(that.selectors.slideSelector).removeClass(that.classDisableArrow);

    setTimeout(function () {
        var currentData = Number(Insider.dom(that.selectors.bodyWrapper).attr(that.dataCurrentAttribute));
        var itemCount = that.itemLength;

        if (currentData === 0) {
            Insider.dom(that.wrapperSelector + ' .ins-slider-prev').addClass(that.classDisableArrow);
        }

        if ((itemCount < that.recommenderConfig.dotSlidingItemCount) ||
            (currentData === (itemCount - that.recommenderConfig.windowItemCount))) {
            Insider.dom(that.selectors.nextArrow).addClass(that.classDisableArrow);
        }
    }, 500);
};

Insider.__external.AddSliderNavigation.prototype.editSlideDotClass = function () {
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
        Insider.dom('.ins-slider-dot[current="' + currentCount + '"] span').addClass(that.classCurrentDot);

        that.currentDotNumber = Number(Insider.dom(that.selectors.currentDot)
            .parent(that.selectors.slideDot).attr(that.currentAttribute));
    }, 300);
};

Insider.__external.AddSliderNavigation.prototype.autoSlide = function () {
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
/* OPT-101165 END */