/* OPT-122079 Start */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var language = Insider.systemRules.getLang();
    var builderIDs = {
        desktop: {
            en_US: 272,
            fr_FR: 273,
        },
        mobile: {
            en_US: 274,
            fr_FR: 275,
        }
    };
    var oldBuilderIDs = {
        desktop: {
            en_US: 155,
            fr_FR: 26,
        },
        mobile: {
            en_US: 156,
            fr_FR: 39,
        }
    };
    var builderId = isMobile ? builderIDs.mobile[language] : builderIDs.desktop[language];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var oldBuilderId = isMobile ? oldBuilderIDs.mobile[language] : oldBuilderIDs.desktop[language];
    var oldVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(oldBuilderId);
    var classes = {
        outerContainer: 'ins-custom-outer-container-' + variationId,
        backButton: 'ins-custom-back-button-' + variationId,
        innerContainer: 'ins-custom-inner-container-' + variationId,
        openingPage: 'ins-custom-opening-page-' + variationId,
        openingPageTitle: 'ins-custom-opening-question-' + variationId,
        openingPageNextButton: 'ins-custom-opening-next-button-' + variationId,
        questionPage: 'ins-custom-question-page-' + variationId,
        questionTitle: 'ins-custom-question-title-' + variationId,
        questionButton: 'ins-custom-question-button-' + variationId,
        questionSelectionContainer: 'ins-custom-question-page-selection-container-' + variationId,
        firstQuestionPage: 'ins-custom-first-question-page-' + variationId,
        firstQuestionPageTitle: 'ins-custom-first-question-page-title-' + variationId,
        firstQuestionPageMainContainer: 'ins-custom-first-question-page-main-container-' + variationId,
        firstQuestionPageSelectionContainer: 'ins-custom-first-question-page-selection-container-' + variationId,
        firstQuestionPageSelection: 'ins-custom-first-question-page-selection-' + variationId,
        secondQuestionPage: 'ins-custom-second-question-page-' + variationId,
        secondQuestionPageTitle: 'ins-custom-second-question-page-title-' + variationId,
        secondQuestionPageMainContainer: 'ins-custom-second-question-page-main-container-' + variationId,
        secondQuestionPageSelectionContainer: 'ins-custom-second-question-page-selection-container-' + variationId,
        secondQuestionPageSelection: 'ins-custom-second-question-page-selection-' + variationId,
        thirdQuestionPage: 'ins-custom-third-question-page-' + variationId,
        thirdQuestionPageTitle: 'ins-custom-third-question-page-title-' + variationId,
        thirdQuestionPageMainContainer: 'ins-custom-third-question-page-main-' + variationId,
        thirdQuestionPageSelectionContainer: 'ins-custom-third-question-page-selection-container' + variationId,
        thirdQuestionPageSelection: 'ins-custom-third-question-page-selection-' + variationId,
        fourthQuestionPage: 'ins-custom-fourth-question-page-' + variationId,
        fourthQuestionPageTitle: 'ins-custom-fourth-question-page-title-' + variationId,
        fourthQuestionPageMainContainer: 'ins-custom-fourth-question-page-main-container' + variationId,
        fourthQuestionPageSelectionContainer: 'ins-custom-fourth-question-page-selection-container-' + variationId,
        fourthQuestionPageSelection: 'ins-custom-fourth-question-page-selection-' + variationId,
        fifthQuestionPage: 'ins-custom-fifth-question-page-' + variationId,
        fifthQuestionPageTitle: 'ins-custom-fifth-question-page-title-' + variationId,
        fifthQuestionPageMainContainer: 'ins-custom-fifth-question-page-main-container-' + variationId,
        fifthQuestionPageSelectionContainer: 'ins-custom-fifth-question-page-selection-container-' + variationId,
        fifthQuestionPageSelection: 'ins-custom-fifth-question-page-selection-' + variationId,
        recommenderPage: 'ins-custom-recommender-page-' + variationId,
        recommenderProductWrapper: 'ins-custom-recommender-product-wrapper-' + variationId,
        recommenderProductImage: 'ins-custom-recommender-product-image-' + variationId,
        productWrapper: 'product-full__wrapper',
        productImageContainer: 'product-full__media-container',
        productCategorySatin: 'ins-custom-product-category-satin-' + variationId,
        productCategoryMatte: 'ins-custom-product-category-matte-' + variationId,
        productFullPrice: 'ins-custom-product-full-price-' + variationId,
        firstProductShadeSelection: 'ins-custom-product-shade-selection-1-' + variationId,
        secondProductShadeSelection: 'ins-custom-product-shade-selection-2-' + variationId,
        activeShadeColor: 'ins-custom-active-shade-color-' + variationId,
        productPriceContainer: 'ins-custom-product-price-container-' + variationId,
        productCategoryType: 'ins-custom-product-category-type-' + variationId,
        addToBagButtonCustom: 'ins-custom-add-to-bag-button-' + variationId,
        addToBagButtonCustomFirst: 'ins-custom-add-to-bag-button-first-' + variationId,
        addToBagButtonCustomSecond: 'ins-custom-add-to-bag-button-second-' + variationId,
        notifyMeButtonCustom: 'ins-custom-notify-me-button-' + variationId,
        activeFinish: 'ins-custom-active-finish-' + variationId,
        recommenderHeader: 'ins-custom-recommender-header-' + variationId,
        barAssistanceContainer: 'ins-custom-bar-assistance-container-' + variationId,
        barAssistanceHeader: 'ins-custom-bar-assistance-header-' + variationId,
        barAssistanceImageContainer: 'ins-custom-bar-assistance-image-container-' + variationId,
        barAssistanceFirstImageContainer: 'ins-custom-bar-assistance-first-image-container-' + variationId,
        barAssistanceSecondImageContainer: 'ins-custom-bar-assistance-second-image-container-' + variationId,
        barAssistanceFirstSelection: 'ins-custom-bar-assistance-first-selection-' + variationId,
        barAssistanceSecondSelection: 'ins-custom-bar-assistance-second-selection-' + variationId,
        popupContainer: 'ins-popup-container-' + variationId,
        popupCloseButton: 'ins-popup-close-button-' + variationId,
        popupInactive: 'ins-popup-inactive-' + variationId,
        popupTitle: 'ins-popup-title-' + variationId,
        popupText: 'ins-popup-text-' + variationId,
        popupInnerContainer: 'ins-popup-inner-container-' + variationId,
        popupInput: 'ins-popup-input-' + variationId,
        popupButton: 'ins-popup-button-' + variationId,
        productFullPricePartner: 'product-full__price',
        addToBagButton: 'js-add-to-cart',
        elementHide: 'ins-hide-' + variationId,
        joinGoal: 'sp-custom-' + variationId + '-1',
        style: 'ins-custom-style-' + variationId,
    };
    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        oldLipstickContainer: '.ins-lipstick-container-' + oldVariationId,
        appendElement: '.site-header',
        siteContent: '.site-content',
        breadcrumb: '.ins-custom-recommender-page-' + variationId + ' .product-full__breadcrumb',
        fullscreen: '.ins-custom-recommender-page-' + variationId + ' .product-full__utility-bar',
        productOffer: '.ins-custom-recommender-page-' + variationId + ' .product-full__offer',
        productAccordion: '.ins-custom-recommender-page-' + variationId + ' .product-full__accordion',
        productFullName: '.product-full__name',
        crossSellContainer: '.ins-custom-recommender-page-' + variationId + ' .spp-cross-sells',
        productImages: '.product-full__carousel__slide.js-spp-carousel__slide',
        stickyAddToBag: '.ins-custom-recommender-page-' + variationId +
            ' .sticky-add-to-bag-v1.sticky-add-to-bag.sticky.js-sticky-add-to-bag.js-product',
        reviewDisplay: '.ins-custom-recommender-page-' + variationId + ' #pr-reviewdisplay',
        productContainer: '.ins-custom-recommender-page-' + variationId + ' .js-product.js-product-full.product-full',
        imageThumbnail: '.ins-custom-recommender-page-' + variationId + ' .product-full__image-thumbnails',
        productMakeup: '.ins-custom-recommender-page-' + variationId + ' .product-makeup-vto',
        flagContainer: '.ins-custom-recommender-page-' + variationId + ' .product-flag__container',
        productMakeupButton: '.ins-custom-recommender-page-' + variationId + ' .product-makeup-vto__button-container',
        productFullContainerFirst: '.site-content:nth-child(1) .product-full__container',
        productFullContainerSecond: '.site-content:nth-child(2) .product-full__container',
        siteContentGeneral: '.ins-custom-recommender-page-' + variationId + ' .site-content',
        siteContentFirst: '.ins-custom-recommender-page-' + variationId + ' .site-content:nth-child(1)',
        siteContentSecond: '.ins-custom-recommender-page-' + variationId + ' .site-content:nth-child(2)',
        productFullDetail: '.ins-custom-recommender-page-' + variationId + ' .product-full__detail',
        productFullDescription: '.ins-custom-recommender-page-' + variationId + ' .product-full__short-desc',
        productShadePickerLabel: '.product-shade-picker__label',
        shadePickerImage: '.ins-custom-recommender-page-' + variationId +
            ' .product-shade-picker__smoosh.js-product-smoosh',
        productDropdown: '.ins-custom-recommender-page-' + variationId + ' .product-full__dropdown-wrapper',
        productShortDescription: '.product-full__short-desc',
        productCategoryPicker: '.ins-custom-recommender-page-' + variationId +
            ' .product-full__category-picker.js-product-full__category-picker',
        productShadeDescription: '.product-full__shade-description.js-product-full__shade-description',
        productFullImage: '.product-full__image',
        productFullPriceFirst: '.site-content:nth-child(1) .product-sku-price__value.js-sku-price',
        productFullPriceSecond: '.site-content:nth-child(2) .product-sku-price__value.js-sku-price',
        productShadeSelection: '.product-shade-picker__shade.js-product-shade',
        productActiveShade: '.product-shade-picker__shade.active',
        productSkuPrice: '.product-sku-price',
        buttonContainer: '.product-full__buttons.js-product-full__buttons',
        productStatusList: '.product__inventory-status.js-inv-status-list',
        productHeader: '.ins-custom-recommender-page-' + variationId + ' .product-full__header'
    });
    var htmlConfig = {
        skinToneImages: {
            liquid: {
                fair: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/liquid1-1684427270.jpeg',
                medium: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/liquid2-1684427352.jpeg',
                dark: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/liquid3-1684427420.jpeg',
            },
            scented: {
                fair: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/scentedSatin1-1684427550.jpeg',
                medium: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/scentedSatin2-1684427562.jpeg',
                dark: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/scentedSatin3-1684427514.jpeg',
            },
        },
        desktop: {
            images: {
                openingPage: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_LDBS%2050ML_LOVE%20HAIR%20MIST%2050ML_LIQUID%20SATIN%20CRAZY%20ROSE_LRP%20NUDE%20FOR%20LOVE%20MATTE_2400x1200-1685606694.jpeg',
                firstQuestionPage: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/newnew%20%281%29-1684253434.jpeg',
                secondQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_LDBS%2050ML_WHITE%20CLUTCH_LIQUID%20SATIN%20TEMPTING%20ROSE_360x643-1683830016.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_SIR%20JOHN%20ANNOUNCEMENT_DIGITAL%20CONTENT_1_360x643-1683830023.jpeg',
                    thirdSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_LDBS%2050ML_LOVE%20HAIR%20MIST%2050ML_LIQUID%20SATIN%20CRAZY%20ROSE_LRP%20NUDE%20FOR%20LOVE%20MATTE_ME%20VERSION_360x643-1683830000.jpeg',
                },
                thirdQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/LRP_RAL_BEAUTY%20SWATCH_ROSE%20CRUELLE_S162_FULL_BLACK_600x750-1683830048.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/LRP_RAL_BEAUTY%20SWATCH_ROSE%20CRUELLE_M262_FULL_BLACK_600x750-1683830043.jpeg',
                },
                fourthQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_TEMPTINGROSE_SATIN_3000x3000_RVB_600x650-1685606819.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_NUDEINBED_SATIN_3000x3000_RVB_600x650-1685606861.jpeg',
                    thirdSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_INTOXICATINGROUGE_SATIN_3000x3000_RVB_600x650-1685606893.jpeg',
                    fourthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_ROUGENUIT_SATIN_3000x3000_RVB_600x650-1685606844.jpeg',
                },
                fifthQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_CAN_T%20STOP%20LOVING%20YOU_DIGITAL%20CONTENT_ALT%20IMAGES_CSLY%2050ML_5_200x200-1683830088.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LOVE%20REPROMOTE_INSTITUTIONAL%20VISUAL_200x200-1683830104.jpeg',
                    thirdSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LIQUID_ULTRA_MATTE_MEI_INTOXICATING_ROUGE_RVB_200x200-1683830083.jpeg',
                    fourthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LOVE%20REPROMOTE%20HAIR%20MIST_DIGITAL%20CONTENT_LOVE%20HAIR%20MIST%2050ML_LIQUID%20SATIN%20HEAVEN%20ROUGE_200x200-1683830099.jpeg',
                    fifthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_SACRED%20WOOD%20_%20ROSE%20OUD%20CAMPAIGN_DIGITAL%20CONTENT_ROSE%20OUD%2050ML_3_200x200-1683830109.jpeg',
                    sixthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_CAN_T%20STOP%20LOVING%20YOU_DIGITAL%20CONTENT_ALT%20IMAGES_CSLY%2050ML_8_200x200-1683830094.jpeg',
                    seventhSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LIQUID_ULTRA_MATTE_ELHANA_ROSE_CRUELLE_RVB_200x200-1683830079.jpeg',
                    eighthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LIQUID_ULTRA_MATTE_ALICE_ROUGE_IMMORTEL_RVB_200x200-1683830075.jpeg',
                },
                recommenderPage: {
                    barAssistanceFirst: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_CNY_DIGITAL%20CONTENT_SACRED%20WOOD%2050ML_LRP%20NUDE%20FOR%20LOVE%20MATTE_1200x1388%20%281%29-1684449768.jpeg',
                    barAssistanceSecond: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_HOLIDAY%20SEASON_DIGITAL%20CONTENT_RIL%2050ML_RIL%2010ML_1200x1388-1684449758.jpeg'
                }
            },
        },
        mobile: {
            images: {
                openingPage: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_LDBS%2050ML_LOVE%20HAIR%20MIST%2050ML_LIQUID%20SATIN%20CRAZY%20ROSE_LRP%20NUDE%20FOR%20LOVE%20MATTE_640x1137-1684492204.jpeg',
                firstQuestionPage: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_WHITE%20CLUTCH_LIQUID%20SATIN%20HEAVEN%20ROUGE_640x1137-1684492253.jpeg',
                secondQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_LDBS%2050ML_WHITE%20CLUTCH_LIQUID%20SATIN%20TEMPTING%20ROSE_640x330-1684492327.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_SIR%20JOHN%20ANNOUNCEMENT_DIGITAL%20CONTENT_1_640x330-1684492280.jpeg',
                    thirdSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LIQUID%20SATIN_DIGITAL%20CONTENT_LDBS%2050ML_LOVE%20HAIR%20MIST%2050ML_LIQUID%20SATIN%20CRAZY%20ROSE_LRP%20NUDE%20FOR%20LOVE%20MATTE_ME%20VERSION_640x330-1684492350.jpeg',
                },
                thirdQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/LRP_RAL_BEAUTY%20SWATCH_ROSE%20CRUELLE_S162_FULL_BLACK_640x330-1684492403.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/LRP_RAL_BEAUTY%20SWATCH_ROSE%20CRUELLE_M262_FULL_BLACK_640x330-1684492434.jpeg',
                },
                fourthQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_TEMPTINGROSE_SATIN_3000x3000_RVB_200x250-1683830068.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_NUDEINBED_SATIN_3000x3000_RVB_200x250-1683830060.jpeg',
                    thirdSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_INTOXICATINGROUGE_SATIN_3000x3000_RVB_200x250-1683830056.jpeg',
                    fourthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LRP_SHADES_ROUGENUIT_SATIN_3000x3000_RVB_200x250-1683830063.jpeg',
                },
                fifthQuestionPage: {
                    firstSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_CAN_T%20STOP%20LOVING%20YOU_DIGITAL%20CONTENT_ALT%20IMAGES_CSLY%2050ML_5_200x200-1683830088.jpeg',
                    secondSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LOVE%20REPROMOTE_INSTITUTIONAL%20VISUAL_200x200-1683830104.jpeg',
                    thirdSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LIQUID_ULTRA_MATTE_MEI_INTOXICATING_ROUGE_RVB_200x200-1683830083.jpeg',
                    fourthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_LOVE%20REPROMOTE%20HAIR%20MIST_DIGITAL%20CONTENT_LOVE%20HAIR%20MIST%2050ML_LIQUID%20SATIN%20HEAVEN%20ROUGE_200x200-1683830099.jpeg',
                    fifthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_SACRED%20WOOD%20_%20ROSE%20OUD%20CAMPAIGN_DIGITAL%20CONTENT_ROSE%20OUD%2050ML_3_200x200-1683830109.jpeg',
                    sixthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_CAN_T%20STOP%20LOVING%20YOU_DIGITAL%20CONTENT_ALT%20IMAGES_CSLY%2050ML_8_200x200-1683830094.jpeg',
                    seventhSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LIQUID_ULTRA_MATTE_ELHANA_ROSE_CRUELLE_RVB_200x200-1683830079.jpeg',
                    eighthSelection: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY21_LIQUID_ULTRA_MATTE_ALICE_ROUGE_IMMORTEL_RVB_200x200-1683830075.jpeg',
                },
                recommenderPage: {
                    barAssistanceFirst: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_CNY_DIGITAL%20CONTENT_SACRED%20WOOD%2050ML_LRP%20NUDE%20FOR%20LOVE%20MATTE_1200x1388%20%281%29-1684449768.jpeg',
                    barAssistanceSecond: 'https://image.useinsider.com/bykilianfr/defaultImageLibrary/FY23_HOLIDAY%20SEASON_DIGITAL%20CONTENT_RIL%2050ML_RIL%2010ML_1200x1388-1684449758.jpeg'
                }
            },
        },
    };

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId) && variationId) {
            self.reset();
            self.buildCSS();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style).remove();
    };

    self.buildCSS = function () {
        var images = isMobile ? htmlConfig.mobile.images : htmlConfig.desktop.images;
        var secondQuestionPageImages = images.secondQuestionPage;
        var thirdQuestionPageImages = images.thirdQuestionPage;
        var fourthQuestionPageImages = images.fourthQuestionPage;
        var fifthQuestionPageImages = images.fifthQuestionPage;
        var recommenderImages = images.recommenderPage;
        var style =
        selectors.outerContainer + ' {' +
            'background-color: #000;' +
            'height: 66vw;' +
        '}' +
        selectors.backButton + ' {' +
            'color: rgb(153, 153, 153);' +
            'font-size: 13px;' +
            'font-weight: 400;' +
            'height: 30px;' +
            'padding: 0;' +
            'margin: 0;' +
            'position: absolute;' +
            'left: 5%;' +
            'padding: 5px;' +
            'background-color: transparent;' +
            'border: none;' +
        '}' +
        selectors.openingPage + ' {' +
            'width: 100%;' +
            'height: 100%;' +
            'background: url(' + images.openingPage + ');' +
            'background-size: contain;' +
            'background-repeat: no-repeat;' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'justify-content: space-between;' +
            'margin: 0 auto;' +
        '}' +
        selectors.openingPageTitle + ' {' +
            'font-family: "Edwardian Script ITC", serif;' +
            'font-size: 52px;' +
            'display: flex;' +
            'color: #fff;' +
            'justify-content: center;' +
            'align-items: center;' +
        '}' +
        selectors.openingPageNextButton + ' {' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'line-height: 40px;' +
            'height: 50px;' +
            'background: #000;' +
            'border: 1px solid #fff;' +
            'cursor: pointer;' +
            'padding-top: 12px;' +
            'position: absolute;' +
            'top: calc(70px + 40vw);' +
        '}' +
        selectors.openingPageNextButton + ':hover {' +
            'background-color: #111 !important;' +
        '}' +
        selectors.questionPage + ' {' +
            'width: 100%;' +
            'height: 100%;' +
            'display: flex;' +
            'justify-content: space-between;' +
            'align-items: center;' +
            'flex-direction: column;' +
            'padding: 20px;' +
        '}' +
        selectors.questionTitle + ' {' +
            'font-family: "Edwardian Script ITC", serif;' +
            'font-size: 52px;' +
            'display: flex;' +
            'color: #fff;' +
            'justify-content: center;' +
            'align-items: center;' +
            'line-height: 50px;' +
        '}' +
        selectors.firstQuestionPageMainContainer + ' {' +
            'flex: 1;' +
            'width: 100%;' +
            'background: url(' + images.firstQuestionPage + ');' +
            'background-size: contain;' +
            'background-repeat: no-repeat;' +
            'background-position: top;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'max-width: 1700px;' +
        '}' +
        selectors.firstQuestionPageSelectionContainer + ' {' +
            'display: flex;' +
            'gap: 90px;' +
        '}' +
        selectors.questionButton + ' {' +
            'padding: 0;' +
            'margin: 0;' +
            'width: 300px;' +
            'height: 45px;' +
            'padding-top: 5px !important;' +
            'background-color: #000;' +
            'border: 1px solid #fff;' +
            'font-weight: 400;' +
            'font-size: 13px;' +
        '}' +
        selectors.firstQuestionPageSelection + ' {' +
            'font-size: 13px;' +
            'height: 45px;' +
        '}' +
        selectors.questionButton + ':hover {' +
            'background-color: #111 !important;' +
        '}' +
        selectors.secondQuestionPage + ' {' +
            'height: 800px;' +
        '}' +
        selectors.secondQuestionPageButton + ' {' +
            'filter: brightness(1.5);' +
        '}' +
        selectors.secondQuestionPageMainContainer + ' {' +
            'flex: 1;' +
            'width: 100%;' +
            'display: flex;' +
            'max-width: 1200px;' +
            'gap: 30px;' +
            'filter: brightness(1.5);' +
        '}' +
        selectors.questionSelectionContainer + ' {' +
            'flex: 1;' +
            'background-size: cover !important;' +
            'background-repeat: no-repeat !important;' +
            'background-position: center center !important;' +
            'width: 360px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
        '}' +
        selectors.secondQuestionPageSelectionContainer + ':nth-child(1) {' +
            'background: no-repeat url(' + secondQuestionPageImages.firstSelection + ');' +
        '}' +
        selectors.secondQuestionPageSelectionContainer + ':nth-child(2) {' +
            'background: no-repeat url(' + secondQuestionPageImages.secondSelection + ');' +
        '}' +
        selectors.secondQuestionPageSelectionContainer + ':nth-child(3) {' +
            'background: no-repeat url(' + secondQuestionPageImages.thirdSelection + ');' +
        '}' +
        selectors.thirdQuestionPage + ' {' +
            'height: 700px;' +
        '}' +
        selectors.thirdQuestionPageMainContainer + ' {' +
            'flex: 1;' +
            'width: 100%;' +
            'display: flex;' +
            'max-width: 1200px;' +
            'gap: 60px;' +
        '}' +
        selectors.thirdQuestionPageSelectionContainer + ':nth-child(1) {' +
            'background: no-repeat url(' + thirdQuestionPageImages.firstSelection + ');' +
        '}' +
        selectors.thirdQuestionPageSelectionContainer + ':nth-child(2) {' +
            'background: no-repeat url(' + thirdQuestionPageImages.secondSelection + ');' +
        '}' +
        selectors.fourthQuestionPageMainContainer + ' {' +
            'flex: 1;' +
            'width: 100%;' +
            'display: flex;' +
            'width: 80%;' +
            'gap: 30px;' +
            'filter: brightness(1.5);' +
            'justify-content: center;' +
        '}' +
        selectors.fourthQuestionPageSelectionContainer + ' {' +
            'height: 400px;' +
            'background-size: contain !important;' +
            'max-width: 220px;' +
            'border: 1px solid #292929;' +
        '}' +
        selectors.fourthQuestionPageTitle + ' {' +
            'margin-bottom: 50px !important;' +
        '}' +
        selectors.fourthQuestionPageSelectionContainer + ':nth-child(1) {' +
            'background: no-repeat url(' + fourthQuestionPageImages.firstSelection + ');' +
        '}' +
        selectors.fourthQuestionPageSelectionContainer + ':nth-child(2) {' +
            'background: no-repeat url(' + fourthQuestionPageImages.secondSelection + ');' +
        '}' +
        selectors.fourthQuestionPageSelectionContainer + ':nth-child(3) {' +
            'background: no-repeat url(' + fourthQuestionPageImages.thirdSelection + ');' +
        '}' +
        selectors.fourthQuestionPageSelectionContainer + ':nth-child(4) {' +
            'background: no-repeat url(' + fourthQuestionPageImages.fourthSelection + ');' +
        '}' +
        selectors.fourthQuestionPageSelection + ' {' +
            'width: 80%;' +
            'margin-top: 300px;' +
            'height: 40px;' +
        '}' +
        selectors.fifthQuestionPage + ' {' +
            'justify-content: flex-start;' +
        '}' +
        selectors.fifthQuestionPageMainContainer + ' {' +
            'display: grid;' +
            'grid-template-columns: repeat(4, 1fr);' +
            'gap: 30px;' +
            'max-width: 1200px;' +
            'height: 500px;' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ' {' +
            'width: 215px;' +
            'height: 215px;' +
            'filter: brightness(1.5);' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(1) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.firstSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(2) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.secondSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(3) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.thirdSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(4) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.fourthSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(5) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.fifthSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(6) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.sixthSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(7) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.seventhSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelectionContainer + ':nth-child(8) {' +
            'background: no-repeat url(' + fifthQuestionPageImages.eighthSelection + ');' +
        '}' +
        selectors.fifthQuestionPageSelection + ' {' +
            'width: 80%;' +
            'height: 50px;' +
            'margin-top: 140px;' +
            'letter-spacing: 0;' +
        '}' +
        selectors.recommenderProductWrapper + ' {' +
            'display: flex;' +
            'max-width: 1400px;' +
            'margin: 0 auto;' +
        '}' +
        selectors.recommenderProductImage + ' {' +
            'flex: 1;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'gap: 15px;' +
            'padding: 20px;' +
        '}' +
        selectors.productFullDetail + ' {' +
            'width: 40%;' +
            'padding: 20px 50px;' +
        '}' +
        selectors.siteContentFirst + ' ' + selectors.productFullDescription + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productFullName + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productShadePickerLabel + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productCategoryMatte + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productCategorySatin + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productCategoryPicker + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productShortDescription + ', ' +
        selectors.siteContentFirst + ' ' + selectors.productShadeDescription + ' {' +
            'color: #000;' +
        '}' +
        selectors.siteContentSecond + ' ' + selectors.productFullDescription + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productFullName + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productShadePickerLabel + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productCategoryMatte + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productCategorySatin + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productCategoryPicker + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productShortDescription + ', ' +
        selectors.siteContentSecond + ' ' + selectors.productShadeDescription + ' {' +
            'color: #fff;' +
        '}' +
        selectors.productFullName + ' {' +
            'font-size: 55px;' +
        '}' +
        selectors.siteContent + ' {' +
            'border-bottom: 1px solid #fff;' +
            'padding: 0 20px;' +
        '}' +
        selectors.siteContent + ':nth-child(1) {' +
            'background-color: #fff;' +
        '}' +
        selectors.productShortDescription + ' {' +
            'margin-bottom: 5px;' +
        '}' +
        selectors.productFullImage + ' {' +
            'margin: 0;' +
        '}' +
        selectors.productFullPrice + ' {' +
            'font-size: 12px;' +
            'margin-left: 5px;' +
            'font-weight: normal;' +
        '}' +
        selectors.productFullPriceFirst + ' {' +
            'color: #000;' +
        '}' +
        selectors.productFullPriceSecond + ' {' +
            'color: #fff;' +
        '}' +
        selectors.productSkuPrice + ' {' +
            'font-weight: 600;' +
        '}' +
        selectors.siteContentFirst + ' ' + selectors.activeShadeColor + ' {' +
            'border: 1px solid #000;' +
            'outline: none;' +
        '}' +
        selectors.siteContentSecond + ' ' + selectors.activeShadeColor + ' {' +
            'border: 1px solid #fff;' +
            'outline: none;' +
        '}' +
        selectors.siteContentFirst + ' ' + selectors.productCategoryType + ' {' +
            'color: #000;' +
        '}' +
        selectors.siteContentSecond + ' ' + selectors.productCategoryType + ' {' +
            'color: #fff;' +
        '}' +
        selectors.addToBagButtonCustom + ', ' +
        selectors.notifyMeButtonCustom + ' {' +
            'background: #000;' +
            'color: #fff;' +
            'border: 1px solid #bdbdbd;' +
            '-webkit-font-smoothing: antialiased;' +
            '-moz-osx-font-smoothing: grayscale;' +
            'letter-spacing: .16em;' +
            'padding: 12px 35px 11px 35px;' +
            'background: #111111;' +
            'color: #ffffff;' +
            'border: 1px solid #111111;' +
            'font-weight: 500;' +
            'font-size: 12px;' +
            'text-transform: uppercase;' +
            'display: inline-block;' +
            'text-decoration: none;' +
            'text-align: center;' +
            'cursor: pointer;' +
            'transition: background .3s ease-in-out,color .3s ease-in-out,border-color .3s ease-in-out;' +
            'width: 100%;' +
            'border: 1px solid #fff;' +
        '}' +
        selectors.siteContentFirst + ' ' + selectors.notifyMeButtonCustom + ':hover, ' +
        selectors.siteContentFirst + ' ' + selectors.addToBagButtonCustom + ':hover {' +
            'background: #222;' +
            'color: #fff;' +
        '}' +
        selectors.siteContentSecond + ' ' + selectors.notifyMeButtonCustom + ', ' +
        selectors.siteContentSecond + ' ' + selectors.addToBagButtonCustom + ' {' +
            'background: #fff;' +
            'color: #000;' +
            'border: 1px solid #000;' +
        '}' +
        selectors.siteContentSecond + ' ' + selectors.notifyMeButtonCustom + ':hover, ' +
        selectors.siteContentSecond + ' ' + selectors.addToBagButtonCustom + ':hover {' +
            'background: #cfcfcf;' +
        '}' +
        selectors.siteContentFirst + ' ' + selectors.activeFinish + ' {' +
            'background: #000;' +
            'color: #fff;' +
        '}' +
        selectors.siteContentSecond + ' ' + selectors.activeFinish + ' {' +
            'background: #fff;' +
            'color: #000;' +
        '}' +
        selectors.recommenderHeader + ' {' +
            'color: #fff;' +
            'padding: 0px;' +
            'font-size: 55px;' +
            'font-family: "Edwardian Script ITC",serif;' +
            'text-align: center;' +
        '}' +
        selectors.barAssistanceContainer + ' {' +
            'background-color: #fff;' +
        '}' +
        selectors.barAssistanceHeader + ' {' +
            'position: relative;' +
            'padding: 10px;' +
            'background: #f3f5f6;' +
            'display: inline-block;' +
            'z-index: 1;' +
            'width: 100%;' +
            'text-align: center;' +
            'background: transparent;' +
            'font-weight: 500;' +
            'font-size: 16px;' +
        '}' +
        selectors.barAssistanceHeader + '::after {' +
            'content: "";' +
            'position: absolute;' +
            'left: 2%;' +
            'top: 50%;' +
            'height: 1px;' +
            'background: gray;' +
            'z-index: 0;' +
            'width: 35%;' +
        '}' +
        selectors.barAssistanceHeader + '::before {' +
            'content: "";' +
            'position: absolute;' +
            'right: 2%;' +
            'top: 50%;' +
            'height: 1px;' +
            'background: gray;' +
            'z-index: 0;' +
            'width: 35%;' +
        '}' +
        selectors.barAssistanceImageContainer + ' {' +
            'display: flex;' +
            'width: 60%;' +
            'padding: 20px;' +
            'height: 500px;' +
            'gap: 30px;' +
            'margin: 0 auto;' +
            'min-width: 800px;' +
        '}' +
        selectors.barAssistanceFirstImageContainer + ', ' +
        selectors.barAssistanceSecondImageContainer + ' {' +
            'flex: 1;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'width: 100%;' +
            'background-size: contain;' +
            'background-repeat: no-repeat;' +
            'background-position: center center;' +
        '}' +
        selectors.barAssistanceFirstImageContainer + ' {' +
            'background-image: url(' + recommenderImages.barAssistanceFirst + ');' +
        '}' +
        selectors.barAssistanceSecondImageContainer + ' {' +
            'background-image: url(' + recommenderImages.barAssistanceSecond + ');' +
        '}' +
        selectors.barAssistanceFirstSelection + ', ' +
        selectors.barAssistanceSecondSelection + ' {' +
            'width: 70%;' +
            'margin-top: 320px;' +
            'border: 2px solid #ffff;' +
            'background-color: #000;' +
            'height: 50px;' +
            'color: #fff;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'font-family: "Helvetica Neue LT Pro",sans-serif;' +
            'letter-spacing: 1px;' +
            'font-size: 13px;' +
        '}' +
        selectors.barAssistanceFirstSelection + ':hover, ' +
        selectors.barAssistanceSecondSelection + ':hover {' +
            'background-color: #111;' +
            'border: 2px solid #ffff;' +
            'color: #fff;' +
        '}' +
        selectors.popupContainer + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            'background: #fff;' +
            'z-index: 9999;' +
            'padding: 20px;' +
            'max-width: 600px;' +
            'display: none;' +
        '}' +
        selectors.popupCloseButton + ' {' +
            'position: absolute;' +
            'right: 10px;' +
            'background: transparent;' +
            'color: #000;' +
            'border: none;' +
            'font-size: 15px;' +
            'top: 10px;' +
            'padding: 0;' +
        '}' +
        selectors.popupCloseButton + ':hover {' +
            'background: transparent;' +
            'color: #000;' +
            'border: none;' +
        '}' +
        selectors.popupTitle + ' {' +
            'width: 100%;' +
            'display: block;' +
            'text-align: center;' +
            'padding-bottom: 10px;' +
            'font-weight: 500;' +
        '}' +
        selectors.popupInnerContainer + ' {' +
            'display: flex;' +
            'gap: 20px;' +
            'width: 100%;' +
        '}' +
        selectors.popupInput + ' {' +
            'flex: 2;' +
        '}' +
        selectors.popupButton + ' {' +
            'flex: 1;' +
        '}' +
        selectors.productImages + ' {' +
            'display: none;' +
        '}' +
        selectors.productImages + ':nth-child(1) {' +
            'display: block;' +
        '}' +
        selectors.elementHide + ' {' +
            'display: none;' +
        '}' +
        'hr { ' +
            'margin: 0;' +
        '}' +
        '@media (max-width: 900px) {' +
            selectors.outerContainer + ' {' +
                'height: auto;' +
                'min-height: 100vh;' +
            '}' +
            selectors.openingPage + ' {' +
                'background-size: cover;' +
                'min-height: 100vh;' +
            '}' +
            selectors.openingPageTitle + ' {' +
                'font-size: 38px;' +
                'line-height: 45px;' +
                'padding: 15px 10px;' +
                'text-align: center;' +
            '}' +
            selectors.openingPageNextButton + ' {' +
                'position: absolute;' +
                'top: 85%;' +
                'width: 85%;' +
                'line-height: unset;' +
                'letter-spacing: 0.3px;' +
                'font-size: 12px;' +
                'font-weight: normal;' +
            '}' +
            selectors.firstQuestionPage + ' {' +
                'padding: 0;' +
                'min-height: 100vh;' +
            '}' +
            selectors.firstQuestionPageMainContainer + ' {' +
                'background-size: cover;' +
            '}' +
            selectors.firstQuestionPageSelectionContainer + ' {' +
                'flex-direction: column;' +
                'justify-content: space-around;' +
                'height: 70%;' +
            '}' +
            selectors.firstQuestionPageTitle + ' {' +
                'line-height: 40px;' +
                'text-align: center;' +
                'padding-top: 30px;' +
                'font-size: 40px;' +
            '}' +
            selectors.firstQuestionPageSelection + ' {' +
                'width: 200px;' +
                'height: 35px;' +
            '}' +
            selectors.secondQuestionPage + ' {' +
                'padding: 0;' +
                'min-height: 100vh;' +
            '}' +
            selectors.secondQuestionPageMainContainer + ' {' +
                'flex-direction: column;' +
                'align-items: center;' +
                'gap: 10px;' +
                'padding: 10px;' +
            '}' +
            selectors.secondQuestionPageTitle +  ' {' +
                'line-height: 40px;' +
                'text-align: center;' +
                'padding-top: 25px;' +
                'font-size: 40px;' +
            '}' +
            selectors.secondQuestionPageSelection + ' {' +
                'width: 200px;' +
                'height: 35px;' +
                'margin-top: 80px;' +
            '}' +
            selectors.secondQuestionPageSelectionContainer + ' {' +
                'width: 100%;' +
            '}' +
            selectors.thirdQuestionPage + ' {' +
                'padding: 0;' +
                'min-height: 100vh;' +
            '}' +
            selectors.thirdQuestionPageTitle + ' {' +
                'font-size: 40px;' +
                'padding-top: 25px;' +
                'text-align: center;' +
            '}' +
            selectors.thirdQuestionPageMainContainer + ' {' +
                'flex-direction: column;' +
                'align-items: center;' +
                'gap: 10px;' +
            '}' +
            selectors.thirdQuestionPageSelection +  ' {' +
                'width: 200px;' +
                'height: 35px;' +
                'margin-top: 170px;' +
            '}' +
            selectors.fourthQuestionPage + ' {' +
                'padding: 15px;' +
                'min-height: 100vh;' +
            '}' +
            selectors.fourthQuestionPageMainContainer + ' {' +
                'display: grid;' +
                'grid-template-columns: repeat(2, 1fr);' +
                'gap: 10px;' +
                'width: 90%;' +
                'height: 600px;' +
            '}' +
            selectors.fourthQuestionPageSelectionContainer + ' {' +
                'background-size: cover !important;' +
                'width: unset;' +
                'height: 100%;   ' +
            '}' +
            selectors.fourthQuestionPageSelection + ' {' +
                'width: 80%;' +
                'margin-top: 175px;' +
                'font-size: 12px;' +
                'height: 50px;' +
            '}' +
            selectors.fourthQuestionPageTitle + ' {' +
                'text-align: center;' +
                'font-size: 40px;' +
                'padding-top: 25px;' +
                'margin-bottom: 20px !important;' +
            '}' +
            selectors.fifthQuestionPage + ' {' +
                'padding: 10px;' +
                'min-height: 100vh;' +
            '}' +
            selectors.fifthQuestionPageMainContainer + ' {' +
                'grid-template-columns: repeat(2, 1fr);' +
                'height: unset;' +
                'gap: 10px;' +
                'width: 100%;' +
            '}' +
            selectors.fifthQuestionPageSelectionContainer + ' {' +
                'width: unset;' +
                'background-size: unset;' +
            '}' +
            selectors.fifthQuestionPageSelection + ' {' +
                'width: 90%;' +
                'height: 45px;' +
                'font-size: 12px;' +
            '}' +
            selectors.fifthQuestionPageTitle + ' {' +
                'font-size: 40px;' +
                'padding-top: 25px;' +
                'text-align: center;' +
                'line-height: 35px;' +
            '}' +
            selectors.recommenderHeader + ' {' +
                'font-size: 40px;' +
                'line-height: 45px;' +
                'text-align: center;' +
            '}' +
            selectors.productFullDetail + ' {' +
                'width: 100%;' +
                'padding: 0 20px 20px;' +
            '}' +
            selectors.recommenderProductWrapper + ' {' +
                'flex-direction: column;' +
            '}' +
            selectors.siteContent + ' {' +
                'padding: 0;' +
            '}' +
            selectors.productHeader + ' {' +
                'text-align: center;' +
                'padding-top: 25px;' +
            '}' +
            selectors.recommenderProductImage + ' {' +
                'padding-top: 0;' +
            '}' +
            selectors.barAssistanceImageContainer + ' {' +
                'min-width: unset;' +
                'flex-direction: column;' +
                'width: 100%;' +
                'height: unset;' +
            '}' +
            selectors.barAssistanceHeader + '::before {' +
                'width: 15%;' +
            '}' +
            selectors.barAssistanceHeader + '::after {' +
                'width: 15%;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.init();
})({});

true;
/* OPT-122079 End */