/* ZEN-124003 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 3587 : 3586; /* OPT-144206 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isVariationDefined = !Insider.fns.isUndefined(variationId);
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isLangAr = Insider.systemRules.call('getLang') === 'ar_AR'; /* OPT-144206 */

    var classes = {
        style: 'ins-custom-style-' + variationId,
        overlay: 'ins-custom-overlay-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId,
        image: 'ins-custom-image-' + variationId,
        title: 'ins-custom-title-' + variationId,
        text: 'ins-custom-text-'  + variationId,
        container: 'ins-custom-container-' + variationId,
        wrap: 'ins-custom-wrap-' + variationId,
        mainText: 'ins-custom-main-text-'  + variationId,
        close: 'ins-custom-close-' + variationId,
        linkText: 'ins-custom-link-text-' + variationId,
        textContainer: 'ins-custom-text-container-' + variationId,
        icon: 'ins-custom-icon-'  + variationId,
        name: 'ins-custom-name-'  + variationId, /* ZEN-135443 */
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        button: '.paymentOptions .placeOrderBtn .opcbuttons.longText.mt-4',
        /* OPT-144206 START */
        mattressesBadge: '.title-buy.text.text--heading-xs', 
        cartButton: '[data-test-target="add-to-cart-button"]' 
        /* OPT-144206 END */
    });

    var config = {
        image: 'https://image.useinsider.com/ikeauae/defaultImageLibrary/Vector-1697193012.png',
        /* OPT-144206 START*/
        title: isLangAr ? 'لديك حتى إلى 90 يومًا لتقرر' : 'You have up to 90 days to decide', 
        text: isLangAr ? 'يستغرق الأمر وقتًا حتى تعتاد أنت ومرتبتك الجديدة على بعضكما البعض. لهذا السبب نمنحك 90 يومًا للتأكد من توافقك' : 'It takes time for you and your new mattress to get used to each other. That’s why we give you 90 days to be sure you’re compatible. If the chemistry isn’t right, simply come back and choose another mattress.',
        lastText: 'Shop',
        priceText: 'now at ',
        link: isLangAr ? 'https://www.ikea.com/ae/ar/product-guides/better-sleep/ahbha-aw-astbdlha-pub69b83320' : 'https://www.ikea.com/ae/en/product-guides/better-sleep/love-it-or-exchange-it-pub69b83320',
        linkText: ' Learn more',
        /* OPT-144206 END*/
        icon: 'https://image.useinsider.com/ikeauae/defaultImageLibrary/Frame%20%282%29-1697192323.png', /* ZEN-133580 */
    };

    self.init = function () {
        setTimeout(function () {
            if (isVariationDefined && Insider.systemRules.call('getCurrentProduct').quantity !== 0 ) {
                Insider.fns.onElementLoaded(selectors.mattressesBadge, () => {/* OPT-144206 */
                    if (!isControlGroup && isOnProductPage) {
                        self.reset();
                        self.buildCSS();
                        self.buildHTML();
                        self.setEvents();
                    }

                    Insider.campaign.custom.show(variationId);
                }).listen();
            }
        }, 15000);

        if (Insider.fns.hasParameter('checkout')) {
            Insider.campaign.custom.show(variationId);

            Insider.fns.onElementLoaded(selectors.button, function () {
                self.sendGoal();
            }).listen();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.wrapper + ' {' +
            'position: fixed;' +
            'width:' + (isDesktop ? '410px;' : '100%;') +
            'bottom: 0;' +
            'display: flex;' +
            'z-index: 101;' +
            'border-radius: 10px;' +
            'padding: 17px;' +
            /* ZEN-128945 START */
            'box-shadow: 6px -4px 17px 3px grey;' +
            'background-color: #f2f2f2;' +
        '}' +
        /* ZEN-128945 END */
        selectors.close + ' {' +
            'position: absolute;' +
            'right: 0;' +
            'font-size: 15px;' +
            'padding: 4px;' +  /* OPT-144206 */
            'top: 0;' +
            'cursor: pointer;' +
            'color: #000;' +
        '}' +
        selectors.image + ' {' +
            'height: 27px;' +
            'width: 41px;' +
        '}' +
        selectors.container + ' {' +
            'display: flex;' +
            'flex-direction: row;' +
            'gap: 20px;' +
        '}' +
        selectors.title + ' {' +
            'font-size:' + (isDesktop ? '14px;' : '12px;') + /* ZEN-133580 */
            'color: #231f20;' +
            'margin-bottom: 5px;' +
        '}' +
        selectors.text + ' {' +
            'font-size:' + (isDesktop ? '11pt;' : '12px;') + /* ZEN-133580 */
            'color: #231f20;' +
            'font-weight: 400;' +
        '}' +
        selectors.mainText + ' {' +
            'font-size:' + (isDesktop ? '14px;' : '12px;') + /* ZEN-133580 */
            'color: #231f20;' +
        '}' +
        selectors.linkText + ' {' +
            'font-size:' + (isDesktop ? '14px;' : '12px;') + /* ZEN-133580 */
            'color: #231f20;' +
            'font-weight: 500;' +
            'cursor: pointer;' +
            'margin-top:' + (isDesktop ? '15px;' : '0px;') + /* ZEN-133580 */
        '}' +
        selectors.textContainer + ' {' +
            'font-size:' + (isDesktop ? '11pt;' : '12px;') + /* ZEN-133580 */
            'display: flex;' +
            'gap: 3px;' +
            'color: #231f20;' +
            'font-weight: 400;' +
            'align-items: baseline;' +
            'flex-direction: column;' +
        '}' +
        /* ZEN-133580 START */
        selectors.icon + ' {' +
            'width: 40px;' +
            'height: 40px;' +
            'position: absolute;' +
            'right: 10px;' +
            'bottom:' + (isDesktop ? '15px;' : '10px;') +
            'cursor: pointer;' +
        '}' +
        selectors.wrap + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
        '}' +
        /* ZEN-133580 END */
        selectors.name + ' {' +
            'font-size:' + (isDesktop ? '16px;' : '14px;') +  /* ZEN-135443 */
            'font-weight: bold;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        var productPrice = Insider.systemRules.call('getCurrentProduct').price / 4 || 0;

        var productName = Insider.dom('.pip-header-section__title--big.notranslate').text();

        var outerHtml =
        isDesktop ?
            '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.close + '">X</div>' +
                '<div class="' + classes.container + '">' +
                    '<img src="' + config.image + '" class= ' + classes.image + '></img>' +
                    '<div class="' + classes.wrap + '">' +
                            `<div class="${ classes.title }"> ${ config.title } </div>` +/* OPT-144206 */
                            '<div class="' + classes.textContainer + '">' +
                                `<div class="${ classes.mainText }">${ config.text }` +/* OPT-144206 */
                                '<strong class="' + classes.name + '">' +  productName + '</strong>' +  config.priceText +
                                '<strong class="' + classes.name + '">Dhs ' + productPrice + '</strong> per month' +
                                '</div>' +
                            '</div>' +
                            `<a class="${ classes.goal }" href="${ config.link }">` +/* OPT-144206 */
                            '<div class="' + classes.linkText + '">' + config.linkText + '</div>' +
                            '</a>' +
                         `<div class="${ classes.container } ${ classes.goal }">` + /* OPT-144206 */
                        '<img src="' + config.icon + '" class= ' + classes.icon + '></img>' +
                '</div>' +
            '</div>' :
            '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.close + '">X</div>' +
                '<div class="' + classes.container + '">' +
                    '<img src="' + config.image + '" class= ' + classes.image + '></img>' +
                    '<div class="' + classes.wrap + '">' +
                            `<div class="${ classes.title }"> ${ config.title }</div>` +/* OPT-144206 */
                            '<div class="' + classes.textContainer + '">' +
                                `<div class="${ classes.mainText }">${ config.text }` +/* OPT-144206 */
                                '<strong class="' + classes.name + '" >' +  productName + '</strong>' +  config.priceText +
                                '<strong class="' + classes.name + '">Dhs ' + productPrice + '</strong> per month' +
                                '</div>' +
                                `<a class="${ classes.goal }" href="${ config.link }">${ config.linkText } </a>` +/* OPT-144206 */
                            '</div>' +
                        `<div class="${ classes.container } ${ classes.goal }">` + /* OPT-144206 */
                        '<img src="' + config.icon + '" class= ' + classes.icon + '></img>' +
                '</div>' +
            '</div>'; /* ZEN-133580 */

        Insider.dom('body').append(outerHtml);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:element:' + variationId, selectors.close, function () {
            self.reset();
        });

        /* ZEN-133580 START */
        Insider.eventManager.once('click.cart:icon:' + variationId, selectors.icon, function () {
            Insider.dom(selectors.cartButton).click(); /* OPT-144206 */
        });

        if (!isDesktop) {
            var expandObserver = new MutationObserver(function () {
                if (Insider.dom('.sticky-product-bar-wrapper--is-visible').exists()) {
                    Insider.dom(selectors.wrapper).css('display', 'none');
                } else {
                    Insider.dom(selectors.wrapper).css('display', 'block');
                }
            });

            expandObserver.observe(Insider.dom('.js-sticky-product-bar').nodes[0], {
                childList: false,
                attributes: true,
                subtree: false
            });
        }
        /* ZEN-133580 END */

    };

    self.sendGoal = function () {
        const goalId = 772; /* OPT-144206 */

        Insider.eventManager.once('click.payment:button:' + variationId, selectors.button, function () {
            self.sendCustomGoal(goalId); /* OPT-144206 */
        });
    };

    /* ZEN-132679 START */
    self.sendCustomGoal = function (goal) {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goal, false);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };
    /* ZEN-132679 END */

    self.init();
})({});

false;
/* ZEN-124003 END */