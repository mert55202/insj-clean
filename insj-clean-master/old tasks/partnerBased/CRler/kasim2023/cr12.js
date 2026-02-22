/* OPT-139898 START */
Insider.__external.DisplayTopSearchCategories139898 = (config) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const { builderId } = config;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const siteLanguage = Insider.systemRules.call('getLang');
    const mainURL = `https://www.laprairie.com/${ siteLanguage.toLowerCase().replace('_', '-') }`;
    const htmlMaterials = config.categoryInformation;
    const goalIds = {
        'gift-guide': 120,
        'cleansers-toners': 126,
        'foundation': 125,
        'eye-care': 123,
        'face-creams-oils': 127,
        'face-serums': 122,
    };

    const classes = {
        categoryNavigation: `ins-category-navigation-${ variationId }`,
        slickTrack: `ins-slick-track-${ variationId }`,
        categoryTabContainer: `ins-category-tab-container-${ variationId }`,
        categoryTitle: `ins-category-title-${ variationId }`,
        topCategoriesTitle: `ins-top-categories-title-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        changeTitleColor: `ins-title-color-${ variationId }`,
        join: `sp-custom-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce( (accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {});

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.manipulateElement();
                self.setCSS();
                self.buildHTML();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.categoryNavigation }, ${ selectors.style }`).remove();
    };

    self.manipulateElement = () => {
        Insider.dom(isMobile ? '.tiles-nav.tab-navigation:first' : '.discover-tile__title').addClass(classes.hide);
        Insider.dom('.tab-navigation__title').addClass(classes.changeTitleColor);
    };

    self.setCSS = () => {
        const { topCategoriesTitle, categoryNavigation } = selectors;

        const styleText = `
        ${ selectors.categoryNavigation } {
            display: flex;
            overflow: scroll;
            -ms-overflow-style: none;
            scrollbar-width: none;
            align-items: center;
            height: 60px;
            margin-top: ${ isMobile ? '70px;' : '30px;' }
            padding: 0 1.25rem;
        ${ !isMobile ? 'position: relative; margin-bottom: 35px; justify-content: center;' : '' }
        }
        ${ selectors.categoryNavigation }::-webkit-scrollbar {
            display: none;
        }
        ${ selectors.slickTrack } {
            display: flex;
            gap: .55rem;
        }
        ${ selectors.topCategoriesTitle } {
            padding-top: 6px;
            margin-right: .75rem;
            font-family: LaPrairie, sans-serif;
            font-size: 1rem;
            color: #4b4b4b;
            font-weight: bold;
            white-space: nowrap;
        }
        ${ selectors.categoryTabContainer } {
            white-space: nowrap;
            background: #4b4b4b;
            transition: all .3s ease-out;
            font-weight: bold;
            padding: ${ isMobile ? '3px 18px;' : '3px 16px;' }
        }
        ${ selectors.categoryTitle } {
            font-size: .875rem;
            line-height: 1.75rem;
            text-transform: uppercase;
            color: #ffffff;
            text-decoration: none;
        }
        ${ selectors.hide } {
            display: none;
        }
        @media screen and (min-width: 1365px) {
            ${ selectors.categoryNavigation } {
                margin-top: 2.25vw;
                ${ !isMobile ? 'margin-bottom: 1vw;' : '' }
            }
        }
        @media screen and (min-width: 1920px) {
            ${ selectors.categoryNavigation } {
                margin-top: 2.5vw;
                ${ !isMobile ? 'margin-bottom: .8vw;' : '' }
            }
        }
        ${ selectors.changeTitleColor } {
            color: #4b4b4b;
        }
        ${ selectors.categoryTitle }:hover {
            color: white !important;
        }
        /* OPT-142322 START */
        @media screen and (max-width: 1100px) {
            ${ topCategoriesTitle } {
                color: black;
                text-align: center;
            }
            ${ categoryNavigation } {
                margin-top: 25px;
            }
        }`;
        /* OPT-142322 END */

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const $appendLocation = Insider.dom('.page-filters');
        /* OPT-142322 START */
        const { topCategoriesTitle, categoryNavigation, join, slickTrack } = classes;
        const { topCategoriesText } = htmlMaterials;
        /* OPT-142322 END */
        let categoriesHtml = '';

        Object.entries(htmlMaterials.categoryNamesAndParameters).forEach((categoryNameAndParameter) => {
            categoriesHtml += `
                <div class="${ classes.categoryTabContainer }">
                    <a href="${ mainURL }${ categoryNameAndParameter[1] }" class="${ classes.categoryTitle }">
                        ${ categoryNameAndParameter[0] }
                    </a>
                </div>`;
        });

        /* OPT-142322 START */
        const htmlText = `
        <div class="${ join }">
            ${ isMobile ? `<div class="${ topCategoriesTitle }">${ topCategoriesText }</div>` : '' }
            <div class="${ categoryNavigation }">
                <div class="${ slickTrack }">
                    ${ !isMobile ? `<div class="${ topCategoriesTitle }">${ topCategoriesText }:</div>` : '' }
                    ${ categoriesHtml }
                </div>
            </div>
        </div>`;
        /* OPT-142322 END */

        $appendLocation.before(htmlText);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.top:search:category:${ variationId }`, selectors.categoryTabContainer,
            function (event) {
                const $target = Insider.dom(event.currentTarget).find('a');
                const href = $target.attr('href');
                const ending = href.split('/').pop();

                if (goalIds[ending]) {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, goalIds[ending], true);
                    } else {
                        Insider.logger.log('sendCustomGoal is not a function');
                    }

                }
            });
    };

    self.init();
};

true;
/* OPT-139898 END */