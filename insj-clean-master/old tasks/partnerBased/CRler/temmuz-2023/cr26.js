/* ZEN-118052 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId =  {
        web: 337,
        tablet: 338,
        mobile: 340,
    }[Insider.browser.getPlatform()];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isVariationDefined = !Insider.fns.isUndefined(variationId);

    var config = {
        title: 'Sorry, we can\'t seem to find your search',
        message: 'Please check your spelling or try a different search term. You could also browse by brand with our',
        linkText: ' A-Z brands page.',
        link: 'https://www.superdrug.com/a-z-brands',
        question: 'Did you know we have a Skincare Routine finder?',
        imageURL: {
            web: 'https://image.useinsider.com/superdrug/defaultImageLibrary/desktop-1689761870.png',
            tablet: 'https://image.useinsider.com/superdrug/defaultImageLibrary/tablet-1689762822.png',
            mobile: 'https://image.useinsider.com/superdrug/defaultImageLibrary/mobile-1689779333.png'
        }[Insider.browser.getPlatform()],
        bannerLink: 'https://www.superdrug.com/skin-analysis'
    };

    var classes = {
        style: 'ins-custom-style-' + variationId,
        image: 'ins-custom-image-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId,
        text: 'ins-custom-text-' + variationId,
        hide: 'ins-custom-hide-' + variationId,
        link: 'ins-custom-link-' + variationId,
        title: 'ins-custom-title-' + variationId,
        question: 'ins-custom-question-' + variationId,
        textContainer: 'ins-custom-text-container-' + variationId,
        container: 'ins-custom-container-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        title: '.search-empty__empty-container-title',
        message: '.search-empty__empty-container-message',
        link: '.search-empty__empty-container-message a',
        containerElement: '.SearchResultsEmptyPageTemplate:not(.stop-navigating)',
        wrapperElement: '.EmptySearchResultContentSlot.has-components',
        productContainer: '.product-grid'
    });

    self.init = function () {
        /* OPT-131471 START */
        if (isVariationDefined) {
            self.reset();

            if (!Insider.dom(selectors.productContainer).length) {
                if (!isControlGroup) {
                    self.buildCSS();
                    self.buildHTML();
                }

                Insider.campaign.custom.show(variationId);
            }
        }
        /* OPT-131471 END */
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
        Insider.dom(selectors.wrapperElement).removeClass(classes.hide);
        Insider.dom(selectors.containerElement).removeClass(classes.textContainer);
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.textContainer + ' {' +
            'justify-content: flex-start !important;' +
        '}' +
        selectors.title + ' {' +
            (isMobile ? 'font-size: 16px;' : 'font-size: 22px;') +
            'font-weight: 700;' +
            'margin-bottom: 15px;' +
        '}' +
        selectors.text + ' {' +
            (isMobile ? 'font-size: 14px;' : 'font-size: 16px;') +
        '}' +
        selectors.question + ' {' +
            'font-size: 16px;' +
            'font-weight: 600;' +
            'margin: 15px 0px 15px 0;' +
        '}' +
        selectors.link + ' {' +
            'color: #121111;' +
            'text-decoration: underline;' +
            'cursor: pointer;' +
            'font-size: 16px;' +
        '}' +
        selectors.hide + ' {' +
            'display: none;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        Insider.dom(selectors.wrapperElement).addClass(classes.hide);
        Insider.dom(selectors.containerElement).addClass(classes.textContainer);

        var outerHTML =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.title + '">' + config.title + '</div>' +
            '<div class="' + classes.container + '">' +
                '<div class="' + classes.text + '">' + config.message +
                '<a class="' + classes.link + '" href="' + config.link + '">' + config.linkText  + '</a>' +
                '</div>' +
            '</div>' +
            '<div class="' + classes.question + '">' + config.question + '</div>' +
            '<a class="' + classes.goal + '"  href="'  + config.bannerLink + '">' +
                '<img class="' + classes.image + '" src="' + config.imageURL + '">' +
            '</a>' +
        '</div>';

        Insider.dom(selectors.wrapperElement).after(outerHTML);
    };

    self.init();
})({});

false;
/* ZEN-118052 END */