/* ZEN-77787 Start */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 316 : 315; /* OPT-116130 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    var classes = {
        style: 'ins-custom-style-' + variationId,
        banner: 'ins-camp-banner-' + variationId,
        description: 'ins-banner-description-' + variationId,
        title: 'ins-custom-title-' + variationId,
        text: 'ins-custom-text-' + variationId,
        secondText: 'ins-custom-second-text-' + variationId, /* OPT-116130 */
        img: 'ins-custom-image-' + variationId
    };

    var config = {
        /* OPT-116130 START */
        title: 'ESTEE LAUDER FREE GIFT',
        text: 'Receive your 8-Piece Beauty Routine when you purchase 2 or more products, one being skincare or fragrance.',
        secondText: '*Gift valued at R2000. T&Cs Apply.',
        img: 'https://image.useinsider.com/esteelauderza/defaultImageLibrary/EL%20GWP%20Banner%20FY23-1678104104.jpeg'
        /* OPT-116130 END */
    };

    /* OPT-108121 START */
    var partnerSelectors = {
        appendElement: (isMobile ? '.spp-product__additional-section:eq(0)' : '.product-full__description'),
        productDescription: '.product-full__description',

    };
    /* OPT-108121 END */

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        if (Insider.systemRules.call('isOnProductPage')) {
            if (!isControlGroup) {
                self.reset();
                self.setCSS();
                self.buildHTML();
                self.setEvents(); /* OPT-108121 */
            }

            return true;
        }

        return false;
    };

    self.reset = function () {
        Insider.dom(selectors.banner + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        /* OPT-108121 START */
        if (!isMobile) {
            var $descriptionBox = Insider.dom(partnerSelectors.productDescription);
            var bannerWidth = $descriptionBox.width();
        }
        /* OPT-108121 END */

        var style =
        selectors.banner + ' {' +
            'background-color: #040A2B;' +
            'display: flex;' +
            /* OPT-108121 START */
            /* OPT-116130  START*/
            'height: 142px;' +
            (!isMobile ? 'position: relative;' +
            /* OPT-116130  END*/
            'margin-top: 20px;' +
            'width: ' + bannerWidth + 'px;' : 'margin: 20px 0;') +
        /* OPT-108121 END */
        '}' +
        selectors.description + ' {' +
            'color: white;' +
            'padding:' + (isMobile ? '5px' : '8px') + ';' +
            'text-align: center;' +
            /* OPT-108121 START */
            'width: 100%;' +
            'display: flex;' +
            'flex-direction: column;' +
            'justify-content: center;' +
        /* OPT-108121 END */
        '}' +
        selectors.title + ' {' +
            'font-size: ' + (isMobile ? '12px' : '15px') + ';' + /* OPT-108121 */
            'font-weight: bold;' +
        '}' +
        selectors.text + ' {' +
            'font-weight: 500;' +
        '}' +
        selectors.img + ' {' +
            'width: 150px;' +
            'object-fit: cover;' + /* OPT-116130 */
            'padding:' + (isMobile ? '5px' : '8px') + ';' +
        '}' +
        /* OPT-108121 START */
        selectors.text + ', ' + selectors.secondText + ' {' + /* OPT-116130 */
            'font-size: ' + (isMobile ? '9px' : '11px') + ';' +
            'margin: 3px 0 0 0;' +
        '}' +
        '@media (orientation: landscape) and (max-width: 1200px) {' +
            selectors.title + ' {' +
                'font-size: 18px;' +
            '}' +
            selectors.text + ', ' + selectors.secondText + '{ ' + /* OPT-116130 */
                'font-size: 13px;' +
            '} ' +
        '}' +
        '@media (orientation: landscape) and (min-width: 1199px) and (max-width: 1231px){' +
            selectors.title + ' {' +
                'font-size: 14px;' +
            '}' +
            selectors.text + ', ' + selectors.secondText + '{ ' + /* OPT-116130 */
                'font-size: 11px;' +
                'margin: 0px;' +
            '} ' +
        '}' +
        /* OPT-116130 START */
        '@media only screen and (max-width: 332px) {' +
            selectors.banner + ' {' +
                'height: unset;' +
            '}' +
        '}';
        /* OPT-116130 END */
        /* OPT-108121 END */

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = function () {
        var htmlText =
            '<div class="' + classes.banner + ' sp-custom-' + variationId + '">' +
                '<img class="' + classes.img + '" src="' + config.img + '">' +
                '<div class="' + classes.description + '">' +
                    '<h4 class="' + classes.title + '">' + config.title + '</h4>' +
                    '<p class="' + classes.text + '">' + config.text + '</p>' +
                    '<p class="' + classes.secondText + '">' + config.secondText + '</p>' + /* OPT-116130 */
                '</div>' +
            '</div>';

        isMobile ? Insider.dom(partnerSelectors.appendElement).before(htmlText)
            : Insider.dom(partnerSelectors.appendElement).append(htmlText); /* OPT-108121 */
    };

    /* OPT-108121 START */
    self.setEvents = function () {
        Insider.eventManager.once('resize.width:change:' + variationId, window, Insider.fns.throttle(function () {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }, 500));
    };
    /* OPT-108121 END */

    return self.init();
})({});
/* ZEN-77787 End */