var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    hooks: {
        fillGeneralProductContent: {
            after: function (item) {
                var subBrand = (item.product_attributes || {}).subbrand;

                this.global.itemContainer.find('.ins-product-subbrand-name').text(subBrand);
            }
        },
        getEndpoint: {
            self: function () {
                return this.getEndpoint().replace('000000', Insider.systemRules.call('getCurrentProduct').price * 2);
            }
        },
        generateTemplate: {
            self: function (endpoint) {
                Insider.request.get({
                    url: endpoint,
                    success: function (response) {
                        if (this.insufficientProductCount(response)) {
                            this.hideByState(true);

                            return false;
                        }

                        this.hideByState(false);

                        response.data = response.data.sort(function (a, b) {
                            return a.price - b.price;
                        });

                        this.global.proxy.call(this, 'predictiveFeed', 'buildTemplateForProducts', response.data);
                    }.bind(this),
                    parse: true,
                });
            }
        }
    }
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: mainWrapper + ' .ins-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container'
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            isAddToCartWithImage: '#{{Add To Cart Button Image Checkbox}}' === 'true',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            isAddToCartTextButtonActive: '#{{Add to Cart Button Type}}' === 'text_button',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background'
        }
    };
};

// Override slider module for this template
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        settings.windowItemCount = 3;

        if (window.innerWidth > 1200) {
            settings.windowItemCount = 5;
        }

        var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', 'width:' + settings.productNameWidth + ' !important');
        }

        if (smartRecommenderSlider.isMultipleRow()) {
            Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
            Insider.dom(elements.arrowWrapper).remove();
            var maxVisibleProductCount = Math.floor(settings.windowItemCount) *
                smartRecommenderSlider.settings.numberOfRows;

            Insider.dom(templateConfig.selectors.productWrapper).each(function (index, element) {
                if (index >= maxVisibleProductCount) {
                    Insider.dom(element).attr('style', 'display: none !important');
                }
            });
        }

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.setAddToCartDimensions = function () {
        var isAddToCartButtonVisible = Insider.dom(elements.addToCart).visible().length > 0;

        if (!settings.isAddToCartTextButtonActive && isAddToCartButtonVisible) {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.textActive)
                .addClass(settings.iconActive);
        } else {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.iconActive)
                .addClass(settings.textActive);
        }

        if (settings.addToCartButtonHeight) {
            Insider.dom(elements.addToCart).height(settings.addToCartButtonHeight);
        }

        if (settings.addToCartButtonWidth) {
            Insider.dom(elements.addToCart).width(settings.addToCartButtonWidth);
        }

        if (settings.isAddToCartWithImage) {
            Insider.dom(elements.addToCart).addClass(settings.addToCartWithImageClass);
            Insider.dom(elements.addToCartText).parent().remove();
            Insider.dom(elements.addToCartIcon).remove();
        }
    };

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit: sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig: setSliderConfig
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        charset: 'UTF-8',
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

/* HOMEWORK-KEREM START */
(function (self) {
    var $previewSelector = '.ins-preview-wrapper-' + camp.id;
    var $element = Insider.dom($previewSelector + ' .ins-web-smart-recommender-body');
    var xDown;
    var yDown;
    var touchEvents = {
        touchstart: function (event) {
            var touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];

            xDown = touch.clientX;
            yDown = touch.clientY;
        },
        touchmove: function (event) {
            var touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];
            var xUp = touch.clientX;
            var yUp = touch.clientY;
            var xDiff = xDown - xUp;
            var yDiff = yDown - yUp;

            if (!xDown || !yDown) {
                return;
            }

            if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                event.preventDefault();

                if (xDiff > 0) {
                    Insider.dom($previewSelector + ' .ins-slider-next').click();
                } else {
                    Insider.dom($previewSelector + ' .ins-slider-prev').click();
                }
            }

            xDown = null;
            yDown = null;
        }
    };

    var events = touchEvents;

    self.init = function () {
        self.bindEvents();
    };

    self.bindEvents = function () {
        Insider.eventManager.once('mousedown.ins:web:slide' + camp.id, $element, events.touchstart);
        Insider.eventManager.once('mousemove.ins:web:slide' + camp.id, $element, events.touchmove);
    };

    self.init();
})({});

/* OPT-39247 START */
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
        this.wrapperSelector + ' .ins-current-dot { background: #869791 !important }' +
        this.wrapperSelector + ' .ins-slider-dot {text-align: center; display: inline-block !important;}' +
        this.wrapperSelector + ' .ins-disabled-arrow {opacity: .5 !important; cursor: default !important; }' +
        this.wrapperSelector + ' .ins-dot-element { cursor:pointer; width: 10px; height: 10px; margin: 5px 7px;' +
        ' background: #d6d6d6; display: block; -webkit-backface-visibility: visible; transition: opacity .2s ease;' +
        ' border-radius: 30px !important;}';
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

var configuration = {
    autoSlide: false,
    dotSlidingItemCount: 0 || Number('#{{Sliding Number}}'),
    variationId: camp.id,
    isLoopActive: '#{{Slider Loop}}',
    windowItemCount: Number('#{{Display Product Number}}'),
};

typeof Insider.__external.AddSliderNavigation === 'function' &&
    new Insider.__external.AddSliderNavigation(configuration).init();