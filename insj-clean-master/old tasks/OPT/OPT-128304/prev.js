/* OPT-116098 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const isMobile = Insider.browser.isMobile();
    const builderId = isDesktop ? 121 : ( isMobile ? 122 : 123);
    const variationId = Insider.campaign.userSegment.segments[builderId];
    const isControlGroup = Insider.campaign.isControlGroup(variationId); /* OPT-128304 */

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-button-container-${ variationId }`,
        banner: `ins-custom-banner-${ variationId }`,
        text: `ins-custom-banner-text-${ variationId }`,
        style: `ins-custom-banner-style-${ variationId }`,
        sizeSelector: `ins-size-selector-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce(function (accumulator, nextItem) {
        accumulator[nextItem] = `.${ classes[nextItem] }`;

        return accumulator;
    }, {});

    const tempStorageName = `ins-last-purchased-product-size-temp-${ variationId }`;
    const storageName = `ins-last-purchased-product-size-${ variationId }`;
    const bannerText = 'We\'ve selected your most recently purchased size';
    let productSize = Insider.storage.localStorage.get(storageName) || -1;

    const partnerSelectors = {
        sizeWrapper: '.size-selected-container',
        sizeSelector: `.size-button:not(.unselectable):contains("${ productSize }"):first`
    };

    self.init = () => {
        self.reset();
        self.checkProductSize();

        if (Insider.systemRules.call('isOnProductPage') && Insider.dom(partnerSelectors.sizeSelector).exists()) {
            self.setEvents();
            /* OPT-128304 START */
            if(!isControlGroup) {
                setTimeout(function () {
                    self.buildHtml();
                    self.buildCss();
                }, 2500);
            }
            /* OPT-128304 END */
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.wrapper }, ${ selectors.style }`).remove();
    };

    self.checkProductSize = () => {
        if (Insider.fns.hasParameter('Sites-review-asia-Site') || Insider.fns.hasParameter('/cart')) { /* OPT-128304 */
            productSize = Insider.dom('.mini-cart-attributes .attribute[data-attribute="size"]:first .value') /* OPT-128304 */
                .text().replace(/(\r\n|\n|\r)/gm, '');

            self.setStorage(tempStorageName, productSize);

            self.checkCartUpdates(); /* OPT-128304 */
        }

        if (Insider.systemRules.call('isOnAfterPaymentPage') && Insider.storage.localStorage.get(tempStorageName)) {
            productSize = Insider.storage.localStorage.get(tempStorageName);

            self.setStorage(storageName, productSize);
            Insider.storage.localStorage.remove(tempStorageName);
        }
    };

    self.setStorage = (storageNameSet, storageValueSet) => {
        Insider.storage.localStorage.set({
            name: storageNameSet,
            value: storageValueSet,
            expires: 30
        });
    };

    /* OPT-128304 START */
    self.checkCartUpdates = () => {
        Insider.eventManager.once(`cart:amount:update.${ variationId }`, Insider.fns.debounce(() => {
            productSize = Insider.dom('.mini-cart-attributes .attribute[data-attribute="size"]:first .value') /* OPT-128304 */
                .text().replace(/(\r\n|\n|\r)/gm, '');

            self.setStorage(tempStorageName, productSize);
        }, 100));
    };
    /* OPT-128304 END */

    self.setEvents = () => {
        !isControlGroup && Insider.dom(partnerSelectors.sizeSelector).click(); /* OPT-128304 */

        Insider.campaign.custom.show(variationId);
    };

    self.buildHtml = () => {
        const { wrapper, goal, container, banner, text } = classes;

        const html =
        `<div class="${ wrapper } ${ goal }"> 
            <div class="${ container }"> 
                <div class="${ banner }"> 
                    <p class="${ text }" >${ bannerText }</p> 
                </div>  
            </div>  
        </div>`;

        Insider.dom(partnerSelectors.sizeWrapper).append(html);
    };

    self.buildCss = () => {
        const { banner, text } = selectors;

        const style =
        `${ banner } { 
            background: #E6E6E6;  
            width: max-content;  
        }${ text } { 
            color: #333333;  
            padding: 8px 8px;  
            margin: 9px 0;  
            font-family: Montserrat, Georgia, sans-serif;  
            font-style: inherit;  
            font-size: ${ (isDesktop ? '10px' : '10px') };  
            font-weight: 500;  
            line-height: 1.7em;  
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.init();
})({});

false;
/* OPT-116098 END */