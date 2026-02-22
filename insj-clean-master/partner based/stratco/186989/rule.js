/* OPT-186989 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1071 : 1076;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const getQuoteGoalId = 53;
    const storageName = `ins-clicked-get-quote-button-${ variationId }`;
    const productIndexArray = [];

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        productLinks: '.product-teaser__title-link:first',
        productCard: '.layout-flow__item',
        productTitle: '.product-teaser__title',
        ctaButton: '.link-button-primary',
        getQuoteButton: `.sp-custom-${ variationId }-1.link-button-primary:contains("Get a Quote")`
    });

    const config = {
        productSkuArray: [
            'AUS_CGM825',
            'CGI-Pre-Curving',
            'CGI-Spring-Curving',
            'AUS_CGI',
            'Hiland-Tray-Roofing',
            'Interlock-Cladding',
            'AUS_M22',
            'AUS_M33',
            'AUS_MXR',
            'AUS_PRO',
            'AUS_SSP',
            'AUS_SUP'
        ],
        image: 'https://web-image.useinsider.com/stratco/defaultImageLibrary/29ee1c5c-35bf-4f07-8ceb-eb9c279dbbc4-1742554118.png'
    };

    self.init = () => {
        if ((variationId &&
            Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId)
            && Insider.systemRules.call('isOnCategoryPage') && self.checkProductSkuArray()) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvent();
            }

            return true;
        }

        self.checkGetQuoteFormSubmit();
    };

    self.checkProductSkuArray = () => {
        const { productCard, productLinks } = selectors;
        const { productSkuArray } = config;
        let hasMatchingSku = false;

        Insider.dom(productCard).each((index, element) => {
            const $productLink = Insider.dom(element).find(productLinks);
            const dataSku = $productLink.attr('data-sku');
            const dataParentCode = $productLink.attr('data-parentcode');

            if (dataSku && Insider.fns.has(productSkuArray, dataSku)) {
                if (dataParentCode) {
                    if (dataParentCode === dataSku) {
                        hasMatchingSku = true;
                        productIndexArray.push(index);
                    }
                } else {
                    hasMatchingSku = true;
                    productIndexArray.push(index);
                }
            }
        });

        return hasMatchingSku;
    };

    self.reset = () => {
        const { style, wrapper, goal } = selectors;

        Insider.dom(goal).removeClass(classes.goal);
        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, image } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            top: 0;
            left: 0;
            width: 100%;
        }
        ${ image } {
            width: 100%;
            height: 100%;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal } = classes;
        const { productCard, productTitle, ctaButton } = selectors;
        const { image } = config;

        const outerHTML =
        `<div class="${ wrapper } ${ goal }">
            <img src="${ image }">
        </div>`;

        productIndexArray.forEach((index) => {
            const $productTitle = Insider.dom(`${ productCard } ${ productTitle }:eq(${ index })`);

            $productTitle.closest(productCard).find(ctaButton).addClass(goal);
            $productTitle.before(outerHTML);
        });
    };

    self.setEvent = () => {
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.get:quote:button:${ variationId }`,
            selectors.getQuoteButton, () => {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: Insider.dateHelper.addDay(365)
                });
            });
    };

    self.checkGetQuoteFormSubmit = () => {
        if (Insider.storage.localStorage.get(storageName) &&
            Insider.fns.parseURL().pathname === '/forms/thank-you/Quote/') {
            Insider.utils.opt.sendCustomGoal(builderId, getQuoteGoalId, true);
        }
    };

    return self.init();
})({});
/* OPT-186989 END */