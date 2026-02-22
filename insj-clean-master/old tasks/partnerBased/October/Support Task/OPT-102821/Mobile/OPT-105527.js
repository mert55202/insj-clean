/* OPT-102821 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 156 : 155; /* OPT-105527 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var siteLanguage = Insider.systemRules.call('getLang');
    var isSecondVariation = variationId === (isMobile ? 'c112' : 'c109'); /* OPT-105527 */
    var mainURL = 'https://www.laprairie.com/' + siteLanguage.toLowerCase().replace('_', '-');

    var classes = {
        categoryNavigation: 'ins-category-navigation-' + variationId,
        slickTrack: 'ins-slick-track-' + variationId,
        categoryTabContainer: 'ins-category-tab-container-' + variationId,
        categoryTitle: 'ins-category-title-' + variationId,
        topCategoriesTitle: 'ins-top-categories-title-' + variationId,
        hide: 'ins-hide-' + variationId,
        changeTitleColor: 'ins-title-color-' + variationId, /* OPT-104251 */
        /* OPT-105527 START */
        changeMarginTop: 'ins-margin-top-' + variationId,
        changeBlurHeight: 'ins-blur-height-' + variationId,
        /* OPT-105527 END */
        join: 'sp-custom-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    /* OPT-104251 START */
    var htmlMaterials = {
        en_GB: {
            topCategoriesText: 'TOP CATEGORIES',
            categoryNamesAndParameters: {
                'SKINCARE GIFTS': '/gift-guide',
                'COLLECTIONS': '/collections-overview',
                'EYE CARE': '/eye',
                'SERUMS': '/serums-essences',
                'MOISTURISERS': '/moisturizers',
                'CLEANSERS': '/cleansers-toners',
                'MAKE-UP': '/all-complexion'
            }
        },
        de_DE: {
            topCategoriesText: 'TOP-KATEGORIEN',
            categoryNamesAndParameters: {
                'GESCHENKE FÜR DIE HAUTPFLEGE': '/gift-guide',
                'KOLLEKTIONEN': '/collections-overview',
                'AUGENPFLEGE': '/eye',
                'SEREN': '/serums-essences',
                'FEUCHTIGKEITSPFLEGE': '/moisturizers',
                'REINIGUNG': '/cleansers-toners',
                'MAKE-UP': '/all-complexion'
            }
        },
        fr_FR: {
            topCategoriesText: 'LES PLUS VUES',
            categoryNamesAndParameters: {
                'CADEAUX DE SOIN': '/gift-guide',
                'COLLECTIONS': '/collections-overview',
                'SOINS YEUX': '/eye',
                'SÉRUMS': '/serums-essences',
                'SOINS HYDRATANTS': '/moisturizers',
                'SOINS NETTOYANTS': '/cleansers-toners',
                'MAQUILLAGE': '/all-complexion'
            }
        }
    }[siteLanguage];
    /* OPT-104251 END */

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.manipulateElement();
            self.setCSS();
            self.buildHTML();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.categoryNavigation + ', ' + selectors.style).remove();
    };

    self.manipulateElement = function () {
        Insider.dom(isMobile ? '.tiles-nav.tab-navigation:first' : '.discover-tile__title').addClass(classes.hide);
        Insider.dom('.tab-navigation__title').addClass(classes.changeTitleColor); /* OPT-104251 */
        /* OPT-105527 START */
        Insider.dom('.top-blur-bg').addClass(classes.changeBlurHeight);
        !isSecondVariation && Insider.dom('.discover-tiles').addClass(classes.changeMarginTop);
        /* OPT-105527 END */
    };

    self.setCSS = function () {
        /* OPT-105527 START */
        var desktopNavigationMarginTop = 'margin-top: ' + (isSecondVariation ? '30px;' : '5px;');
        var mobileNavigationMarginTop = isSecondVariation ? 'margin-top: 80px;' : '';
        /* OPT-105527 END */
        var styleText =
        selectors.categoryNavigation + ' {' +
            'display: flex;' +
            'overflow: scroll;' +
            '-ms-overflow-style: none;' +
            'scrollbar-width: none;' +
            'align-items: center;' +
            'height: 60px;' +
            (isMobile ? mobileNavigationMarginTop : desktopNavigationMarginTop) + /* OPT-105527 */
            'padding: 0 1.25rem;' +
            (!isMobile &&
                'position: relative;' +
                'margin-bottom: 35px;' +
                'justify-content: center;') +
        '}' +
        selectors.categoryNavigation + '::-webkit-scrollbar {' +
            'display: none;' +
        '}' +
        selectors.slickTrack + ' {' +
            'display: flex;' +
            'gap: ' + (isSecondVariation ? '.5rem;' : '2rem;') +
        '}' +
        selectors.topCategoriesTitle + ' {' +
            'padding-top: ' + (isSecondVariation ? '8px;' : '6px;') +
            'margin-right: .75rem;' +
            'font-family: LaPrairie, sans-serif;' +
            'font-size: 1rem;' +
            'color: #4b4b4b;' +
            'white-space: nowrap;' +
        '}' +
        selectors.categoryTabContainer + ' {' +
            'white-space: nowrap;' +
            (isSecondVariation &&
                'background: #909090;' + /* OPT-104251 */
                'transition: all .3s ease-out;' +
                'padding: ' + (isMobile ? '3px 18px;' : '3px 16px;')) +
        '}' +
        selectors.categoryTitle + ' {' +
            'font-size: .875rem;' +
            'line-height: 1.75rem;' +
            'text-transform: uppercase;' +
            'color: ' + (isSecondVariation ? 'white;' : '#4b4b4b;') +
            (isSecondVariation && 'text-decoration: none;') +
        '}' +
        selectors.hide + ' {' +
            'display: none;' +
        '}' +
        /* OPT-105527 START */
        selectors.changeMarginTop + ' {' +
            'margin-top: ' + (isMobile ? '55px' : '100px') + ' !important;' +
        '}' +
        selectors.changeBlurHeight + ' {' +
            'height: calc(60%) !important;' +
        '}' +
        /* OPT-105527 END */
        /* OPT-104251 START */
        '@media screen and (min-width: 1365px) {' +
            selectors.categoryNavigation + ' {' +
                'margin-top: ' + (isSecondVariation ? '2.25vw;' : '0.85vw;') + /* OPT-105527 */
                'margin-bottom: 1vw; ' +
            '}' +
            /* OPT-105527 START */
            selectors.changeMarginTop + ' {' +
                'margin-top: 85px !important;' +
            '}' +
            selectors.changeBlurHeight + ' {' +
                'height: calc(70%) !important;' +
            '}' +
        /* OPT-105527 END */
        '}' +
        '@media screen and (min-width: 1680px) {' +
            selectors.categoryNavigation + ' {' +
                'margin-top: ' + (isSecondVariation ? '2.5vw;' : '0.65vw;') + /* OPT-105527 */
                'margin-bottom: .8vw;' +
            '}' +
            /* OPT-105527 START */
            selectors.changeBlurHeight + ' {' +
                'height: calc(55%) !important;' +
            '}' +
        /* OPT-105527 END */
        '}' +
        selectors.changeTitleColor + ' {' +
            'color: #4b4b4b;' +
        '}' +
        (isSecondVariation &&
            selectors.categoryTitle + ':hover {' +
                'color: white !important;' +
            '}');
        /* OPT-104251 END */

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        /* OPT-105527 START */
        var $firstVariationLocation = Insider.dom('.blur-effect-wrapper');
        var $secondVariationLocation = Insider.dom('.discover-tiles-container');
        /* OPT-105527 END */
        var categoriesHtml = '';

        Object.entries(htmlMaterials.categoryNamesAndParameters).forEach(function (categoryNameAndParameter) { /* OPT-104251 */
            categoriesHtml +=
            '<div class="' + classes.categoryTabContainer + '">' +
                '<a href="' + mainURL + categoryNameAndParameter[1] + '" ' +
                    'class="' + classes.categoryTitle + '">' + categoryNameAndParameter[0] + '</a>' +
            '</div>';
        });

        var htmlText =
        '<div class="' + classes.categoryNavigation + ' ' + classes.join + '">' +
            '<div class="' + classes.slickTrack + '">' +
                (!isMobile ? '<div class="' + classes.topCategoriesTitle + '">' +
                    htmlMaterials.topCategoriesText + ':</div>' : '') + /* OPT-104251 */
                categoriesHtml +
            '</div>' +
        '</div>';

        /* OPT-105527 START */
        if (isMobile) {
            isSecondVariation ? $secondVariationLocation.append(htmlText) : $firstVariationLocation.after(htmlText);
        } else {
            isSecondVariation ? $secondVariationLocation.before(htmlText) : $firstVariationLocation.after(htmlText);
        }
        /* OPT-105527 END */
    };

    self.init();
})({});

true;
/* OPT-102821 END */