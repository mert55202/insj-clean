/* OPT-113426 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 84 : 83;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let categoriesConfig = [];

    const classes = {
        wrapper: `ins-main-wrapper-${ variationId }`,
        listHeading: `ins-category-list-heading-${ variationId }`,
        categoryList: `ins-category-list-${ variationId }`,
        eachCategory: `ins-each-category-${ variationId }`,
        customStyle: `ins-custom-style-${ variationId }`,
        joinGoal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        desktopAppendElement: '.Header_searchBoxWrapper__XY8ID',
        mobileAppendLocation: Insider.dom('.SpecSearchHeader_categoryName__j_j0l').exists() ?
            '.SpecSearchHeader_categoryName__j_j0l' : '.Layout_main__paxbS > div:first'
    });

    self.setCategoryConfig = () => {
        const fallbackCategories = [
            {
                name: 'Bearing',
                link: 'https://my.misumi-ec.com/vona2/mech/M0800000000/M0802000000/?bid=bid_insider_%5BD%5D_%5BT%5D_es_top_search_bearing'
            },
            {
                name: 'Caster',
                link: 'https://my.misumi-ec.com/vona2/mech/M1500000000/M1501000000/M1501130000/?bid=bid_insider_%5BD%5D_%5BT%5D_es_top_search_casters'
            },
            {
                name: 'MISUMI Economy',
                link: 'https://my.misumi-ec.com/pr/vona/economy_202211/?bid=bid_insider_%5BD%5D_%5BT%5D_es_top_search_es'
            },
            {
                name: 'Disc Coupling',
                link: 'https://my.misumi-ec.com/vona2/mech/M1000000000/M1001000000/M1001090000/?bid=bid_insider_%5BD%5D_%5BT%5D_es_top_search_disc'
            },
            {
                name: 'Pulley',
                link: 'https://my.misumi-ec.com/vona2/mech/M1000000000/M1002000000/M1002030000/?bid=bid_insider_%5BD%5D_%5BT%5D_es_top_search_pulley'
            },
        ];

        Insider.request.get({
            url: `https://cronus.useinsider.com/api/${ Insider.partner.name }/get-searched-key-words`,
            success: (request) => {
                const categories = ((JSON.parse(request.body) || {}).data || []);

                categories.forEach((categoryData) => {
                    const [name, link] = categoryData.split('**');

                    categoriesConfig.every((category) => category.name !== categoryData.split('**')[0]) &&
                        categoriesConfig.push({ name, link });
                });

                if (categoriesConfig.length < 5) {
                    fallbackCategories.forEach((fallbackCategory) => {
                        categoriesConfig.every((category) => category.name !== fallbackCategory.name &&
                            categoriesConfig.push(fallbackCategory));
                    });
                }

                categoriesConfig = categoriesConfig.slice(0, 5);

                self.init();
            }
        });
    };

    self.init = () => {
        if (categoriesConfig.length >= 5 && variationId) {
            if (!isControlGroup) {
                self.reset();
                self.buildCss();
                self.buildHtml();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { customStyle, wrapper } = selectors;

        Insider.dom(`${ wrapper }, ${ customStyle }`).remove();
    };

    self.buildCss = () => {
        const { wrapper, categoryList, eachCategory, listHeading } = selectors;
        const { customStyle } = classes;

        const styleTag =
        `${ wrapper } {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            margin-top: 10px;
            gap: 10px;
            position: relative;
            left: 244px;
        }
        ${ categoryList } {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        ${ listHeading } {
            font-size: 15px;
        }
        ${ eachCategory } {
            padding: 3px 18px 3px 18px;
            border-radius: 1000px;
            background-color: rgb(255, 204, 0);
            line-height: 15px !important;
            font-size: 12px;
            color: rgb(15, 33, 139) !important;
            font-family: Arial, Helvetica, sans-serif;
            font-weight: bold;
        }
        ${ eachCategory } a {
            color: black !important;
            text-decoration: none !important;
        }
        @media only screen and (max-width: 600px) {
            ${ wrapper } {
                max-width: 100vw;
                flex-direction: column;
                left: 0;
            }
            ${ categoryList } {
                flex-wrap: wrap;
                margin-bottom: 10px;
            }
        }
        @media only screen and (max-width: 1000px) and (orientation: landscape) {
            ${ wrapper } {
                max-width: 100vw;
                flex-direction: column;
                left: 0;
            }
            ${ categoryList } {
                flex-wrap: wrap;
                margin-bottom: 10px;
            }
        }`;

        Insider.dom('<style>').addClass(customStyle).html(styleTag).appendTo('head');
    };

    self.buildHtml = () => {
        const { mobileAppendLocation, desktopAppendElement } = selectors;
        const { wrapper, categoryList, listHeading } = classes;

        const html =
        `<div class="${ wrapper }" >
            <h6 class="${ listHeading }" >Popular Searches</h6>
            <ul class="${ categoryList }" >
                ${ self.putCategoryList() }
            </ul>
        </div>`;

        isMobile ? Insider.dom(mobileAppendLocation).before(html) : Insider.dom(desktopAppendElement).after(html);
    };

    self.putCategoryList = () => {
        let categoryList = '';
        const { eachCategory, joinGoal } = classes;

        categoriesConfig.forEach((category) => {
            categoryList = `${ categoryList }
            <li class="${ eachCategory } ${ joinGoal }" >
                <a href="${ category.link }" >
                    ${ category.name }
                </a>
            </li>`;
        });

        return categoryList;
    };

    self.setCategoryConfig();
})({});

false;
/* OPT-113426 END */