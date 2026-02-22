/* OPT-138850 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId  =  isMobile ? 47 : 30;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const goalIds = {
        topSearchCategoryClick: 4
    };

    const classes = {
        style: `ins-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        wrapper: `ins-custom-container-${ variationId }`,
        searchWrapper: `ins-custom-search-wrapper-${ variationId }`,
        searchHeader: `ins-custom-search-header-${ variationId }`,
        searchTitle: `ins-custom-search-title-${ variationId }`,
        searchForm: `ins-custom-search-form-wrapper-${ variationId }`,
        searchFormLabel: `ins-custom-search-form-label-${ variationId }`,
        searchFormInput: `ins-custom-search-form-input-${ variationId }`,
        searchFormButton: `ins-custom-search-form-button-${ variationId }`,
        topCategoriesWrapper: `ins-custom-top-categories-wrapper-${ variationId }`,
        topCategories: `ins-custom-top-categories-${ variationId }`,
        topCategoriesTitle: `ins-custom-top-categories-title-${ variationId }`,
        topCategoriesButtonsWrapper: `ins-custom-top-categories-buttons-wrapper-${ variationId }`,
        categoryButton: `ins-custom-categories-button-${ variationId }`,
    };

    const textConfig = {
        searchHeader: 'Find It',
        searchTitle: 'Search by keyword',
        searchPlaceholder: 'Search by product name or category...',
        topSearchTitle: 'Featured Keywords'
    };

    const categories = [
        {
            text: '#Womens',
            link: 'https://au.ugg.com/categories/womens'
        },
        {
            text: '#Womens Slippers',
            link: 'https://au.ugg.com/categories/womens/footwear/slippers'
        },
        {
            text: '#Womens Boots',
            link: 'https://au.ugg.com/categories/womens/footwear/boots'
        },
        {
            text: '#Womens Platforms',
            link: 'https://au.ugg.com/categories/womens/footwear/boots/heels-and-platforms'
        },
        {
            text: '#Womens New',
            link: 'https://au.ugg.com/categories/womens/new-arrivals'
        },
        {
            text: '#Tasman',
            link: 'https://au.ugg.com/search?q=tasman'
        },
        {
            text: '#Tazz',
            link: 'https://au.ugg.com/search?q=tazz'
        },
        {
            text: '#Mini',
            link: 'https://au.ugg.com/search?q=mini'
        },
        {
            text: '#Classic',
            link: 'https://au.ugg.com/search?q=classic'
        },
        {
            text: '#Mens',
            link: 'https://au.ugg.com/categories/mens'
        },
    ];

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        productCarousel: '.wysiwym-product-listing-carousel',
        partnerVerticalGroup: '.wysiwym-group-vertical:has(.wysiwym-heading:contains(Our story))',
        /* OPT-141434 START */
        mobileAppendElement: 'ul.pb-16 .relative.border-b:last',
        menuButton: 'button.leading-none[title="Open Menu"]'
        /* OPT-141434 END */
    });

    self.init = () => {
        variationId && self.setEvents();
    };

    self.setEvents = () => {
        const { categoryButton, menuButton, wrapper } = selectors; /* OPT-141434 */
        const { topSearchCategoryClick } = goalIds;

        /* OPT-141434 START */
        const eventType = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(`click.menu:button:${ variationId }`, menuButton, () => {
            self.createCampaign();
        });

        Insider.eventManager.once(`${ eventType }.search:wrapper:${ variationId }`, wrapper, () => {
            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });
        /* OPT-141434 END */

        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.eventManager.once(`${ eventType }.category:button:${ variationId }`, categoryButton, () => { /* OPT-141434 */
                Insider.__external.sendCustomGoal(builderId, topSearchCategoryClick, true);
            });
        } else {
            Insider.logger.log(`sendCustomGoal is not a function. bID:${ builderId }`);
        }
    };

    self.createCampaign = () => {
        if (!isControlGroup) {
            self.reset();
            self.createCSS();
            self.createHTML();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.createCSS = () => {
        const { searchWrapper, searchHeader, searchFormLabel, searchFormInput, searchFormButton,
            topCategoriesWrapper, topCategories, topCategoriesTitle, topCategoriesButtonsWrapper,
            categoryButton, searchTitle } = selectors;

        const style =
        `${ searchWrapper } {
            padding: 20px 15px;
            margin: 0 auto;
            text-align: center;
        }
        ${ searchHeader } {
            font-size: 1.875rem;
            font-weight: 600;
            font-family: proxima-nova, sans-serif;
            letter-spacing: .05em;
        }
        ${ searchFormLabel }, ${ searchFormButton } span {
            border: 0;
            clip: rect(0 0 0 0);
            height: 1px;
            margin: -1px;
            overflow: hidden;
            padding: 0;
            position: absolute;
            width: 1px;
        }
        ${ searchFormInput } {
            order: none;
            border-bottom: 2px solid #000;
            width: 40%;
            font-size: 14px;
            padding: 0;
            letter-spacing: .05em;
            text-align: center;
            margin-left: 0;
            margin-top: 40px;
            font-weight: 600;
        }
        ${ searchTitle } {
            font-size: 15px;
        }
        ${ searchFormInput }:focus {
            outline: unset !important;
        }
        ${ searchFormButton } {
            padding: 12px 12px 2px;
            background: none;
            border: none;
            vertical-align: bottom;
        }
        ${ searchFormButton } svg{
            height: 30px;
            width: 30px;
        }
        ${ topCategoriesWrapper } {
            background-color: #f2f2f2;
            padding: 20px 0;
            margin-bottom: 2em;
        }
        ${ topCategories } {
            display: flex;
            -webkit-box-pack: start;
            -webkit-justify-content: flex-start;
            justify-content: flex-start;
            -webkit-box-align: center;
            -webkit-align-items: center;
            align-items: center;
            -webkit-flex-wrap: wrap;
            flex-wrap: wrap;
            font-size: 14px;
            margin: 0px auto 0;
            max-width: 775px;
            padding-left: 145px;
            position: relative;
        }
        ${ topCategoriesTitle } {
            position: absolute;
            top: 13px;
            left: 0;
        }
        ${ topCategoriesButtonsWrapper } {
            margin: -5px;
        }
        ${ categoryButton } {
            background: #000;
            border-radius: 5px;
            color: #FFF;
            width: auto;
            margin-bottom: 0;
            font-size: 14px;
            position: relative;
            padding: 9px 15px 8px;
            position: relative;
            margin: 5px;
            display: inline-block;
            letter-spacing: normal;
            text-transform: capitalize;
            text-decoration: none;
            font-weight: 400;
        }
        @media (min-width: 1200px) {
            ${ searchWrapper } {
                max-width: 1140px;  
            }
        }
        @media (min-width: 1025px) {
            ${ searchWrapper } {
                max-width: 940px;  
            }
        }
        @media (min-width: 768px) {
            ${ searchWrapper } {
                max-width: 720px;  
            }
        }
        @media (max-width: 1199px) {
            ${ topCategoriesTitle } {
                position: initial;
                text-align: center;
            }
            ${ topCategories } {
                display: inline !important;
            }
            ${ topCategoriesButtonsWrapper } {
                text-align: center;
                margin-top: 2em!important;
            }
        }
        @media only screen and (min-width: 320px) and (max-width: 1199px) {
            ${ searchFormInput } {
                margin-top: 20px;
                width: calc(100% - 70px); /* OPT-141434 */
            }
            /* OPT-141434 START */
            ${ searchFormInput }::placeholder {
                font-size: 11px;
            }
            /* OPT-141434 END */
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.createHTML = () => {
        const { wrapper, searchWrapper, searchHeader: searchHeaderClass,
            searchTitle: searchTitleClass, searchForm, searchFormLabel, searchFormInput, searchFormButton,
            topCategories, topCategoriesWrapper, topCategoriesTitle, topCategoriesButtonsWrapper } = classes;
        const { partnerVerticalGroup, mobileAppendElement } = selectors; /* OPT-141434 */
        const { searchHeader, searchTitle, searchPlaceholder, topSearchTitle } = textConfig;

        const searchHtml =
        `<div class="${ wrapper }">
            <div class="${ searchWrapper }">
                <h2 class="${ searchHeaderClass }">${ searchHeader }</h2>
                <p class="${ searchTitleClass }">${ searchTitle }</p>
                <form class="${ searchForm }" role="search" action="/search/" method="get" name="simpleSearch" novalidate="novalidate">
                    <label class="${ searchFormLabel }">Search Catalog</label>
                    <input class="${ searchFormInput }" type="text" name="q" value="" placeholder="${ searchPlaceholder }" autocomplete="off">
                    <button class="${ searchFormButton }" type="submit">
                        <span>Search</span>
                        <svg version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 52.966 52.966" style="enable-background:new 0 0 52.966 52.966;" xml:space="preserve">
                            <path d="M51.704,51.273L36.845,35.82c3.79-3.801,6.138-9.041,6.138-14.82c0-11.58-9.42-21-21-21s-21,9.42-21,21s9.42,21,21,21 c5.083,0,9.748-1.817,13.384-4.832l14.895,15.491c0.196,0.205,0.458,0.307,0.721,0.307c0.25,0,0.499-0.093,0.693-0.279 C52.074,52.304,52.086,51.671,51.704,51.273z M21.983,40c-10.477,0-19-8.523-19-19s8.523-19,19-19s19,8.523,19,19 S32.459,40,21.983,40z"></path>
                        </svg>
                    </button>
                </form>
            </div>
            <div class="${ topCategoriesWrapper }">
                <div class="${ topCategories }">
                    <p class="${ topCategoriesTitle }">${ topSearchTitle }</p>
                    <div class="${ topCategoriesButtonsWrapper }">
                        ${ self.createCategories() }
                    </div>
                </div>
            </div>
        </div>`;

        isMobile ? Insider.dom(mobileAppendElement).after(searchHtml)
            : Insider.dom(partnerVerticalGroup).before(searchHtml); /* OPT-141434 */
    };

    self.createCategories = () => categories.map((cat) =>
        `<a class="${ classes.categoryButton }" href="${ cat.link }" >${ cat.text }</a>`).join('');

    self.init();
})({});

false;
/* OPT-138850 END */