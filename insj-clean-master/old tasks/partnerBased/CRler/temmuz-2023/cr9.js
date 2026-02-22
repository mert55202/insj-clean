/* OPT-127417 START */
((self) => {
    'use strict';

    let lastScrollTop = 0;
    let bannerHeight = 0;
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1264 : 1265;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const currentLang =  Insider.systemRules.call('getLang');
    const locale = currentLang  === 'ro_RO' ? 'ro-RO/RO' : 'en-US/RO';
    const mainURL = `https://www.lcwaikiki.ro/${ locale }`;
    const storageName = `ins-last-selected-filter-${ variationId }`;
    const lastSelectedFilter = Insider.storage.localStorage.get(storageName);
    let activeFilterCount = 0;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        activeClass: `ins-custom-active-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        itemContainer: `ins-custom-item-container-${ variationId }`,
        item: `ins-custom-item-${ variationId }`,
        imageContainer: `ins-custom-image-container-${ variationId }`,
        title: `ins-custom-title-${ variationId }`,
        subtitle: `ins-custom-sub-title-${ variationId }`,
        border: `ins-custom-border-${ variationId }`,
        stickyWrapper: `ins-custom-sticky-wrapper-${ variationId }`,
        stickyContainer: `ins-custom-sticky-container-${ variationId }`,
        stickyItemContainer: `ins-custom-sticky-item-container-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((accumulator, nextItem) => {
        accumulator[nextItem] = `.${ classes[nextItem] }`;

        return accumulator;
    }, {
        partnerHeader: isDesktop ? '.header' : '#header__container',
        partnerBreadcrumb: '.lcw-breadcrumb'
    });

    const bannerConfig = {
        women: [
            {
                subtitle: {
                    ro_RO: 'Super Skinny',
                    en_US: 'Super Skinny'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=32306`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20167-1684829082.png',
                goalId: 33
            },
            {
                subtitle: {
                    ro_RO: 'Skinny',
                    en_US: 'Skinny'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=32305`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20166-1684829293.png',
                goalId: 34
            },
            {
                subtitle: {
                    ro_RO: 'Drept',
                    en_US: 'Straight'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=32292`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20168-1684829314.png',
                goalId: 35
            },
            {
                subtitle: {
                    ro_RO: 'MOM FIT',
                    en_US: 'MOM FIT'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=32300`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20173-1684829331.png',
                goalId: 36
            },
            {
                subtitle: {
                    ro_RO: 'Wideleg',
                    en_US: 'Wideleg'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=35847`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20173%20%281%29-1684829349.png',
                goalId: 37
            },
            {
                subtitle: {
                    ro_RO: 'Evazati Spanioli',
                    en_US: 'Flare'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=32295`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20171-1684829379.png',
                goalId: 38
            },
            {
                subtitle: {
                    ro_RO: 'Slouchy',
                    en_US: 'Slouchy'
                },
                link: `${ mainURL }/category/women/jeans-c65?LastFilter=m_974&m_974=35878`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/image%20172-1684829405.png',
                goalId: 39
            }
        ],
        men: [
            {
                subtitle: {
                    ro_RO: 'Carrot',
                    en_US: 'Carrot'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=35882`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28105%29-1684765743.png',
                goalId: 40
            },
            {
                subtitle: {
                    ro_RO: 'Slim',
                    en_US: 'Slim'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=35841`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28109%29-1684765804.png',
                goalId: 41
            },
            {
                subtitle: {
                    ro_RO: 'Skinny',
                    en_US: 'Skinny'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=32305`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28102%29-1684765602.png',
                goalId: 42
            },
            {
                subtitle: {
                    ro_RO: 'Super Skinny',
                    en_US: 'Super Skinny'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=32306`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28108%29-1684765842.png',
                goalId: 43
            },
            {
                subtitle: {
                    ro_RO: 'Regular',
                    en_US: 'Regular'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=35879`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28103%29-1684765878.png',
                goalId: 44
            },
            {
                subtitle: {
                    ro_RO: 'Relax',
                    en_US: 'Relax'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=35880`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28106%29-1684765908.png',
                goalId: 45
            },
            {
                subtitle: {
                    ro_RO: 'Larg',
                    en_US: 'Loose'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=32287`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28104%29-1684765950.png',
                goalId: 46
            },
            {
                subtitle: {
                    ro_RO: 'Regular Fit',
                    en_US: 'Regular Fit'
                },
                link: `${ mainURL }/category/men/jeans-c22?LastFilter=m_974&m_974=35879`,
                image: 'https://image.useinsider.com/lcwaikikiru/defaultImageLibrary/MicrosoftTeams-image%20%28107%29-1684765982.png',
                goalId: 47
            }
        ]
    };

    const currentGender = Object.keys(bannerConfig).find((gender) => Insider.fns.hasParameter(`${ gender }`));

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.buildStickyBanner();
            self.setEvents();
            self.listenFilterUpdates();

            !isDesktop && self.setSelectedFilter();
        }
    };

    self.reset = () => {
        const { stickyWrapper, wrapper, style } = selectors;

        Insider.dom(`${ stickyWrapper }, ${ wrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const {
            wrapper, activeClass, container, itemContainer, item, subtitle,
            stickyWrapper, stickyContainer, stickyItemContainer, hide, border, imageContainer
        } = selectors;

        const style =
        `${ wrapper } {
            width: 100%;
        }
        ${ activeClass } ${ imageContainer } {
            border: 2px solid #1F49B6;
        }
        ${ activeClass } ${ subtitle } {
            color: #1F49B6;
            font-weight: 700;
        }
        ${ container } {
            margin: auto;
            padding: 24px 35px 0;
        }
        ${ itemContainer } {
            display: flex;
            gap: 8px;
            justify-content: center;
            position: relative;
        }
        ${ imageContainer } {
            border-radius: 10px;
            position: relative;
            overflow: hidden;
        }
        ${ imageContainer } img {
            border-radius: 8px;
            width: 100%;
        }
        ${ item } {
            width: 171.96px;
        }
        ${ item } a {
            text-decoration: none !important;
        }
        ${ border } {
            border-bottom: 1px solid #CFD2D3;
            max-width: 1500px;
            margin: 15px auto;
            width: calc(100% - 60px);
        }
        ${ subtitle } {
            font-family: 'Open Sans';
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 22px;
            text-align: center;
            text-transform: uppercase;
            color: #302E2B;
            margin: 5px 0;
        }
        ${ stickyWrapper } {
            border-bottom: 1px solid #cfd2d37d;
            padding: 0 25px;
        }
        ${ stickyContainer } {
            overflow-x: auto;
        }
        ${ stickyItemContainer } {
            display: flex;
            gap: 5px;
            width: max-content;
        }
        ${ stickyItemContainer } ${ item } {
            width: max-content;
            padding: 12px 7px;
        }
        ${ stickyWrapper } img {
            display: none !important;
        }
        ${ stickyWrapper } ${ activeClass } ${ imageContainer } {
            border: unset !important;
        }
        ${ stickyWrapper } ${ activeClass } ${ subtitle } {
            color: #302E2B;
            font-weight: 700;
            font-size: 14px;
        }
        ${ hide } {
            display: none !important;
        }
        @media screen and (max-width: 1500px) {
            ${ item } {
                width: calc(90vw / ${ bannerConfig[currentGender].length })
            }
            ${ subtitle } {
                font-size: 14px;
            }
        }
        @media screen and (max-width: 900px) {
            ${ subtitle } {
                font-size: 12px;
                line-height: 16px;
            }
            ${ container } {
                overflow-x: scroll;
                padding: 25px 15px;
            }
            ${ itemContainer } {
                width: max-content;
            }
            ${ item } {
                width: 125px;
            }
            ${ border } {
                margin: 0px auto;
                width: calc(100% - 15px);
            }
            ${ stickyWrapper } {
                padding: unset !important;
            }
            ${ stickyWrapper } ${ subtitle } {
                color: #7E858B;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, itemContainer, border } = classes;

        const bannerHTML =
        `<div class="${ wrapper }">
            <div class="${ container }">
                <ul class="${ itemContainer }">
                    ${ self.setInnerHTML() }
                </ul>
            </div>
            <div class="${ border }"></div>
        </div>`;

        Insider.dom(selectors.partnerBreadcrumb).after(bannerHTML);
    };

    self.setInnerHTML = () => {
        const { item, subtitle, imageContainer } = classes;

        let innerHTML = '';

        bannerConfig[currentGender].forEach((content) => {
            const activeFilter = self.setActiveFilter(content);

            innerHTML +=
            `<li class="${ item } ${ activeFilter }">
                <a href="${ content.link }" data-goal-id="${ content.goalId }">
                    <div class="${ imageContainer }">
                        <img src="${ content.image }">
                    </div>
                    <div class="${ subtitle }">${ content.subtitle[currentLang] }</div>
                </a>
            </li>`;
        });

        return innerHTML;
    };

    self.setActiveFilter = (content) => {
        if (activeFilterCount === 0 && window.location.href.includes(content.link) &&
            (content.subtitle[currentLang] === lastSelectedFilter || !lastSelectedFilter)) {
            activeFilterCount++;

            return classes.activeClass;
        }

        return '';
    };

    self.buildStickyBanner = () => {
        const { stickyWrapper, stickyContainer, stickyItemContainer, hide } = classes;

        const stickyHTML =
        `<div class="${ stickyWrapper } ${ hide }">
            <div class="${ stickyContainer }">
                <ul class="${ stickyItemContainer }">
                    ${ self.setInnerHTML() }
                </ul>
            </div>
        </div>`;

        Insider.dom(selectors.partnerHeader).append(stickyHTML);
    };

    self.setEvents = () => {
        const { wrapper, item } = selectors;

        bannerHeight = ((Insider.dom(wrapper).offset() || {}).top || 0) + Insider.dom(wrapper).height();

        Insider.eventManager.once(`scroll.page:${ variationId }`, window,
            Insider.fns.throttle(() => {
                self.setStickyBanner();
            }, 150)
        );

        Insider.eventManager.once(`click.filters:${ variationId }`, `${ item } a`, function () {
            const clickedFilter = Insider.dom(this);

            self.setStorage(clickedFilter.text().trim());
            self.sendCustomGoal(Number(clickedFilter.attr('data-goal-id')));

            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });
    };

    self.setStickyBanner = () => {
        const nowScrollTop = window.scrollY;
        const isScrollDown = nowScrollTop > lastScrollTop;

        if (nowScrollTop <= bannerHeight) {
            Insider.dom(selectors.stickyWrapper).addClass(classes.hide);
        } else if (isScrollDown) {
            self.setSelectedFilter();

            setTimeout(() => {
                Insider.dom(selectors.stickyWrapper).removeClass(classes.hide);
            }, 200);
        } else {
            Insider.dom(selectors.stickyWrapper).addClass(classes.hide);
        }

        lastScrollTop = nowScrollTop;
    };

    self.setStorage = (clickedFilter) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: clickedFilter,
            expires: 30
        });
    };

    self.sendCustomGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not found.');
        }
    };

    self.setSelectedFilter = () => {
        if (Insider.dom(selectors.activeClass).exists()) {
            Insider.dom(selectors.container).nodes[0].scrollLeft =
                Insider.dom(selectors.activeClass, selectors.container).nodes[0].offsetLeft;

            Insider.dom(selectors.stickyContainer).nodes[0].scrollLeft =
                Insider.dom(selectors.activeClass, selectors.stickyContainer).nodes[0].offsetLeft;
        }
    };

    self.listenFilterUpdates = () => {
        if (Insider.fns.isFunction(Insider.__external.xhrListener)) {
            Insider.__external.xhrListener((url) => {
                if (url.indexOf('ajax/Category/CategoryPageAjax') > -1) {
                    setTimeout(() => {
                        Insider.storage.localStorage.remove(storageName);

                        self.init();
                    }, 1000);
                }
            });
        } else {
            Insider.logger.log('Insider.__external.xhrListener not found');
        }
    };

    self.init();
})({});

true;
/* OPT-127417 END */