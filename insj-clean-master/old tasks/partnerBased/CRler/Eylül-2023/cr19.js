/* OPT-136043 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 2522 : 2523;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isEligible = true;
    var imageURL = 'https://image.useinsider.com/turkcell/defaultImageLibrary/badge-1695129192.png';

    var sellerNames = [
        'Cemre İletişim - Turkcell Mağazası',
        'Dragonfly',
        'MARMARA STORE - Turkcell Mağazası',
        'SERHATCAN TEKNOLOJİ - Turkcell Mağazası',
        'SmartOnline - Turkcell Mağazası',
        'Teknopoint - Turkcell Mağazası',
        'Teknorya.',
        'Terminal İletişim - Turkcell Mağazası',
        'YEDİ24 - Turkcell Mağazası',
        'Zara Bilişim - Turkcell Mağazası',
    ];

    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId,
        mainSeller: 'ins-main-seller-' + variationId,
        otherSeller: 'ins-other-seller-' + variationId,
        position: 'ins-position-absolute-' + variationId,
        centered: 'ins-space-between-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        hypeSuccessBadge: '.hype-success-badge',
        hypeSuccessBadgeAll: '.hype-success-badge-all',
        mainContainer: '.product-detail-top .price-radio-cash .a-price-radio-b__title',
        desktopCardContainer: '.m-card-offer .m-card-offer__title',
        mobileCardContainer: '.m-card-offer__tooltip.tooltipstered',
        showAllButton: '.m-btn-group:contains(Tümü)',
    });

    self.init = function () {
        if (variationId && sellerNames.length) {
            self.trimSellerNames();
            self.showCampaign();

            !isDesktop && self.setEvents();
        }
    };

    self.trimSellerNames = function () {
        for (var i = 0; i < sellerNames.length; i++) {
            sellerNames[i] = sellerNames[i].trim();
        }
    };

    self.showCampaign = function () {
        setTimeout(function () {
            if (!isControlGroup) {
                self.reset();
                self.buildCSS();
            }

            self.callBadgeHTML();
        }, 2000);
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper + ', ' +
            selectors.hypeSuccessBadge + ', ' + selectors.hypeSuccessBadgeAll).remove();
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.wrapper + ' {' +
            (isDesktop ?
                'width: 30px;' +
                'left: 0;' +
                'top: 45px;' :
                'position: absolute;' +
                'width: 30px;' +
                'left: 0;' +
                'top: 45px;') +
        '}' +
        (isDesktop ? selectors.position + ' {' +
            'position: absolute;' +
        '}' : '') +
        selectors.otherSeller + ' {' +
            'width: 30px;' +
            'height: 30px;' +
            'position: unset !important;' +
            'left: unset !important;' +
        '}' +
        selectors.centered + ' {' +
            'display: flex;' +
            'justify-content: space-between;' +
            'align-items: center;' +
        '}' +
        '@media screen and (max-width: 1199px) and (orientation: portrait) {' +
            selectors.wrapper + ' {' +
                'width: 27px;' +
            '}' +
            selectors.otherSeller + ' {' +
                'width: 27px;' +
                'height: 27px;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.callBadgeHTML = function () {
        self.configureHTML(Insider.dom(selectors.mainContainer), true);

        Insider.dom(isDesktop ? selectors.desktopCardContainer : selectors.mobileCardContainer)
            .accessNodes(function (element) {
                self.configureHTML(Insider.dom(element), false);
            });
    };

    self.configureHTML = function ($selector, isMainSeller) {
        var sellerName = (!isDesktop && isMainSeller ? $selector.clone().children().remove().end() : $selector)
            .text().trim();

        if (sellerNames.indexOf(sellerName) > -1) {
            if (isEligible) {
                Insider.campaign.custom.show(variationId);

                isEligible = false;
            }

            if (!isControlGroup) {
                var outerHTML =
                '<img src="' + imageURL + '" class="' +
                    classes.wrapper + ' ' + classes.goal + (isDesktop && isMainSeller ? ' ' + classes.position : '') +
                    (!isDesktop && !isMainSeller ? ' ' + classes.otherSeller : '') + '">';

                if (isMainSeller) {
                    $selector.before(outerHTML);
                } else {
                    $selector.closest(isDesktop ? '.m-card-offer' : '.a-price-radio-b')
                        .find(isDesktop ? '.m-card-offer__shipment' : '.a-price-radio-b__note')
                        .addClass(classes.centered).prepend(outerHTML);
                }
            }
        }
    };

    self.setEvents = function () {
        Insider.eventManager.once('touchend.show:again:' + variationId, selectors.showAllButton, function () {
            self.showCampaign();
        });
    };

    self.init();
})({});

false;
/* OPT-136043 END */