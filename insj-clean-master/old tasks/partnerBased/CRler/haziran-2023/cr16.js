/* OPT-117674 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 1159 : 1160;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var classes = {
        goal: 'sp-custom-' + variationId + '-1',
        wrapper: 'ins-discount-badge-wrapper-' + variationId,
        icon: 'ins-discount-icon-' + variationId,
        countDownContainer: 'ins-countdown-container-' + variationId,
        day: 'ins-day-container-' + variationId,
        hour: 'ins-hour-container-' + variationId,
        min: 'ins-min-container-' + variationId,
        dayCount: 'ins-dayCount-' + variationId,
        hourCount: 'ins-hourCount-' + variationId,
        minCount: 'ins-minCount-' + variationId,
        discountContainer: 'ins-discount-number-container-' + variationId,
        style: 'ins-custom-countdown-badge-style-' + variationId,
    };

    var config = {
        timeEnd: 'Mar 25, 2023 18:30:00',
        vectorUrl: 'https://image.useinsider.com/leroymerlinbr/defaultImageLibrary/Vector-1679480013.png',
        days: ' dias',
        hours: ' horas',
        minutes: ' min',
        productListAndDiscount: [
            {
                skuId: 89852294,
                discount: 30,
            },
            {
                skuId: 90652583,
                discount: 72,
            },
            {
                skuId: 89538834,
                discount: 19,
            },
            {
                skuId: 90605186,
                discount: 23,
            },
            {
                skuId: 90413190,
                discount: 29,
            },
            {
                skuId: 88481253,
                discount: 22,
            },
            {
                skuId: 90750072,
                discount: 22,
            },
            {
                skuId: 89494363,
                discount: 14,
            },
            {
                skuId: 90278601,
                discount: 50,
            },
            {
                skuId: 89691000,
                discount: 31,
            },
            {
                skuId: 90278566,
                discount: 53,
            },
            {
                skuId: 91058156,
                discount: 7,
            },
            {
                skuId: 85225623,
                discount: 21,
            },
            {
                skuId: 90457976,
                discount: 27,
            },
            {
                skuId: 91002485,
                discount: 29,
            },
            {
                skuId: 90663020,
                discount: 42,
            },
            {
                skuId: 91006111,
                discount: 17,
            },
            {
                skuId: 87849734,
                discount: 27,
            },
            {
                skuId: 90426742,
                discount: 22,
            },
            {
                skuId: 89560793,
                discount: 17,
            },
            {
                skuId: 89560800,
                discount: 17,
            },
            {
                skuId: 91004466,
                discount: 24,
            },
            {
                skuId: 90990690,
                discount: 27,
            },
            {
                skuId: 89510015,
                discount: 21,
            },
            {
                skuId: 91068600,
                discount: 14,
            },
            {
                skuId: 90527262,
                discount: 8,
            },
            {
                skuId: 89995794,
                discount: 9,
            },
            {
                skuId: 90337310,
                discount: 16,
            },
            {
                skuId: 88162186,
                discount: 10,
            },
            {
                skuId: 89467574,
                discount: 22,
            },
            {
                skuId: 91050246,
                discount: 20,
            },
            {
                skuId: 88372186,
                discount: 3,
            },
            {
                skuId: 87509884,
                discount: 5,
            },
        ]
    };

    var countDownDate = new Date(config.timeEnd).getTime();

    var campaignTimeCounter;

    var selectors = Object.keys(classes).reduce(function (accumulator, nextItem) {
        accumulator[nextItem] = '.' + classes[nextItem];

        return accumulator;
    }, {
        partnerProductIdWrapper: '[class*="new-product-thumb__product-code"]',
        partnerProductWrapper: '.new-product-thumb > div:eq(0)',
        partnerProductImg: '.css-syxfog-product-thumbnail',
    });

    self.init = function (ajaxListenerControl) {
        self.reset();
        self.checkProduct();

        ajaxListenerControl && self.checkAjax();

        if (!Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();
            self.events();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ' ,' + selectors.style).remove();
    };

    self.checkProduct = function () {
        Insider.fns.onElementLoaded(selectors.partnerProductIdWrapper, function (element) {
            Insider.dom(element).nodes.forEach(function (products) {
                var productId = Number((products.text().split('Cód. ') || [])[1]) || 0;
                var indexOfProduct = config.productListAndDiscount.map(function (oneProduct) {
                    return oneProduct.skuId;
                }).indexOf(productId);

                if (indexOfProduct > -1) {
                    !Insider.campaign.isControlGroup(variationId) &&
                    self.appendHtml(Insider.dom(products).parents(selectors.partnerProductWrapper)
                        .addClass(classes.goal).children(selectors.partnerProductImg),
                    config.productListAndDiscount[indexOfProduct].discount);

                    if (!Insider.__external.isShownOPT117674) {
                        Insider.campaign.custom.show(variationId);

                        Insider.__external.isShownOPT117674 = true;
                    }
                }

            });
        }).listen();
    };

    self.appendHtml = function (appendElement, discount) {
        var timeInformation = self.generateTime();

        var html =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.icon + '"></div>' +
            '<div class="' + classes.countDownContainer + '">' +
                '<div class="' + classes.day + '"><span class="' + classes.dayCount + '">' + timeInformation.days + '</span>' + config.days + '</div>' +
                '<div class="' + classes.hour + '"><span class="' + classes.hourCount + '">' + timeInformation.hours + '</span>' + config.hours + '</div>' +
                '<div class="' + classes.min + '"><span class="' + classes.minCount + '">' + timeInformation.minutes + '</span>' + config.minutes + '</div>' +
            '</div>' +
            '<div class="' + classes.discountContainer + '">-' + discount + '%</div>' +
        '</div>';

        appendElement.prepend(html);
    };

    self.generateTime = function () {
        var now = new Date().getTime();

        var informationTime = {};

        informationTime.distance = countDownDate - now;

        informationTime.days = Math.floor(informationTime.distance / (1000 * 60 * 60 * 24));
        informationTime.hours = Math.floor((informationTime.distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        informationTime.minutes = Math.floor((informationTime.distance % (1000 * 60 * 60)) / (1000 * 60));

        return informationTime;
    };

    self.buildCSS = function () {
        var style =
        selectors.wrapper + ' {' +
            'position: absolute;' +
            'height: 32px;' +
            'width: 100%;' +
            'left: 0px;' +
            'bottom: 0px;' +
            'border-radius: 0px;' +
            'background: #379590;' +
            'display: flex;' +
            'align-items: center;' +
            'z-index: 1;' +
        '}' +
        selectors.icon + ' {' +
            'width: 5%;' +
            'height: 16px;' +
            'background-image: url(' + config.vectorUrl + ');' +
            'margin: 0px 3.8%;' +
            'background-size: 100% 100%;' +
        '}' +
        selectors.countDownContainer + ' {' +
            'width: 63%;' +
            'height: 16px;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: space-between;' +
            'color: #FFFFFF;' +
            'font-family: "Leroy Merlin Sans";' +
            'font-style: normal;' +
            'font-weight: 600;' +
            'font-size: 0.65rem;' +
            'line-height: 24px;' +
            'margin-right: 8%;' +
        '}' +
        selectors.discountContainer + ' {' +
            'width: 14%;' +
            'height: 16px;' +
            'display: flex;' +
            'align-items: center;' +
            'color: #FFFFFF;' +
            'font-family: "Leroy Merlin Sans";' +
            'font-style: normal;' +
            'font-weight: 600;' +
            'font-size: 0.65rem;' +
            'line-height: 18px;' +
            'margin-right: 3.8%;' +
        '}' +
        selectors.goal + ' {' +
            'position: relative;' +
        '}' +
        '@media screen and (max-width: 666px) {' +
            selectors.countDownContainer + ' {' +
                'font-size: 0.55rem;' +
            '}' +
            selectors.discountContainer + ' {' +
                'font-size: 0.55rem;' +
            '}' +
        '}' +
        '@media screen and (max-width: 350px) {' +
            selectors.countDownContainer + ' {' +
                'font-size: 0.45rem;' +
            '}' +
            selectors.discountContainer + ' {' +
                'font-size: 0.45rem;' +
            '}' +
            selectors.icon + ' {' +
                'height: 13px;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.events = function () {
        clearInterval(campaignTimeCounter);

        campaignTimeCounter = setInterval(function () {
            var timeInformation = self.generateTime();

            Insider.dom(selectors.wrapper + ' ' + selectors.dayCount).text(timeInformation.days);
            Insider.dom(selectors.wrapper + ' ' + selectors.hourCount).text(timeInformation.hours);
            Insider.dom(selectors.wrapper + ' ' + selectors.minCount).text(timeInformation.minutes);

            if (timeInformation.distance < 0) {
                clearInterval(campaignTimeCounter);

                Insider.dom(selectors.wrapper).hide();
            }
        }, 60000);
    };

    self.checkAjax = function () {
        if (typeof Insider.__external.ajaxListener === 'function') {
            Insider.__external.ajaxListener(function (url) {
                if (url.indexOf('/products?perPage') > -1) {
                    isDesktop ? self.init(false) : setTimeout(function () {
                        self.init(false);
                    }, 1500);

                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
    };

    self.init(true);
})({});

false;
/* OPT-117674 END */