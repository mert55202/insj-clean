/* OPT-176399 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 104 : 59;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const categoryConfig = [
        {
            name: 'Erkek Saat',
            url: 'https://www.konyalisaat.com.tr/erkek-saatleri'
        },
        {
            name: 'Kadın Saat',
            url: 'https://www.konyalisaat.com.tr/kadin-saatleri'
        },
        {
            name: 'Unisex Saat',
            url: 'https://www.konyalisaat.com.tr/unisex-saatler'
        },
        {
            name: 'Çocuk Saat ',
            url: 'https://www.konyalisaat.com.tr/cocuk-saatleri'
        },
    ];

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        category: `ins-custom-category-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: `.ins-preview-wrapper-${ variationId } .ins-facet-item:contains(Kategoriler) .ins-facet-item-list-groups`,
        listItem: `.ins-preview-wrapper-${ variationId } .ins-facet-item:contains(Kategoriler) .ins-facet-item-list`,
        brand: `.ins-preview-wrapper-${ variationId } [data-ins-facet-style="list"]:eq(1)`,
        searchInput: '#insider-search-input'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.showCampaign();
            }

            return true;
        }
    };

    self.showCampaign = () => {
        setTimeout(() => {
            self.reset();
            self.buildCSS();
            self.setCategories();
            self.setEvents();

        }, 500);
    };

    self.reset = () => {
        const { style, category, hide } = selectors;

        Insider.dom(`${ style }, ${ category }`).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const { category, hide } = selectors;

        const customStyle =
        `${ category } {
            font-family: Switzer-Light;
            color: rgb(39, 33, 23);
            font-size: 15px;
            min-height: 32px;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setCategories = () => {
        const { listItem, brand } = selectors;
        const { hide } = classes;

        Insider.fns.onElementLoaded(listItem, () => {
            Insider.dom(listItem).addClass(hide);
            Insider.dom(brand).addClass(hide);

            self.buildHtml();
        }).listen();

    };

    self.buildHtml = () => {
        const { appendLocation } = selectors;

        Insider.fns.onElementLoaded(appendLocation, ($appendLocation) => {
            categoryConfig.forEach((category) => {
                const { url, name } = category;
                const outerHtml = `
                    <div class="${ classes.category }">
                        <a href="${ url }">${ name }</a>
                    </div>`;

                $appendLocation.append(outerHtml);
            });
        }).listen();
    };

    self.setEvents = () => {
        const { searchInput } = selectors;

        Insider.eventManager.once(`click.search:input:${ variationId }`, searchInput, () => {
            self.showCampaign();
        });
    };

    return self.init();
})({});
/* OPT-176399 END */