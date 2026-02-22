/* OPT-144114 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 64 : 63;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const changeBadgeVariationId =  isMobile ? 'c28' : 'c26';

    const goalIds = {
        topSearchCategoryClick: 4,
        startCheckout: 5,
        closegoal: 6
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hidden: `ins-hidden-${ variationId }`,
        changedText: `ins-changed-text-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        container: `ins-custom-container-${ variationId }`,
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
        closeButton: `ins-close-button-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        signUpBadge: '.font-semibold.underline',
        checkoutBadge: '.leading-tight',
        checkoutButton: '.btn.btn-link'
    });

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

    const textConfig = {
        searchHeader: 'Find your UGG',
        searchTitle: 'Your style vibe',
        searchPlaceholder: 'Search by product name or category...',
        topSearchTitle: 'Featured Keywords',
        checkOutText: 'You forgot to checkout',
        searchText: 'Search'
    };

    self.init = () => {
        if (variationId) {
            if (!isMobile) {
                Insider.utils.onExitIntended(Insider.campaign.get(variationId), () => {
                    self.showCampaign();
                });
            } else {
                Insider.utils.onFastScroll(() => {
                    self.showCampaign();
                });
            }

            Insider.dom(selectors.checkoutButton).parent().addClass(classes.goal);
            self.customGoal();
        }
    };

    self.showCampaign = () => {
        self.reset();
        self.setEvents();

        if (!Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();

            variationId === changeBadgeVariationId ? self.changeBadge() : self.createHTML();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { container, style, signUpBadge, checkoutBadge, checkoutButton } = selectors;
        const { changedText, hidden, goal } = classes;

        Insider.dom(`${ container }, ${ style }`).remove();
        Insider.dom(signUpBadge).parent().removeClass(hidden);
        Insider.dom(checkoutBadge).removeClass(changedText);
        Insider.dom(checkoutButton).removeClass(goal);
    };

    self.customGoal = () => {
        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.check:out:button:${ variationId }`,
            selectors.checkoutButton, () => {
                Insider.utils.opt.sendCustomGoal(builderId, goalIds.startCheckout, true);
            });
    };

    self.buildCSS = () => {
        const { searchWrapper, searchHeader, searchFormLabel, searchFormInput, searchFormButton,
            topCategoriesWrapper, topCategories, topCategoriesTitle, topCategoriesButtonsWrapper,
            categoryButton, searchTitle, hidden, container, closeButton } = selectors;

        const css =
        `${ hidden } {
            display: none !important;
        }
        ${ container } {
            position: fixed;
            z-index: 9999999;
            background: white;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            min-width: 370px;
        }
        ${ closeButton }{
            position: fixed;
            right: 11px;
            width: 19px;
            height: 22px;
            cursor:pointer;
        }
        ${ searchWrapper } {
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
            left: 5px;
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
        @media (max-width: 767px) {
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
        @media only screen and (min-width: 320px) and (max-width: 479px) {
            ${ searchFormInput } {
                margin-top: 20px;
                width: calc(100% - 90px);
            }
        }
        @media only screen and (min-width: 480px) {
            ${ searchFormInput } {
                margin-left: 54px;
            }
        }
        @media only screen and (min-width: 728px) {
            ${ container } {
                width:700px;
                height300px
            }
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(css).appendTo('body');
    };

    self.setEvents = () => {
        const { categoryButton, closeButton } = selectors;
        const { topSearchCategoryClick, closegoal } = goalIds;

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.category:button:${ variationId }`,
            categoryButton, () => {
                Insider.utils.opt.sendCustomGoal(builderId, topSearchCategoryClick, true);
            });

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.close:button:${ variationId }`,
            closeButton, () => {
                Insider.utils.opt.sendCustomGoal(builderId, closegoal, true);

                self.reset();
            });
    };

    self.changeBadge = () => {
        const { signUpBadge, checkoutBadge } = selectors;
        const { hidden, changedText } = classes;

        Insider.dom(signUpBadge).parent().addClass(hidden);
        Insider.dom(checkoutBadge).text(textConfig.checkOutText).addClass(changedText);
    };

    self.createHTML = () => {
        const { container, goal, searchWrapper, searchHeader: searchHeaderClass,
            searchTitle: searchTitleClass, searchForm, searchFormLabel, searchFormInput, searchFormButton,
            topCategories, topCategoriesWrapper, topCategoriesTitle, topCategoriesButtonsWrapper, closeButton } = classes;
        const { searchHeader, searchTitle, searchPlaceholder, topSearchTitle, searchText } = textConfig;

        const searchHtml =
        `<div class="${ container } ${ goal }">
            <div class="${ searchWrapper }">
                <div class="${ closeButton }">x</div>
                <h2 class="${ searchHeaderClass }">${ searchHeader }</h2>
                <p class="${ searchTitleClass }">${ searchTitle }</p>
                <form class="${ searchForm }" role="search" action="/search/" method="get" name="simpleSearch" novalidate="novalidate">
                    <label class="${ searchFormLabel }">Search Catalog</label>
                    <input class="${ searchFormInput }" type="text" name="q" value="" placeholder="${ searchPlaceholder }" autocomplete="off">
                    <button class="${ searchFormButton }" type="submit">
                        <span>${ searchText }</span>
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

        Insider.dom(selectors.signUpBadge).parent().after(searchHtml);
    };

    self.createCategories = () => categories.map((category) =>
        `<a class="${ classes.categoryButton }" href="${ category.link }" >${ category.text }</a>`).join('');

    self.init();
})({});
/* OPT-144114 END */