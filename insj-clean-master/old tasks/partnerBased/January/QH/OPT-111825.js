/* QH-111825 START */
((self) => {
    'use strict';

    const builderId = 196;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        container: `ins-coupon-information-container-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.container }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.container }
            padding: 10px !important;
            background-color: #0094aa;
            color: white !important;
            border-radius: 5px;
            margin-left: 20px;
            margin-top: 15px;
            text-decoration: none;
            width: 160px;
        }
        ${ selectors.container }:hover {
            background-color: #0094aa !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const config = {
            buttonUrl: 'https://www.aljfinans.com.tr/duyurular',
            buttonText: 'Tüm kampanyaları incele'
        };
        const htmlText =
        `<a href="${ config.buttonUrl }" class=" ${ classes.container }">${ config.buttonText }</a>`;

        Insider.dom('.sp-custom-c87 li.col-sm-4:nth-child(2) > ul').after(htmlText);
    };

    self.init();
})({});

true;
/* QH-111825 END */