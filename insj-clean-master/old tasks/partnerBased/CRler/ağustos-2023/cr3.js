/* OPT-130203 START */
((self) => {
    'use strict';

    const builderId = 119;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const listItemsConfig = [
        {
            title: 'High Protein',
            link: 'https://www.soulara.com.au/on-the-menu/regular/high-protein',
            /* OPT-132311 START */
            subCategory: false,
        }, {
            title: 'Main Meals',
            link: 'https://www.soulara.com.au/on-the-menu/regular/main-meals',
            subCategory: false,
        }, {
            title: 'Calorie Controlled',
            link: 'https://www.soulara.com.au/on-the-menu/regular/calorie-controlled',
            subCategory: false,
        }, {
            title: 'Extras',
            link: 'https://www.soulara.com.au/on-the-menu/regular/extras',
            subCategory: false,
        }, {
            title: '-Breakfasts',
            link: 'https://www.soulara.com.au/on-the-menu/regular/breakfasts',
            subCategory: true,
        }, {
            title: '-Bites',
            link: 'https://www.soulara.com.au/on-the-menu/regular/bites',
            subCategory: true,
        }, {
            title: '-Cold Pressed Juices',
            link: 'https://www.soulara.com.au/on-the-menu/regular/cold-pressed-juices',
            subCategory: true,
        }, {
            title: '-Kombuchas',
            link: 'https://www.soulara.com.au/on-the-menu/regular/kombuchas',
            subCategory: true,
            /* OPT-132311 END */
        },
    ];

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        navItem: `ins-nav-item-${ variationId }`,
        /* OPT-132311 START */
        subCategory: `ins-subcategory-${ variationId }`,
        categoryItem: `ins-custom-category-${ variationId }`,
        /* OPT-132311 END */
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerNavItem: '.nav-item:first'
    });

    self.init = () => {
        if (variationId) {
            self.setEvents(); /* OPT-132311 */
        }
    };

    self.showCampaign = () => {
        if (!isControlGroup) {
            self.reset();
            self.buildCSS();
            self.buildHtml();
            self.buildListItems();
        }
        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { style, wrapper, partnerNavItem } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(partnerNavItem).removeClass(classes.navItem);
    };

    self.buildCSS = () => {
        const { wrapper, navItem, subCategory } = selectors; /* OPT-132311 */

        const customStyle =
        `${ navItem } {
            position: relative;
            display: block;
            -webkit-transition: 0.2s;
            transition: 0.2s;
        }
        ${ navItem }:hover ${ wrapper }{
            opacity: 1;
            pointer-events: all;
        }
        ${ wrapper } {
            position: absolute;
            top: 100%;
            left: 0px;
            background-color: black;
            width: 200px;
            list-style: none;
            -webkit-padding-start: 0;
            padding: 0;
            opacity: 0;
            -webkit-transition: 0.2s;
            transition: 0.2s;
            pointer-events: none;
        }
        ${ wrapper } li {
            padding-top: 5px;
            -webkit-transition: 0.2s;
            transition: 0.2s;
            margin: 0;
            padding-left: 20px;
            width: 100%;
            /* OPT-132311 START */
            position: relative;
            z-index: 10000;
            /* OPT-132311 END */
        }
        ${ wrapper } a {
            text-decoration: none;
            color: white;
            display: inline-block;
            width: 100%;
            letter-spacing: 1px;
            text-transform: uppercase;
            line-height: 51px;
            font-size: 12px;
            font-family: "Silka", san-serif;
            font-weight: 500;
            text-align: left;
        }
        /* OPT-132311 START */
        ${ subCategory } {
            font-weight: 300 !important;
            text-transform: none !important;
            letter-spacing: 0px !important;
            line-height: 40px !important;
            position: relative;
            bottom: 10px;
        }
        /* OPT-132311 END */
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    /* OPT-132311 START */
    self.setEvents = () => {
        Insider.eventManager.once(`mouseover.button:leave:${ variationId }`, '.nav-link', () => {
            self.showCampaign();
        });
    };

    self.sendGoal = () => {
        Insider.eventManager.once(`click.dropdown:category:${ variationId }`, selectors.categoryItem, () => {
            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 95, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
            }
        });
    };
    /* OPT-132311 END */

    self.buildHtml = () => {
        const outerHtml = `<ul class="${ classes.wrapper }"></ul>`;

        Insider.dom(selectors.partnerNavItem).append(outerHtml);
    };

    self.buildListItems = () => {
        const { categoryItem, navItem, subCategory } = classes; /* OPT-132311 */

        listItemsConfig.forEach((item) => {
            const listItemHtml =
            /* OPT-132311 START */
            `<li class="${ categoryItem }">
                <a href="${ item.link }" ${ item.subCategory ? `class="${ subCategory }"` : '' }>${ item.title }</a>
            </li>`;

            self.sendGoal();
            /* OPT-132311 END */
            Insider.dom(selectors.wrapper).append(listItemHtml);
            Insider.dom(selectors.partnerNavItem).addClass(navItem);
        });
    };

    return self.init();
})({});
/* OPT-130203 END */
false;