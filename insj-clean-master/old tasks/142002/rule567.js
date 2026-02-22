/* OPT-122035 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 413 : 414;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var buttonText = 'Découvrir';
    var textsOfButtons = ['ferme', 'nourrisson', 'très ferme', 'mi-ferme', 'souple', 'tonique', 'fermé', 'soft']; /* OPT-138343 */

    var classes = {
        textChanged: 'ins-text-changed-' + variationId,
        customStyle: 'ins-custom-style-' + variationId,
        spCustom: 'sp-custom-' + variationId + '-1',
        partnerElement: 'ipanel delivery-delay js-delivery-delay-button', /* OPT-126267 */
        hidden: 'ins-hidden-' + variationId /* OPT-127509 */,
        willHide: 'ins-wilHide-' + variationId /* OPT-127509 */
    };

    var goalIds = {
        buttonClick: 119,
    };

    /* OPT-126267 START */
    var controlUrls = [
        'https://www.lacompagniedulit.com/', /* OPT-140141 */
        'https://www.lacompagniedulit.com/ensemble-literie.html' ,
        'https://www.lacompagniedulit.com/accessoires.html',
        'https://www.lacompagniedulit.com/sommier.html',
        'https://www.lacompagniedulit.com/oreiller/',
        'https://www.lacompagniedulit.com/matelas.html',/* OPT-142002 */
        'https://www.lacompagniedulit.com/couette.html' /* OPT-127509 */
    ];
    /* OPT-126267 END */

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        partnerCart: '.product-ctn-details, .product-ctn-footer'/* OPT-126267 */,
        partnerFlag: '.product-ctn-flag', /* OPT-127509 */
    });

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();
            self.hideButtons(); /* OPT-127509 */
            self.changeButtonTexts();
            self.setEvents();
        }
    };

    self.buildCSS = function () {
        var style =
            selectors.textChanged + ' {' +
            'cursor: pointer;' +
            '}' +
            /* OPT-127509 START */
            selectors.hidden + ' {' +
            'visibility: hidden !important;' +
            '}';
        /* OPT-127509 END */

        /* OPT-126267 START */
        if (variationId === 'c181' || variationId === 'c182') {
            Insider.dom(selectors.partnerCart).addClass(classes.textChanged + ' ' + classes.spCustom);
        }
        /* OPT-126267 END */

        Insider.dom('<style>').addClass(classes.customStyle).html(style).appendTo('body');
    };

    /* OPT-140141 START */
    self.hideButtons = function () {
        var isInControlUrl = controlUrls.some(function (url) {
            return window.location.href.indexOf(url) > -1;
        });

        if (isInControlUrl) {
            var $oreillerProducts = Insider.dom('.product-ctn').nodes.filter(function ($product) {
                var $productText = Insider.dom($product).find('strong');

                /* OPT-142002 START */
                if (Insider.dom($product).find('.product-ctn-size').text() === '140 cm'){
                    Insider.dom($product).closest('.product-ctn').find(selectors.partnerFlag)
                        .addClass(classes.willHide);
                }
                /* OPT-142002 END */

                if ($productText.nodes[0].innerHTML.toLowerCase().trim().indexOf('oreiller') > -1) {
                    return true;
                }

                
            });

            Insider.dom($oreillerProducts).find(selectors.willHide).addClass(classes.hidden);
        }
    };
    /* OPT-140141 END */

    self.changeButtonTexts = function () {
        if (controlUrls.indexOf(window.location.href) === -1) { /* OPT-127509 */
            var $fermeButtons = Insider.dom('.product-ctn .flag');

            /* OPT-138343 START */
            $fermeButtons.accessNodes(function (button) {
                var buttonTextContent = Insider.dom(button).text().trim().toLowerCase().split(',') || [];

                buttonTextContent.forEach(function (buttonTexts) {
                    buttonTexts = buttonTexts.trim();

                    if (textsOfButtons.indexOf(buttonTexts) !== -1) {
                        button.textContent = buttonText;

                        Insider.dom(button).addClass(classes.textChanged + ' ' + classes.spCustom);
                    }
                });
            });
            /* OPT-138343 END */

            /* OPT-142002 START */
            Insider.dom('.product-ctn-flag .flag').nodes.forEach((domElement) => {
                if (!domElement.textContent.trim()) {
                    Insider.dom(domElement).html('Ferme').addClass(`${ classes.textChanged }  ${ classes.spCustom }`);
                }
            });
            /* OPT-142002 END */
        }
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.text:changed:button:' + variationId, selectors.textChanged, function (target) {
            var $productNameContainer = Insider.dom(target.target.offsetParent).find('.product-ctn-name');

            if ($productNameContainer.exists() && target.target.className !== classes.partnerElement) { /* OPT-126267 */
                window.location = $productNameContainer.nodes[0].href;

                self.sendCustomGoal(goalIds.buttonClick);
                /* OPT-126267 START */
            } else if (target.target.className === classes.partnerElement) {
                Insider.dom(selectors.partnerElement).click();
                /* OPT-126267 END */
            }
        });
    };

    self.sendCustomGoal = function (goalId) {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal not found!');
        }
    };

    self.init();
})({});

true;
/* OPT-122035 END */