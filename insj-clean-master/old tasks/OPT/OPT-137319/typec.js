/* OPT-135987 START */
(function (self) {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 285 : 286;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isTitleFrame = variationId === 'c177' || variationId === 'c179';
    const isBlockFrame = variationId === 'c178' || variationId === 'c180';

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        blockWrapper: `ins-custom-block-wrapper-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        title: `ins-custom-title-${ variationId }`,
        subtitle: `ins-custom-subtitle-${ variationId }`,
        subText: `ins-custom-subtext-${ variationId }`,
        cartIcon: `ins-custom-cart-icon-${ variationId }`,
        defaultGoal: `sp-custom-${ variationId }-1`,
        boldText: `ins-custom-bold-${ variationId }`,
        link: `ins-custom-link-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((accumulator, nextItem) => {
        accumulator[nextItem] = `.${ classes[nextItem] }`;

        return accumulator;
    }, {
        offerContainer: '.offers-container',
        fibreItem: '.offers-container > div:contains(Fibre)',
    });

    const config = {
        cartIconLink: 'https://image.useinsider.com/sfrbusiness/defaultImageLibrary/blobid1-20230623-091934-1687516777.png',
        redirectLink: `${ Insider.fns.parseURL().protocol }://static.s-sfr.fr/media/BOL-formulaire-offre-de-remboursement.pdf`,
        text: 'Offre de remboursement jusqu’à 100 € HT (8)',
        title: 'Offre de remboursement',
        subText: 'En ce moment,',
        boldText: 'nous vous remboursons jusqu’à 100 € HT de frais de résiliation',
        subTextContinue: 'de votre ancien opérateur.',
        redirectText: 'En savoir plus'
    };

    self.init = () => {
        setTimeout(() => {
            if (variationId && Insider.fns.hasParameter('/panier') && Insider.dom(selectors.fibreItem).exists()) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                }

                Insider.campaign.custom.show(variationId);
            }
        }, 1500);

        self.listenNextStepGoal();
    };

    self.reset = () => {
        const { wrapper, blockWrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }, ${ blockWrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, blockWrapper, title, blockTitle, subText, boldText, subtitle, container, link } = selectors;

        const style =
        `${ wrapper } {
            padding: 6px 18px;
            background: #FFD43C;
            width: max-content;
            border-radius: 5px 5px 0px 0px;
            cursor: default;
            box-shadow: 0 0.25rem 0.5625rem #807f9938;
        }
        ${ container } {
            border-radius: 0 7px 7px;
            border: 2px solid #FFD43C;
            padding: 15px;
            display: flex;
            gap: 20px;
            font-size: 12px;
            font-weight: 400;
            line-height: 19px;
            letter-spacing: 0em;
            text-align: left;
        }
        ${ blockWrapper } ${ title } {
            background: #FFD43C;
            width: max-content;
            padding: 4px 15px;
            border-radius: 5px 7px 0 0;
        }
        ${ title } {
            font-weight: 900;
            font-size: 10px;
            line-height: 10px;
            letter-spacing: 0.02em;
            text-align: left;
            text-transform: uppercase;
            font-family: 'SFR-Black';
            display: flex;
            gap: 2px;
        }
        ${ blockTitle } {
            background: #FFD43C;
            padding: 4px 20px;
            width: max-content;
            border-radius: 5px 5px 0 0;
        }
        ${ subtitle } {
            font-size: 8px;
            line-height: 5px;
        }
        ${ boldText } {
            font-weight: 700;
            display: inline-block;
            font-family: SFR-Bold;
        }
        ${ link } {
            color: black;
            text-decoration: underline;
            margin-left: 3px;
            cursor: pointer;
        }
        ${ link }:hover {
            color: black;
        }
        ${ container } img {
            width: 25px;
            object-fit: contain;
        }
        @media screen and (max-width: 1000px) {
            ${ wrapper } {
                padding: 8px 8px;
            }
            ${ blockWrapper } {
                margin-bottom: 20px;
            }
            ${ title } {
                text-transform: unset;
                font-size: 11px !important;
                flex-direction: column;
                gap: 4px;
            }
            ${ link } {
                font-family: SFR-Regular,arial,sans-serif !important;
                margin: 0px;
            }
        }
        @media screen and (min-width: 767px) and (max-width: 1000px) {
            ${ subText } {
                width: 62%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, blockWrapper, container, cartIcon, title, blockTitle,
            subText, boldText, link, defaultGoal } = classes;
        const isNewLine = isDesktop ? '' : '<br>';

        if (isTitleFrame) {
            const frameHTML =
            `<div class="${ wrapper }">
                <div class="${ title }">
                    ${ config.text }
                    ${ isNewLine }
                    <a class="${ link } ${ defaultGoal }" href="${ config.redirectLink }" target="_blank">
                            ${ config.redirectText }
                        </a>
                </div>
            </div>`;

            Insider.dom(`${ selectors.fibreItem } app-internet-article`).prepend(frameHTML);
        } else if (isBlockFrame) {
            const frameHTML =
            `<div class="${ blockWrapper }">
                <div class="${ title } ${ blockTitle }">${ config.title }</div>
                <div class="${ container }">
                    <img class="${ cartIcon }" src="${ config.cartIconLink }">
                    <div class="${ subText }">
                        ${ config.subText }
                        ${ isNewLine }
                        <span class="${ boldText }">${ config.boldText }</span>
                        <br>
                        ${ config.subTextContinue }
                        ${ isNewLine }
                        <a class="${ link } ${ defaultGoal }" href="${ config.redirectLink }" target="_blank">
                            ${ config.redirectText }
                        </a>
                    </div>
                </div>
            </div>`;

            Insider.dom(selectors.fibreItem).after(frameHTML);
        }
    };

    self.listenNextStepGoal = () => {
        if (Insider.fns.hasParameter('validation-commande/informations')) {
            const nextStepGoalId = 32;

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, nextStepGoalId, true);
            } else {
                Insider.logger.log('sendCustomGoal not found!');
            }
        }
    };

    self.init();
})({});

false;
/* OPT-135987 END */

var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-body .ins-mobile-web-smart-recommender-box-item',
        productItem: mainWrapper + ' .ins-mobile-web-smart-recommender-box-item .ins-product-content',
        innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToWishlistWrapper: mainWrapper + ' .ins-add-to-wishlist, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        productImageIconButtonMouseEventTarget: mainWrapper + ' .ins-product-image-button .ins-mouse-event-target',
        dropdownContainer: mainWrapper + ' .ins-product-dropdown-container',
        productCardDesigner: mainWrapper + ' .ins-product-card-designer',
        productCardDesignerItem: mainWrapper + ' .ins-product-card-designer > .ins-mobile-web-smart-recommender-box-item',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
    },
    /* OPT-133836 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (item) {
                const productAttributes = item.product_attributes || {};
                const reviewCount = productAttributes.review_count || 0;
                const reviewRating = productAttributes.review_rate || 0;
                const discountRate = (item.discount || {})[Insider.systemRules.call('getCurrency')] || 0;
                const $rating = this.global.itemContainer.find('.ins-product-rating');
                const $cart = this.global.itemContainer.find('.ins-layout-wrapper.ins-sortable-container');
                const $price = this.global.itemContainer.find('.ins-product-price');
                const splittedPrice = $price.text().split(' ');
                const flagAttributes = {
                    reco_tag_1: 'TV상품',
                    reco_tag_2: '청구할인',
                    reco_tag_3: '무료배송',
                    reco_tag_4: '무이자',
                };
            
                const priceHtml = `${ Math.floor(discountRate) !== 0
                    ? `<div class="ins-discount-percent">${ Math.floor(discountRate) }%</div>`
                    : '' }
                <strong>${ splittedPrice[0] }</strong> 
                <light>${ splittedPrice[1] }</light>`;

                let reviewHtml = '';

                $price.html(priceHtml);
            
                if (Number(reviewCount) > 0) {
                    reviewHtml =
                    `<div class="ins-review-container">
                        <div class="ins-review-icon"></div>
                        <span class="ins-review-rating">${ reviewRating }</span>
                        <span class="ins-review-count">(${ reviewCount })</span>
                    </div>`;
                    /* OPT-137319 START */
                } else {
                    reviewHtml =
                    '<div class="ins-review-container ins-constant-height"></div>';
                }
                /* OPT-137319 END */

                $rating.html(reviewHtml);
            
                const flagWrapper = '<div class="ins-flag-wrapper"></div>';
                
                const flagCount = 0;
                const flagHtml =
                `<div class="ins-flag-container">
                    ${ createFlagList(flagAttributes, productAttributes, flagCount) }
                </div>`;
            
                this.global.itemContainer.find('.ins-flag-wrapper').remove();
                $cart.append(flagWrapper);
                this.global.itemContainer.find('.ins-flag-wrapper').html(flagHtml);
            }
        }
    }
};

const createFlagList = (flagAttributes, productAttributes, flagCount) => {
    let flagList = '';
    const flagKeys = Object.keys(flagAttributes);
    
    flagCount = 0;
    for (let i = 0; i < flagKeys.length; i++) {
        if(flagCount < 2){
            flagList += productAttributes[flagKeys[i]] !== '' ?
                `<div class="ins-flag-${ i } ins-flag-content">${ flagAttributes[flagKeys[i]] }</div>` :
                '';
            flagCount++;
        }
    }

    return flagList;
};
/* OPT-133836 END */

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'single-product',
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
            productNameWrapper: mainWrapper + ' .ins-product-name-container',
        },
        settings: {
            betweenItemMargin: Number('#{{Card Spacing}}'),
            eachItemWidth: Number('#{{Card Width}}'),
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
            padding: Number('#{{Padding}}'),
            numberOfRows: '1',
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            widgetSize: '#{{Widget Size}}',
            productCardDimensions: '#{{Product Dimensions}}',
            imageAreaHeight: '200px',
            productNameWidth: '100%',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background',
            supportLayout: true,
            feedSize: Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
        },
    };
};

// Override slider module for this template
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width() -36; /* OPT-133836 */
        var customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding) /
                (settings.eachItemWidth + settings.betweenItemMargin));
        var itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        var eachItemWidth = settings.isResponsiveMode
            ? (recommenderWrapperWidth - (2 * settings.padding) - ((itemCount - 1) * settings.betweenItemMargin))
            / itemCount
            : settings.eachItemWidth;

        smartRecommenderSlider.setSetting('windowItemCount', itemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(templateConfig.selectors.productItem).width(eachItemWidth);

        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul)
            .width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount + 2 * settings.padding);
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

    /* OPT-133836 START */
    smartRecommenderSlider.slideTo = function () {
        Insider.dom(elements.ul).attr('data-current', 0);
        Insider.dom(elements.ul).css('transform', 'translateX(0px)');
    };
    /* OPT-133836 END */

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    /* OPT-133836 START */
    Insider.eventManager.once(`resize.ins:resize:${ camp.id }`, window, Insider.fns.debounce(() => {
        smartRecommenderSlider.construct();
    }, 200));
    /* OPT-133836 END */

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit: sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig: setSliderConfig,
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

Insider.dom(`.ins-preview-wrapper-${ camp.id } .ins-slider-arrow-element`).remove(); /* OPT-133836 */





















