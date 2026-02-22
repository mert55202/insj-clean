/* OPT-211197 START */
((self) => {
    'use strict';

    const getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };
    const builderId = getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = [
        { text: 'ELBİSE', link: 'https://www.twist.com.tr/elbise-modelleri' },
        { text: 'PANTOLON', link: 'https://www.twist.com.tr/kadin-pantolon-modelleri' },
        { text: 'MONT & KABAN', link: 'https://www.twist.com.tr/dis-giyim' },
        { text: 'TRİKO & KAZAK', link: 'https://www.twist.com.tr/kadin-triko-kazak' },
        { text: 'GÖMLEK', link: 'https://www.twist.com.tr/kadin-gomlek-modelleri' }
    ];

    const classes = {
        style: `ins-style-${ variationId }`,
        hidden: `ins-hidden-${ variationId }`,
        linkWrapper: `ins-facet-links-${ variationId }`,
        linkItem: `ins-facet-link-item-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        faceItems: '#wrap-facets-items-1672754070083',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId ?? 0).hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            Insider.fns.onElementLoaded(selectors.faceItems, () => {
                self.reset();
                self.buildCSS();
                self.hideFaceItems();
                self.buildHTML();
            }).listen();

            return true;
        }

    };

    self.reset = () => {
        const { style, linkWrapper, hidden } = selectors;

        Insider.dom(`${ style }, ${ linkWrapper }`).remove();
        Insider.dom(hidden).removeClass(classes.hidden);
    };

    self.buildCSS = () => {
        const { hidden, linkItem, linkWrapper } = selectors;

        const customStyle =
        `${ hidden } {
            display: none !important;
        }
        ${ linkWrapper } {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 12px;
            width: 100%;
        }
        ${ linkWrapper } ${ linkItem } a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 8px 12px;
            text-decoration: none;
            font-size: 16px;
            font-family: Insider-Roboto, sans-serif;
            font-weight: 400;
            line-height: 18.4px;
            color: #000000A1 !important;
        }
        @media (max-width: 1200px) {
            ${ linkWrapper } ${ linkItem } a {
                display: flex !important;
                color: #ffffff !important;
                justify-content: center;
                align-items: center;
            }
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideFaceItems = () => {
        Insider.dom(selectors.faceItems).addClass(classes.hidden);
    };

    self.buildHTML = () => {
        const { linkWrapper, linkItem } = classes;
        const $lastFaceItem = Insider.dom(selectors.faceItems).last();

        if ($lastFaceItem.exists()) {
            const outerHtml = `<div class="${ linkWrapper }">${ config.map(({ text, link }) => (
                `<div class="${ linkItem }"><a href="${ link }">${ text }</a></div>`
            )).join('') }</div>`;

            Insider.dom(outerHtml).insertAfter($lastFaceItem);
        }
    };

    return self.init();
})({});
/* OPT-211197 END */