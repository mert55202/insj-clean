/* OPT-130198 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 84 : 83;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let categoriesConfig = [];
    /* OPT-133853 START */
    const title = 'Popular Searches';
    const desiredUrlParameter = '?bid=bid_insider_[D]_[T]_top_search_auto';
    /* OPT-133853 END */

    /* OPT-135069 START */
    const config = {
        textColor: 'white',
        backgroundColor: '#0F2189',
    };
    /* OPT-135069 END */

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
            { /* OPT-135069 START */
                name: 'Handles',
                link: `https://my.misumi-ec.com/vona2/mech/M1700000000/M1722000000/${ desiredUrlParameter }`
            },
            {
                name: 'Linear Bushings',
                link: `https://my.misumi-ec.com/vona2/mech/M0100000000/M0104000000/${ desiredUrlParameter }`
            },
            {
                name: 'MISUMI Economy',
                link: `https://my.misumi-ec.com/pr/vona/economy_202308/${ desiredUrlParameter }`
            }, /* OPT-135069 END */
            {
                name: 'Bearing',
                link: `https://my.misumi-ec.com/vona2/mech/M0800000000/M0802000000/${ desiredUrlParameter }` /* OPT-133853 */
            },
            {
                name: 'Caster',
                link: `https://my.misumi-ec.com/vona2/mech/M1500000000/M1501000000/M1501130000/${ desiredUrlParameter }` /* OPT-133853 */
            },
            {
                name: 'MISUMI Economy',
                link: `https://my.misumi-ec.com/pr/vona/economy_202211/${ desiredUrlParameter }` /* OPT-133853 */
            },
            {
                name: 'Disc Coupling',
                link: `https://my.misumi-ec.com/vona2/mech/M1000000000/M1001000000/M1001090000/${ desiredUrlParameter }` /* OPT-133853 */
            },
            {
                name: 'Pulley',
                link: `https://my.misumi-ec.com/vona2/mech/M1000000000/M1002000000/M1002030000/${ desiredUrlParameter }` /* OPT-133853 */
            },
        ];

        Insider.request.get({
            url: `https://cronus.useinsider.com/api/${ Insider.partner.name }/get-searched-key-words`,
            success: (request) => {
                const categories = ((JSON.parse(request.body) || {}).data || []);

                /* OPT-135069 START */
                categories.forEach((categoryData, index) => {
                    if (index < 2) {
                        const [name, link] = categoryData.split('**');

                        categoriesConfig.every((category) => category.name !== categoryData.split('**')[0]) &&
                        categoriesConfig.push({ name, link });
                    }
                });

                if (categoriesConfig.length < 5) {
                    fallbackCategories.forEach((fallbackCategory) => {
                        categoriesConfig.every((category) => category.name !== fallbackCategory.name &&
                        categoriesConfig[categoriesConfig.length - 1].name !== fallbackCategory.name &&
                        categoriesConfig.push(fallbackCategory));
                    });
                }

                categoriesConfig = categoriesConfig.slice(0, 5);

                self.init();
                /* OPT-135069 END */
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

    /* OPT-135069 START */
    self.buildCss = () => {
        const { wrapper, categoryList, eachCategory, listHeading } = selectors;
        const { customStyle } = classes;
        const { textColor, backgroundColor } = config;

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
            background-color: ${ backgroundColor } !important;
            line-height: 15px !important;
            font-size: 12px;
            color: ${ textColor } !important;
            font-family: Arial, Helvetica, sans-serif;
            font-weight: bold;
        }
        ${ eachCategory } a {
            color: ${ textColor } !important;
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
    /* OPT-135069 END */

    self.buildHtml = () => {
        const { mobileAppendLocation, desktopAppendElement } = selectors;
        const { wrapper, categoryList, listHeading } = classes;

        const html =
        `<div class="${ wrapper }" >
            <h6 class="${ listHeading }" >${ title }</h6>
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
            category.link += desiredUrlParameter; /* OPT-133853 */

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
/* OPT-130198 END */