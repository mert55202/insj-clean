/* OPT-102821 START */
(function (self) {
    'use strict';

    var builderId = 132;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var siteLanguage = Insider.systemRules.call('getLang');
    var isSecondVariation = variationId === 'c62';

    var classes = {
        categoryNavigation: 'ins-category-navigation-' + variationId,
        slickTrack: 'ins-slick-track-' + variationId,
        categoryTabContainer: 'ins-category-tab-container-' + variationId,
        categoryTitle: 'ins-category-title-' + variationId,
        topCategoriesTitle: 'ins-top-categories-title-' + variationId,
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

    var mainURL = 'https://www.laprairie.com/' + siteLanguage.toLowerCase().replace('_', '-');

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.manipulateElement();
            self.buildHTML();
            self.setCSS();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.categoryNavigation + ', ' + selectors.style).remove();
    };

    self.manipulateElement = function () {
        Insider.dom('.discover-tile__title').remove();
    };

    self.buildHTML = function () {
        var categoriesHtml = '';

        for (var categoryName in categoryNamesAndParameters) {
            categoriesHtml +=
            '<div class="' + classes.categoryTabContainer + '">' +
                '<a href="' + mainURL + categoryNamesAndParameters[categoryName] + '" ' +
                    'class="' + classes.categoryTitle + '">' + categoryName + '</a>' +
            '</div>';
        }

        var htmlText =
        '<div class="' + classes.categoryNavigation + ' ' + classes.join + '">' +
            '<div class="' + classes.slickTrack + '">' +
                '<div class="' + classes.topCategoriesTitle + '">TOP CATEGORIES:</div>' +
                categoriesHtml +
            '</div>' +
        '</div>';

        Insider.dom('.discover-tiles-container').before(htmlText);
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
            'margin-top: 60px;' +
            'padding: 0 1.25rem;' +
            'position: relative;' +
            'margin-bottom: 35px;' +
            'justify-content: center;' +
        '}' +
        selectors.categoryNavigation + '::-webkit-scrollbar {' +
            'display: none;' +
        '}' +
        selectors.slickTrack + ' {' +
            'display: flex;' +
            'gap: ' + (isSecondVariation ? '.5rem' : '2rem;') +
        '}' +
        selectors.topCategoriesTitle + ' {' +
            'padding-top: ' + (isSecondVariation ? '8px;' : '6px;') +
            'margin-right: .75rem;' +
            'font-family: LaPrairie,Helvetica,Arial,sans-serif;' +
            'font-size: 1rem;' +
            'color: #4b4b4b;' +
            'white-space: nowrap;' +
        '}' +
        selectors.categoryTabContainer + ' {' +
            'white-space: nowrap;' +
            (isSecondVariation ? 'background: #787878;' : '') +
            (isSecondVariation ? 'padding: 3px 16px;' : '') +
        '}' +
        selectors.categoryTitle + ' {' +
            'font-size: .875rem;' +
            'line-height: 1.75rem;' +
            'text-transform: uppercase;' +
            'color: ' + (isSecondVariation ? 'white;' : '#4b4b4b;') +
            (isSecondVariation ? 'text-decoration: none' : '') +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = function () {

    };

    self.init();
})({});

true;
/* OPT-102821 END */