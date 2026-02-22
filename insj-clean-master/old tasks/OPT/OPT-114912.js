/* OPT-114912 START */
((self) => {
    'use strict';

    const websiteUrl = window.location.href.split('.');
    const location = websiteUrl[1] === 'pizzahut' ? websiteUrl[3].split('/')[0] : websiteUrl[1];
    const isMobile = Insider.browser.isMobile();
    const language = Insider.systemRules.call('getLang');
    const builderId = {
        oman: {
            en_US: isMobile ? 102 : 99,
            ar_AR: isMobile ? 101 : 100
        },
        qatar: {
            en_US: isMobile ? 88 : 85,
            ar_AR: isMobile ? 89 : 86
        },
        za: {
            en_US: isMobile ? 44 : 42,
        }
    }[location][language];

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        crust: `ins-crust-element-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.init = () => {
        //if (variationId && !Insider.campaign.isControlGroup(variationId) && isOnProductPage) {
        self.reset();
        self.setCSS();
        self.setElements();

        return true;
        //}
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }`).remove();
        Insider.dom('.model-item-des-container .border-light[_ngcontent-serverApp-c53] .crust-card').removeClass(classes.crust);
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.crust } {
            border: 2px solid #ddd !important;
            margin: 1px 3px !important;
            border-radius: 0.25rem;
        }
        ${ selectors.crust }:first-child {
            margin-top: 2px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setElements = () => {
        let partnerElements = Insider.dom('.model-item-des-container .border-light[_ngcontent-serverApp-c53] .crust-card');

        Insider.eventManager.once('DOMSubtreeModified.crust:list' + 12, '.model-item-des-container .border-light[_ngcontent-serverApp-c53]',
            Insider.fns.debounce(() => {
                //self.reset();
                partnerElements = Insider.dom('.model-item-des-container .border-light[_ngcontent-serverApp-c53] .crust-card');
                partnerElements.addClass(classes.crust);
                console.log('hey')
            }, 20));

        partnerElements.addClass(classes.crust);
    };

    return self.init();
})({});
/* OPT-114912 END */