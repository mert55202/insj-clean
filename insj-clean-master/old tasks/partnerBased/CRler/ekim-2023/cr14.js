/* OPT-140261 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 2448 : 2449;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var brands = ['D by D', 'DOLCE gabbana', 'EMPORIO armani', 'GIORGIO armani', 'GUCCI', 'MAX mara', 'MICHAEL kors',
        'MONTBLANC', 'RAY-BAN', 'SAINT laurent', 'SEEN', 'STARCK', 'SWAROVSKI', 'TOMMY HILFIGER', 'UNOFFICIAL',
        'VOGUE'];
    var campaignStatus = false;
    var isNotControlGroup = !Insider.campaign.isControlGroup(variationId);

    var classes = {
        style: 'ins-custom-style-' + variationId,
        badge: 'ins-custom-badge-' + variationId,
    };

    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        showButton: '.listingFacet_showButton',
        brandElement: '.listingFacets_facet-container',
        parentElement: '.listingFacet'
    });

    self.init = function () {
        if (variationId) {
            if (isNotControlGroup) {
                self.reset();
                self.buildCSS();
            }

            Insider.fns.onElementLoaded(selectors.showButton, function () {
                self.setBadges();
                self.findCurrentBrands();
            }).listen();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.badge).remove();
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.badge + ' {' +
            'color: red;' +
            'margin-left: 5px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setBadges = function () {
        Insider.dom(selectors.showButton + ':contains(Marka)').parents(selectors.parentElement).find('li')
            .accessNodes(function (item) {
                brands.some(function (brand) {
                    if (Insider.dom(item).text().toLowerCase().indexOf(brand.toLowerCase()) > -1) {
                        isNotControlGroup && self.buildBadge(Insider.dom(item).find('label'));

                        if (!campaignStatus) {
                            Insider.campaign.custom.show(variationId);

                            campaignStatus = true;
                        }

                        return true;
                    }
                });
            });
    };

    self.buildBadge = function ($brandLabel) {
        var badgeHTML =
        '<span class="' + classes.badge + '">PROMO</span>';

        $brandLabel.append(badgeHTML);
    };

    self.findCurrentBrands = function () {
        Insider.__external.mutationObserver140261 && Insider.__external.mutationObserver140261.disconnect();

        Insider.__external.mutationObserver140261 = new MutationObserver(Insider.fns.debounce(function (mutations) {
            mutations.some(function (mutation) {
                var addNodesNodeName = ((mutation.addedNodes || [])[0] || {}).nodeName;

                if (addNodesNodeName === 'UL' || addNodesNodeName === '#text') {
                    if (isNotControlGroup) {
                        self.reset();
                        self.buildCSS();
                    }

                    self.setBadges();

                    return true;
                }
            });
        }, 50));

        if (Insider.dom(selectors.brandElement).exists()) {
            Insider.__external.mutationObserver140261.observe(Insider.dom(selectors.brandElement).nodes[0],
                {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        } else {
            Insider.logger.log(selectors.brandElement + ' not exists.');
        }
    };

    self.init();
})({});

false;
/* OPT-140261 END */