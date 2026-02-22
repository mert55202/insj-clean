/* OPT-116678 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 5228 : 5229;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const pageUrl = window.location.href;
    const partnerSelectors = {
        appendLocation: '.category__sub',
        fiterContainer: '.category__sub--column',
        filterBar: '.category__sub--column .category__sub',
        sizeFilters: '[data-filter-content="integration_BedenKodu"] .list__filters__check-item input'
    };

    const campaignShownURLs = {
        kadin: [
            'https://www.desa.com.tr/kadin-ayakkabi/',
            'https://www.desa.com.tr/kadin-babet/',
            'https://www.desa.com.tr/kadin-loafer/',
            'https://www.desa.com.tr/kadin-spor-ayakkabi/',
            'https://www.desa.com.tr/kadin-bot/',
            'https://www.desa.com.tr/cizme/',
            'https://www.desa.com.tr/kadin-stiletto/',
            'https://www.desa.com.tr/kadin-abiye/',
            'https://www.desa.com.tr/kadin-gunluk-ayakkabi/',
            'https://www.desa.com.tr/kadin-klasik-ayakkabi/',
            'https://www.desa.com.tr/kadin-topuklu-bot/',
            'https://www.desa.com.tr/dolgu-topuk/',
            'https://www.desa.com.tr/kadin-postal/',
            'https://www.desa.com.tr/kadin-comfort/',
            'https://www.desa.com.tr/kadin-terlik/',
            'https://www.desa.com.tr/sandalet/',
            'https://www.desa.com.tr/kadin-ayakkabi/'
        ],
        erkek: [
            'https://www.desa.com.tr/erkek-ayakkabi/',
            'https://www.desa.com.tr/erkek-loafer/',
            'https://www.desa.com.tr/erkek-klasik-ayakkabi/',
            'https://www.desa.com.tr/erkek-bot/',
            'https://www.desa.com.tr/erkek-spor-ayakkabi/',
            'https://www.desa.com.tr/erkek-gunluk-ayakkabi/',
            'https://www.desa.com.tr/erkek-postal/',
            'https://www.desa.com.tr/erkek-terlik/',
            'https://www.desa.com.tr/erkek-sandalet/',
            'https://www.desa.com.tr/erkek-comfort/',
            'https://www.desa.com.tr/erkek-ayakkabi/'
        ]
    };

    let campaignURL = '';

    const gender = Object.keys(campaignShownURLs).find((genders) => {
        campaignURL = campaignShownURLs[genders].find((url) => pageUrl.includes(url));

        return campaignURL;
    });

    const classes = {
        buttonWrapper: `ins-button-wrapper-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        gapChanging: `ins-gap-changing-${ variationId }`,
        widthChanging: `ins-width-changing-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (!isControlGroup) {
            self.reset();
            self.setCSS();
            self.getFilters();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        Insider.dom(`${ selectors.buttonWrapper }, ${ selectors.style }`).remove();

        Insider.dom(partnerSelectors.fiterContainer).removeClass(classes.widthChanging);
        Insider.dom(partnerSelectors.filterBar).removeClass(classes.gapChanging);
    };

    self.setCSS = () => {
        const { gapChanging, widthChanging } = selectors;
        const style =
        `${ gapChanging } {
            gap: 8px !important;
        }
        ${ widthChanging } {
            width: 100% !important;
        }`;

        Insider.dom(partnerSelectors.fiterContainer).addClass(classes.widthChanging);
        Insider.dom(partnerSelectors.filterBar).addClass(classes.gapChanging);

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.getFilters = () => {
        const productSize = {};
        const sizeInterval = {
            kadin: [36, 40],
            erkek: [40, 46]
        }[gender];

        Insider.dom(partnerSelectors.sizeFilters).accessNodes((element) => {
            const sizeFilter = Insider.dom(element).attr('value');

            if (Number(sizeFilter) >= sizeInterval[0] && Number(sizeFilter) <= sizeInterval[1]) {
                productSize[sizeFilter] = Insider.dom(element).parent().hasClass('selected');
            }
        });

        self.buildHTML(productSize);
    };

    self.buildHTML = (productSize) => {
        const searchParameter = pageUrl.slice(-1) === '/' ? '?' : '&';
        const { buttonWrapper, join } = classes;
        let HTML = '';

        Object.keys(productSize).forEach((size) => {
            HTML +=
            `<li class="${ buttonWrapper } ${ join } ${ productSize[size] ? 'active' : '' }">
                <a href="${ pageUrl }${ searchParameter }attributes_integration_BedenKodu=${ size }" data-name="">
                    ${ size }
                </a>
            </li>`;
        });

        Insider.dom(partnerSelectors.appendLocation).append(HTML);
    };

    variationId && !!gender && Insider.fns.onElementLoaded(partnerSelectors.sizeFilters, self.init).listen();
})({});

false;
/* OPT-116678 END */