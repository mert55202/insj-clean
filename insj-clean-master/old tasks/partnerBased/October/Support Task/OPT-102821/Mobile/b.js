/* OPT-102821 START */
(function (self) {
    'use strict';

    var builderId = 132;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var siteLanguage = Insider.systemRules.call('getLang');

    var classes = {
        categoryNavigation: 'ins-category-navigation-' + variationId,
        leftArrow: 'ins-left-arrow-' + variationId,
        rightArrow: 'ins-right-arrow-' + variationId,
        draggableCategoryList: 'ins-draggable-category-list-' + variationId,
        slickTrack: 'ins-slick-track-' + variationId,
        categoryTabContainer: 'ins-category-tab-container-' + variationId,
        categoryTitle: 'ins-category-title-' + variationId,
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
            self.manipulateElements();
            self.buildHTML();
            self.setCSS();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.categoryNavigation + ', ' + selectors.style).remove();
    };

    self.manipulateElements = function () {
        Insider.dom('.tiles-nav.tab-navigation:first').remove();
        Insider.dom('.discover-tile__img').css('margin-top', '0px');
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
            '<div class="' + classes.draggableCategoryList + '">' +
                '<div class="' + classes.slickTrack + '">' +
                    categoriesHtml +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('.discover-tiles-container').append(htmlText);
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
            'margin-top: 70px;' +
            'padding: 0 1.25rem;' +
        '}' +
        selectors.categoryNavigation + '::-webkit-scrollbar {' +
            'display: none;' +
        '}' +
        selectors.slickTrack + ' {' +
            'display: flex;' +
            'gap: .5rem;' +
        '}' +
        selectors.categoryTabContainer + ' {' +
            'white-space: nowrap;' +
            'background: #4b4b4b;' +
            'padding: 3px 18px;' +
        '}' +
        selectors.categoryTitle + ' {' +
            'font-size: .875rem;' +
            'line-height: 1.75rem;' +
            'text-transform: uppercase;' +
            'color: white;' +
            'text-decoration: none;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = function () {

    };

    self.init();
})({});

true;
/* OPT-102821 END */