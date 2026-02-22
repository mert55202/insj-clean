/* OPT-153314 START */
((self) => {
    'use strict';

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(1268);
    const getLang = Insider.systemRules.call('getLang');

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        bannerText: `ins-custom-banner-text-${ variationId }`,
        joinGoal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => (
        accumulator[key] = `.${ classes[key] }`, accumulator),
    {
        appendLocation: getLang === 'en_US' ? '.flyout-menu__title:contains("Sale")' :
            '.flyout-menu__title:contains("Outlet")'
    });

    const bannerTexts = {
        es_ES: 'Ahorra hasta un 70%',
        de_DE: 'Spare bis zu 70%',
        en_GB: 'Save up to 60%',
        en_US: 'Save up to 40%'
    }[Insider.systemRules.call('getLang')] ?? '';

    self.init = () => {
        if (variationId) {
            self.reset();

            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId) && bannerTexts !== '') {
                    self.setCSS();
                    self.buildHTML();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }, ${ selectors.bannerText }`).remove();
    };

    self.setCSS = () => {
        const { style, previewWrapper, bannerText } = selectors;

        const styles =
        `${ previewWrapper } {
            width: 100%;
            height: 100%;
            padding-left: 15px;
        }
        ${ bannerText } {
            background-color: #FD7474;
            width: max-content;
            height: 100%;
            padding: 4px;
            border-radius: 5px;
            font-size: 0.75rem;
        }`;

        Insider.dom('<style>').addClass(style).html(styles).appendTo('head');
    };

    self.buildHTML = () => {
        const { previewWrapper, bannerText, joinGoal } = classes;

        const html =
        `<div class="${ previewWrapper } ${ joinGoal }">
            <p class="${ bannerText }">${ bannerTexts }</p>
        </div>`;

        Insider.dom(selectors.appendLocation).append(html);
    };

    self.init();
})({});
/* OPT-153314 END */