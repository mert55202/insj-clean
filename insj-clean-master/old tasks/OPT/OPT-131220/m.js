var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';
/* OPT-121668 START */
let previousWindowWidth = window.innerWidth;
/* OPT-131220 START */
const categoryConfig = {
    women: {
        link: 'https://www.lcwaikiki.ua/uk-UA/UA/product-group/women',
        filter: 'Жінкам',
        redirectText: 'Все лидеры продаж'
    },
    men: {
        link: 'https://www.lcwaikiki.ua/uk-UA/UA/product-group/men',
        filter: 'Чоловік',
        redirectText: 'Все лидеры продаж'
    },
    kids: {
        link: 'https://www.lcwaikiki.ua/uk-UA/UA/product-group/kids',
        filter: 'Хлопчикам||Дівчаткам',
        redirectText: 'Все лидеры продаж'
    },
    baby: {
        link: 'https://www.lcwaikiki.ua/uk-UA/UA/product-group/baby',
        filter: 'Хлопчикам||Дівчаткам',
        redirectText: 'Все лидеры продаж'
    },
    home: {
        link: 'https://www.lcwaikiki.ua/uk-UA/UA/catalog/lcw-home',
        filter: 'LCW Home',
        redirectText: 'Все лидеры продаж'
    }
};

let selectedCategory = 'women';
let dotSlider = {};
/* OPT-131220 END */
/* OPT-121668 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-121668 START */
        selected: 'selected',
        productWrapper: 'ins-mobile-web-smart-recommender-box-item',
        categoryPageLink: 'ins-category-page-link',
        /* OPT-121668 END */
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        /* OPT-121668 START */
        categoryListItem: `${ mainWrapper } .ins-category-list-item`,
        categoryPageLink: `${ mainWrapper } .ins-category-page-link`
        /* OPT-121668 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-121688 START */
    hooks: {
        getEndpoint: {
            self: function () {
                return `${ this.getEndpoint() }&filter=[category][=][${ categoryConfig[selectedCategory].filter }]`;
            }
        }
    }
    /* OPT-121688 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container'
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length + 1,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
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
        var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(elements.productImageBox).height(eachItemWidth * 1.25); /* OPT-121668 */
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

        /* OPT-121668 START */
        if (Insider.fns.isFunction(dotSlider.slideTo) && Insider.fns.isFunction(dotSlider.editSlideDotClass)) {
            dotSlider.slideTo(0);
            dotSlider.editSlideDotClass();
        }
        /* OPT-121668 END */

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

    /* OPT-121668 START */
    smartRecommenderSlider.bindMobileEvents = () => {
        smartRecommenderSlider.bindWebEvents();

        const selector = templateConfig.selectors.recommendationBody;
        const eventNames = {
            touchStart: `touchstart.ins-slider-touch-start-${ camp.id }`,
            touchMove: `touchmove.ins-slider-touch-move-${ camp.id }`,
            sliderNext: `click.ins-slider-next-${ camp.id }`,
            sliderPrev: `click.ins-slider-prev-${ camp.id }`,
            orientationchange: `orientationchange.ins-slider-orientationchange-${ camp.id }`,
            resize: `resize.ins-slider-resize-${ camp.id }`,
        };
        const events = {
            touchstart: (event) => {
                const touch = event.originalEvent.touches[0];

                xDown = touch.clientX;
                yDown = touch.clientY;
            },
            touchmove: (event) => {
                if (!xDown || !yDown) {
                    return;
                }

                const touch = event.originalEvent.touches[0];
                const xUp = touch.clientX;
                const yUp = touch.clientY;
                const xDiff = xDown - xUp;
                const yDiff = yDown - yUp;

                if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                    event.preventDefault();

                    if (xDiff > 0) {
                        smartRecommenderSlider.slideToRight();
                    } else {
                        smartRecommenderSlider.slideToLeft();
                    }
                }

                xDown = null;
                yDown = null;
            },
            sizeChange: () => {
                if (previousWindowWidth === window.innerWidth) {
                    return false;
                }

                previousWindowWidth = window.innerWidth;

                smartRecommenderSlider.slideTo(0);

                return true;
            },
        };

        Insider.eventManager
            .off(eventNames.touchStart, selector)
            .on(eventNames.touchStart, selector, events.touchstart);
        Insider.eventManager
            .off(eventNames.touchMove, selector)
            .on(eventNames.touchMove, selector, events.touchmove, { passive: false });
        Insider.eventManager
            .off(eventNames.orientationchange, window)
            .on(eventNames.orientationchange, window, events.sizeChange, { passive: false });
    };

    smartRecommenderSlider.setCategoryConfig = () => {
        const { categoryListItem } = templateConfig.selectors;
        const { selected } = templateConfig.classes;

        Insider.dom(`${ categoryListItem }[data-category="${ selectedCategory }"]`).addClass(selected);

        Insider.eventManager.once(`click.select:category:${ camp.id }`, categoryListItem, (event) => {
            const $target = Insider.dom(event.target);

            if ($target.hasClass(selected)) {
                return false;
            }

            selectedCategory = $target.attr('data-category');

            Insider.dom(`${ categoryListItem }.${ selected }`).removeClass(selected);

            $target.addClass(selected);

            Insider.eventManager.dispatch(`framelessInited${ camp.id }`);
        });
    };

    smartRecommenderSlider.addCategoryDirection = () => {
        const { productWrapper, categoryPageLink } = templateConfig.classes;
        const lastItemHtml =
        `<li class="${ productWrapper }">
            <a class="${ categoryPageLink }" href="${ categoryConfig[selectedCategory].link }">
                <span>
                    ${ categoryConfig[selectedCategory].redirectText }
                </span>
            </a>
        </li>`;

        Insider.dom(elements.ul).append(lastItemHtml);
    };
    /* OPT-121668 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();

        /* OPT-121668 START */
        smartRecommenderSlider.setCategoryConfig();
        smartRecommenderSlider.addCategoryDirection();
        /* OPT-121668 END */

        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindMobileEvents();
        smartRecommenderSlider.checkRtlStatus();

        /* OPT-121668 START */
        const configuration = {
            autoSlide: false,
            dotSlidingItemCount: 0 || Number('#{{Sliding Number}}'),
            variationId: camp.id,
            isLoopActive: '#{{Slider Loop}}',
            windowItemCount: Number('#{{Display Product Number}}'),
            recommenderInstance: smartRecommenderSlider
        };
        
        if (Insider.fns.isFunction(Insider.__external.AddSliderNavigation)) {
            dotSlider = new Insider.__external.AddSliderNavigation(configuration);
        
            dotSlider.init();
        } else {
            Insider.logger.log('Insider.__external.AddSliderNavigation is not a function');
        }
        /* OPT-121668 END */
        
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