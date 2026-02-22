/* OPT-127635 START */
Insider.__external.changeRecommendProduct = (builderId, productText) => {
    'use strict';

    const self = {};
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const config = {
        image: 'https://image.useinsider.com/tylko/defaultImageLibrary/Bez-nazwy-1%201-1667553470.png',
        text: productText,
        redirectUrl: '/referral-program/'
    };

    const classes = {
        clone: `ins-clone-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        style: `ins-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    const partnerSelector = {
        firstRecommend: 'li a.text-offblack-700.mb-12:first',
        menuButton: 'ul.container-cstm-fluid button:first'
    };
    const $firstRecommendClone = Insider.dom(partnerSelector.firstRecommend).clone();

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.changeClone();
            self.appendClone();
        }
    };

    self.reset = () => {
        const { style, clone, hide } = selectors;

        Insider.dom(`${ style }, ${ clone }`).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.changeClone = () => {
        const { redirectUrl, image, text } = config;

        $firstRecommendClone.attr('href', redirectUrl).addClass(classes.clone);
        $firstRecommendClone.find('picture > source').attr('srcset', image);
        $firstRecommendClone.find('picture > img').attr('src', image);
        $firstRecommendClone.find('h5').text(text);
    };

    self.appendClone = () => {
        const { firstRecommend, menuButton } = partnerSelector;

        Insider.eventManager.once(`click.menu:button:${ variationId }`, menuButton, () => {
            Insider.dom(firstRecommend).after($firstRecommendClone);

            Insider.dom(firstRecommend).addClass(classes.hide);
        });
    };

    self.init();
};

Insider.dom('li a.text-offblack-700.mb-12:first').exists();
/* OPT-127635 END */