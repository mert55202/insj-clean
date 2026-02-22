/* OPT-102821 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 132 : 133;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var siteLanguage = Insider.systemRules.call('getLang');
    var isSecondVariation = variationId === (isMobile ? 'c62' : 'c77');
    var mainURL = 'https://www.laprairie.com/' + siteLanguage.toLowerCase().replace('_', '-');

    var classes = {
        categoryNavigation: 'ins-category-navigation-' + variationId,
        slickTrack: 'ins-slick-track-' + variationId,
        categoryTabContainer: 'ins-category-tab-container-' + variationId,
        categoryTitle: 'ins-category-title-' + variationId,
        topCategoriesTitle: 'ins-top-categories-title-' + variationId,
        hide: 'ins-hide-' + variationId,
        join: 'sp-custom-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    var categoryNamesAndParameters = {
        en_GB: {
            'SKINCARE GIFTS': '/gift-guide',
            'COLLECTIONS': '/collections-overview',
            'EYE CARE': '/eye',
            'SERUMS': '/serums-essences',
            'MOISTURISERS': '/moisturizers',
            'CLEANSERS': '/cleansers-toners',
            'MAKE-UP': '/all-complexion'
        },
        de_DE: {
            'GESCHENKE FÜR DIE HAUTPFLEGE': '/gift-guide',
            'KOLLEKTIONEN': '/collections-overview',
            'AUGENPFLEGE': '/eye',
            'SEREN': '/serums-essences',
            'FEUCHTIGKEITSPFLEGE': '/moisturizers',
            'REINIGUNG': '/cleansers-toners',
            'MAKE-UP': '/all-complexion'
        },
        fr_FR: {
            'CADEAUX DE SOIN': '/gift-guide',
            'COLLECTIONS': '/collections-overview',
            'SOINS YEUX': '/eye',
            'SÉRUMS': '/serums-essences',
            'SOINS HYDRATANTS': '/moisturizers',
            'SOINS NETTOYANTS': '/cleansers-toners',
            'MAQUILLAGE': '/all-complexion'
        }
    }[siteLanguage];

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
    };

    self.setCSS = function () {
        var styleText =
        selectors.categoryNavigation + ' {' +
            'display: flex;' +
            'overflow: scroll;' +
            '-ms-overflow-style: none;' +
            'scrollbar-width: none;' +
            'align-items: center;' +
            'height: 60px;' +
            'margin-top: ' + (isMobile ? '70px;' : '60px;') +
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
            'text-decoration: ' + (isSecondVariation ? 'none;' : 'underline;') +
            'margin-right: .75rem;' +
            'font-family: LaPrairie, sans-serif;' +
            'font-size: 1rem;' +
            'color: #4b4b4b;' +
            'white-space: nowrap;' +
        '}' +
        selectors.categoryTabContainer + ' {' +
            'white-space: nowrap;' +
            (isSecondVariation &&
                'background: #787878;' +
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
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var $appendLocation = Insider.dom('.discover-tiles-container');
        var categoriesHtml = '';

        Object.entries(categoryNamesAndParameters).forEach(function (categoryNameAndParameter) {
            categoriesHtml +=
            '<div class="' + classes.categoryTabContainer + '">' +
                '<a href="' + mainURL + categoryNameAndParameter[1] + '" ' +
                    'class="' + classes.categoryTitle + '">' + categoryNameAndParameter[0] + '</a>' +
            '</div>';
        });

        var htmlText =
        '<div class="' + classes.categoryNavigation + ' ' + classes.join + '">' +
            '<div class="' + classes.slickTrack + '">' +
                (!isMobile ? '<div class="' + classes.topCategoriesTitle + '">TOP CATEGORIES:</div>' : '') +
                categoriesHtml +
            '</div>' +
        '</div>';

        /* OPT-105527 START */
        if (isMobile) {
            isSecondVariation ? $appendLocation.append(htmlText) : Insider.dom('.blur-effect-wrapper').after(htmlText);
        } else {
            $appendLocation.before(htmlText);
        }
        /* OPT-105527 END */
    };

    self.init();
})({});

true;
/* OPT-102821 END */