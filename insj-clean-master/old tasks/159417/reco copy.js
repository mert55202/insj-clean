var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';
/* OPT-145245 START */
const userId = Insider.getUserId();
const segmentId = ((Insider.storage.localStorage.get('ins-mikro-segment-id-145245') || {})[userId] || {})
    .secondMicroSegmentId || '0';
const purchasedProductCategories = Insider.storage.localStorage.get(`ins-paid-categories-${ camp.id }`); /* OPT-159417 */
debugger;
/* OPT-145245 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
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
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-102509 START */
    hooks: {
        fillGeneralProductContent: {
            after(item) {
                var $productName = this.global.itemContainer.find('.ins-product-name');
                var productName = $productName.text().trim();
                var productAttributes = item.product_attributes || {};
                var attributeClass = 'ins-custom-attribute';

                if (productAttributes.brand && productName.indexOf(productAttributes.brand || '') > -1) {
                    var nameArray = productName.split(productAttributes.brand);
                    var boldName = nameArray.join(productAttributes.brand.bold());

                    $productName.html(boldName);
                }

                if (productAttributes.cok_satanlar_badge) {
                    this.global.itemContainer.find('.' + attributeClass).remove();

                    this.global.itemContainer.find('.ins-image-box').append(
                        '<div class="' + attributeClass + '">' +
                            '<div class="ins-best-seller-badge"> Çok Satanlar </div>' +
                        '</div>');
                } else {
                    this.global.itemContainer.find('.' + attributeClass).remove();
                }
            }
        },
        /* OPT-145245 START */
        getEndpoint: {
            before() {
                return `${ this.getEndpoint() }&filter=([product_attributes.micro_segment_rank2][~][${ segmentId }:]*[category][!=][${ purchasedProductCategories.join('||') || '-' }])`;
            }
            
        },
        generateTemplate: {
            self(endpoint) {
                !this.global.templateConfig.classes && this.hideByState(true);

                Insider.request.get({
                    url: endpoint,
                    success: function (response) {
                        const data = response.data;

                        const getMicroSegmentRank = product => ((product.product_attributes || {})
                            .micro_segment_rank1 || []).find(rank => rank.includes(`${ segmentId }:`));

                        const sortKey = (item) => parseInt(getMicroSegmentRank(item)?.split(':')[1] ?? ''); /* OPT-148149 */

                        const sortedData = data.sort((acculmator, currentValue) =>
                            sortKey(acculmator) - sortKey(currentValue));

                        Insider.request.get({
                            url: `https://recommendationv2.api.useinsider.com/v2/user-based?details=true&locale=${ Insider.systemRules.call('getLocale') }&partnerName=${ Insider.partner.name }&size=15&currency=${ Insider.systemRules.call('getCurrency') }&userId=${ userId }&filter=([category][!=][${ purchasedProductCategories.join('||') || '-'}])`,
                            parse: true,
                            success: function (response) {
                                response.data.forEach((product) => sortedData.push(product));

                                this.hideByState(sortedData.length < 5);
                                this.changeOverlayVisibility(!(sortedData.length < 5));

                                this.global.proxy
                                    .call(this, 'predictiveFeed', 'buildTemplateForProducts', sortedData);
                            }.bind(this),
                            error(error) {
                                Insider.logger.log(`ES6 flag endpoint failed! Error message: ${ error }`);
                            }
                        });
                    }.bind(this),
                    parse: true,
                });
            }
        },
        /* OPT-145245 END */
    }
    /* OPT-102509 END */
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
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') + 0.7, /* OPT-102509 */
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

        /* OPT-102509 START */
        if (window.innerHeight < window.innerWidth) {
            windowItemCount = 4.6;
        } else {
            windowItemCount = 1.7;
        }
        /* OPT-102509 END */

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
        smartRecommenderSlider.bindMobileEvents();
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





