/* OPT-112930 START */
Insider.__external.CreateHighlightsSection112930 = (config) => {
    'use strict';

    const self = {};
    const { builderId, algorithm, isHidden } = config;
    /* OPT-112930 END */
    /* OPT-100203 START */
    const deviceType = Insider.browser.getPlatform();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId); /* OPT-112930 */
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const isMobile = deviceType === 'mobile';

    const country = Insider.storage.cookie.get('AKAMAI_SAA_COUNTRY_COOKIE') || 'SG';
    const locale = Insider.storage.cookie.get('AKAMAI_SAA_LOCALE_COOKIE') || 'en_UK';
    const userType = Insider.systemRules.call('isUserLoggedIn') ? 'krisflyer' : 'guest'; /* OPT-102906 */

    const oldCampaignIds = {
        web: 'c7871',
        tablet: 'c7875',
        mobile: 'c7873',
    };

    const storages = {
        /* OPT-112930 START */
        promotions: `ins-promotions-${ builderId }`,
        shownPromotions: `ins-shown-promotions-${ builderId }`,
        clickedPromotions: `ins-clicked-promotions-${ builderId }`,
        lastClicked: `ins-last-clicked-promotion-${ builderId }`,
        /* OPT-112930 END */
    };

    const storageData = Insider.storage.get(storages.promotions) || {};
    const promotionsData = storageData.promotions || [];
    const shownPromotions = [];
    const dataLayerCollection = [];
    const gaCollection = [];

    const classes = {
        style: `ins-highlights-style-${ variationId }`,
        section: `ins-highlights-${ variationId }`,
        header: `ins-highlights-header-${ variationId }`,
        container: `ins-highlights-container-${ variationId }`,
        headlinePromotion: 'ins-headline-promotion',
        singleHeadline: 'ins-single-headline-promotion',
        promotionBox: `ins-promotion-box-${ variationId }`,
        promotionImage: `ins-promotion-image-${ variationId }`,
        promotionContainer: `ins-promotion-content-container-${ variationId }`,
        promotionHeading: `ins-promotion-heading-${ variationId }`,
        promotionDescription: `ins-promotion-description-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        externalLinkIcon: `ins-external-link-icon-${ variationId }` /* OPT-125723 */
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    const partnerClasses = {
        container: 'hp-container',
    };

    const header = {
        en_UK: 'Highlights',
        zh_CN: '更多精彩',
        zh_TW: '精選內容',
        in_ID: 'Sorotan',
        ja_JP: 'ハイライト',
        ko_KR: '하이라이트',
        th_TH: 'ข้อมูลสำคัญ',
        vi_VN: 'Tiêu điểm',
        de_DE: 'Highlights',
        fr_FR: 'Zoom sur',
        it_IT: 'In evidenza',
        nl_NL: 'Uitgelicht',
        ru_RU: 'Новости и предложения',
        es_ES: 'Destacados',
        pt_BR: 'Destaques'
    };

    const lastClickedPromotion = Insider.storage.localStorage.get(storages.lastClicked) || {};
    const clickedPromotions = Insider.storage.localStorage.get(storages.clickedPromotions) || [0, 0, 0, 0, 0, 0, 0, 0];
    const promotionsTypes = [
        'Acquisition (KF/RU)',
        'Corporate',
        'Travel (Flights & Fares)',
        'Travel (Add-ons)',
        'Non-Travel (Partner Promotion - SQ Grp)',
        'Non-Travel (Partner Promotion - Others)',
        'Engagement',
        'Others',
    ];

    self.init = () => {
        if (!isHidden) {
            if (!promotionsData.length || storageData.locale !== locale || storageData.country !== country ||
                storageData.userType !== userType) { /* OPT-102906 */
                self.getPromotions();
            } else {
                self.filterPromotions(promotionsData);
            }
        }
    };

    self.getPromotions = () => {
        Insider.request.post({
            url: `${ window.location.origin }/promotionTile.form?locale=${ locale }&countryCode=${ country }`,
            success(response) {
                if (Insider.fns.isObject(response) && !Insider.fns.isEmptyArray(response.items)) {
                    self.filterPromotions(response.items);
                    self.setStorage('promotions', { promotions: response.items, locale, country, userType }); /* OPT-102906 */
                }
            },
            parse: true
        });
    };

    self.filterPromotions = (promotions, filteredContentType = '') => {
        if (algorithm === 'most click' && !!Insider.storage.localStorage.get(storages.clickedPromotions)) {
            filteredContentType = promotionsTypes[clickedPromotions.indexOf(Math.max(...clickedPromotions))];
        } else if (algorithm === 'last click') {
            filteredContentType = lastClickedPromotion.contentType || '';
        }

        const categories = [userType, '{,}', 'all'];

        const sortBy = (array, field, conditions) => {
            array.sort((first, second) => {
                const firstField = first[field].toString().toLowerCase().trim();
                const secondField = second[field].toString().toLowerCase().trim();

                if (!conditions.includes(firstField) && conditions.includes(secondField)) {
                    return 1;
                }

                if (conditions.includes(firstField) && !conditions.includes(secondField)) {
                    return -1;
                }

                return 0;
            });
        };

        promotions.forEach((promotion) => {
            if (Insider.fns.isFalsy(promotion.contentType)) {
                promotion.contentType = 'null';
            }
        });

        promotions = promotions.filter((promotion) => ['', ...categories].includes(
            (promotion.categoryList || []).toString().toLowerCase().trim())
        );

        /* OPT-127553 START */
        let currentIndex = promotions.length;
        let randomIndex;

        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;

            [promotions[currentIndex], promotions[randomIndex]] = [
                promotions[randomIndex], promotions[currentIndex]
            ];
        }
        /* OPT-127553 END */

        sortBy(promotions, 'categoryList', categories);

        filteredContentType && sortBy(promotions, 'contentType', filteredContentType.toLowerCase()); /* OPT-102906 */

        sortBy(promotions, 'priorityFlag', '1');

        promotions.forEach((promotion) => {
            if (!shownPromotions.map((data) => data.department).includes(promotion.department) ||
                ['', 'Others'].includes(promotion.department)) {
                shownPromotions.push(promotion);
            }
        });

        shownPromotions.splice(5);

        self.showHighlights();
        self.setStorage('shownPromotions', shownPromotions);
    };

    self.showHighlights = () => {
        Insider.fns.onElementLoaded('.sia-cares__heading', () => { /* OPT-112930 */
            if (!isControlGroup) {
                self.reset();
                self.buildCSS();
                self.buildHTML(shownPromotions);
                self.setEvents();
                isMobile && self.touchEvents();
            }

            self.sendImpression({
                eventType: 'impression',
                selectedGACollection: gaCollection.join('~'),
                selectedDataLayerCollection: dataLayerCollection,
            });
        }).listen();
    };

    self.setStorage = (name, value, day = 3) => {
        Insider.storage.set({
            name: storages[name],
            value,
            expires: day
        });
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }, #ins-highlights`).remove();
        //Insider.dom(`.ins-style-wrapper-${ oldCampaignIds[deviceType] }`).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const styleSheet = {
            web:
            `${ selectors.section } {
                margin-top: 35px;
                margin-bottom: 50px;
            }
            ${ selectors.header } {
                display: inline-block;
                color: #00266b;
                font-size: 26px;
                font-family: 'sigvar', Helvetica, Arial, sans-serif;
                line-height: 30px;
                border-left: 3px solid #FF9F00;
                padding-left: 10px;
                margin: 24px 0;
            }   
            ${ selectors.container } {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                gap: 20px;
            }
            ${ selectors.promotionBox } {
                display: flex;
                flex-direction: column;
                width: calc((100% / 3) - (40px / 3));
                box-shadow: 0px 2px 4px 0px rgb(0 0 0 / 6%);
                transition: all 0.15s;
                border-radius: 4px;
                position: relative;
                overflow: hidden;
            }
            ${ selectors.promotionImage } {
                width: 100%;
                height: 180px;
                background-size: cover;
                background-position: center;
            }
            ${ selectors.promotionContainer } {
                padding: 20px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            ${ selectors.promotionHeading } {
                color: #222;
                font-size: 16px;
                font-weight: 600;
                line-height: 20px;
                overflow: hidden;
            }
            ${ selectors.promotionHeading }:hover {
                color: #00266B;
            }
            ${ selectors.promotionDescription } {
                color: #222;
                font-size: 14px;
                font-weight: 400;
                line-height: 20px;
                overflow: hidden;
            }
            ${ selectors.singleHeadline } {
                min-height: 300px;
            }
            ${ selectors.headlinePromotion } {
                width: calc(100% / 3 * 2 - (20px / 3)) !important;
            }
            ${ selectors.headlinePromotion } ${ selectors.promotionImage } {
                height: 100% !important;
            }
            ${ selectors.headlinePromotion } ${ selectors.promotionContainer } {
                justify-content: flex-end;
                position: absolute;
                bottom: 0;
                min-height: 135px;
                width: 100%;
                background: linear-gradient(to top, #222 10%, transparent);
            }
            ${ selectors.headlinePromotion } ${ selectors.promotionHeading }, 
            ${ selectors.headlinePromotion } ${ selectors.promotionDescription } {
                color: #FFFFFF !important;
            }
            ${ selectors.hide } {
                display: none !important;
            }
            @media screen and (min-width: 992px) and (max-width: 1200px) {
                ${ selectors.promotionImage } {
                    height: 154px;
                }
            }
            @media screen and (max-width: 991px) {
                ${ selectors.promotionImage } {
                    height: 115px;
                }
            }
            /* OPT-125723 START */
            ${ selectors.externalLinkIcon } {
                display: inline-block;
                width: 15px;
                height: 15px;
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/link-black-1652700432.png");
                background-repeat: no-repeat;
                background-size: contain;
                background-position: center;
            }
            ${ selectors.promotionHeading }:hover ${ selectors.externalLinkIcon } {
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/link-dark-blue-1652700497.png");
            }
            ${ selectors.headlinePromotion } ${ selectors.externalLinkIcon } {
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/ic_external%20link-white%20%282%29-1652790867.png") !important;
            }
            /* OPT-125723 END */
            `,
            tablet:
            `${ selectors.section } {
                margin-top: 35px;
                margin-bottom 50px;
            }
            ${ selectors.header } {
                display: inline-block;
                color: #00266b;
                font-size: 26px;
                font-family: "sigvar", Helvetica, Arial, sans-serif;
                line-height: 30px;
                border-left: 3px solid #FF9F00;
                padding-left: 10px;
                margin: 24px 0;
            }
            ${ selectors.container } {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-between;
                gap: 20px;
            }
            ${ selectors.promotionBox } {
                display: flex;
                flex-direction: column;
                width: calc((100% / 3) - (40px / 3));
                box-shadow: 0px 2px 4px 0px rgb(0 0 0 / 6%);
                transition: all 0.15s;
                border-radius: 4px;
                position: relative;
                overflow: hidden;
            }
            ${ selectors.promotionImage } {
                width: 100%;
                height: 153px;
                background-size: cover;
                background-position: center;
            }
            ${ selectors.promotionContainer } {
                padding: 20px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            ${ selectors.promotionHeading } {
                color: #222;
                font-size: 16px;
                font-weight: 600;
                line-height: 20px;
                overflow: hidden;
            }
            ${ selectors.promotionHeading }:hover {
                color: #00266B;
            }
            ${ selectors.promotionDescription } {
                color: #222;
                font-size: 14px;
                font-weight: 400;
                line-height: 20px;
                overflow: hidden;
            }
            ${ selectors.singleHeadline } {
                min-height: 300px;
            }
            ${ selectors.headlinePromotion } {
                width: calc(100% / 3 * 2 - (20px / 3)) !important;
            }
            ${ selectors.headlinePromotion } ${ selectors.promotionImage } {
                height: 100% !important;
            }
            ${ selectors.headlinePromotion } ${ selectors.promotionContainer } {
                justify-content: flex-end;
                position: absolute;
                bottom: 0;
                min-height: 135px;
                width: 100%;
                background: linear-gradient(to top, #222 10%, transparent);
            }
            ${ selectors.headlinePromotion } ${ selectors.promotionHeading }, 
            ${ selectors.headlinePromotion } ${ selectors.promotionDescription } {
                color: #FFFFFF !important;
            }
            ${ selectors.hide } {
                display: none !important;
            }
            @media screen and (min-width: 901px) and (max-width: 1000px) {
                ${ selectors.promotionImage } {
                    height: 148px;
                }
            }
            @media screen and (min-width: 801px) and (max-width: 900px) {
                ${ selectors.promotionImage } {
                    height: 132px;
                }
            }
            @media screen and (min-width: 701px) and (max-width: 800px) {
                ${ selectors.promotionImage } {
                    height: 123px;
                }
            }
            @media screen and (max-width: 700px) {
                ${ selectors.promotionImage } {
                    height: 95px;
                }
            }
            /* OPT-125723 START */
            ${ selectors.externalLinkIcon } {
                display: inline-block;
                width: 15px;
                height: 15px;
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/link-black-1652700432.png");
                background-repeat: no-repeat;
                background-size: contain;
                background-position: center;
            }
            ${ selectors.promotionHeading }:hover ${ selectors.externalLinkIcon } {
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/link-dark-blue-1652700497.png");
            }
            ${ selectors.headlinePromotion } ${ selectors.externalLinkIcon } {
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/ic_external%20link-white%20%282%29-1652790867.png") !important;
            }
            /* OPT-125723 END */
            `,
            mobile:
            `${ selectors.section } {
                margin-top: 35px;
                margin-bottom: 50px;
                padding-right: 0;
                overflow: hidden;
            }
            ${ selectors.header } {
                display: inline-block;
                color: #00266b;
                font-size: 26px;
                font-family: 'sigvar', Helvetica, Arial, sans-serif;
                line-height: 30px;
                border-left: 3px solid #FF9F00;
                padding-left: 10px;
                margin: 24px 0;
            }
            ${ selectors.container } {
                display: flex;
                justify-content: space-between;
                margin-left: -10px;
                margin-right: -10px;
            }
            ${ selectors.promotionBox } {
                display: flex;
                flex-direction: column;
                flex-shrink: 0;
                width: calc(100% - 20px);
                max-width: 370px;
                margin: 0 10px 5px;
                box-shadow: 0px 2px 4px 0px rgb(0 0 0 / 6%);
                transition: all 0.15s;
                border-radius: 4px;
                position: relative;
                transition: all 300ms;
                overflow: hidden;
            }
            ${ selectors.promotionImage } {
                width: 100%;
                height: 48vw;
                background-size: cover;
                background-position: center;
            }
            ${ selectors.promotionContainer } {
                padding: 20px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            ${ selectors.promotionHeading } {
                color: #222;
                font-size: 16px;
                font-weight: 600;
                line-height: 20px;
                overflow: hidden;
            }
            ${ selectors.promotionHeading }:hover {
                color: #00266B;
            }
            ${ selectors.promotionDescription } {
                color: #222;
                font-size: 14px;
                font-weight: 400;
                line-height: 20px;
                overflow: hidden;
            }
            ${ selectors.hide } {
                display: none !important;
            }
            @media (orientation: landscape) {
                ${ selectors.promotionImage } {
                    height: 195px !important;
                }
            }
            /* OPT-125723 START */
            ${ selectors.externalLinkIcon } {
                display: inline-block;
                width: 15px;
                height: 15px;
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/link-black-1652700432.png");
                background-repeat: no-repeat;
                background-size: contain;
                background-position: center;
            }
            ${ selectors.promotionHeading }:hover ${ selectors.externalLinkIcon } {
                background-image: url("https://image.useinsider.com/singaporeairlines/defaultImageLibrary/link-dark-blue-1652700497.png");
            }
            /* OPT-125723 END */
            `
        };

        Insider.dom('<style>').addClass(classes.style).html(styleSheet[deviceType]).appendTo('head');
        Insider.dom(`.ins-style-wrapper-${ oldCampaignIds[deviceType] }`).addClass(classes.hide);
    };

    self.buildHTML = (promotions) => {
        const outerHTML =
        `<div id="ins-highlights">
            <div class="${ classes.section } ${ partnerClasses.container }">
                <div class="${ classes.header }">${ header[locale] }</div>
                <div class="${ classes.container }">
                    ${ self.createHighlights(promotions) }
                </div>
            </div>
        </div>`;

        Insider.dom('#experience-baseline1').before(outerHTML);
    };

    self.createHighlights = (promotions, outerHTML = '') => {
        promotions.forEach((promotion, index) => {
            const { contentType, heading, shortDesc, linkURL, imageHero } = promotion;
            const isHeadline = !isMobile && ((index === 0 && promotions.length !== 3) ||
                (index === 3 && promotions.length !== 5));
            const imageType = isHeadline ? imageHero : promotion[config.imageType]; /* OPT-112930 */
            const isExternalLink = !linkURL.includes('singaporeair.com'); /* OPT-125723 */

            outerHTML +=
            `<a class="${ classes.promotionBox } ${ isHeadline ? classes.headlinePromotion : '' }" index="${ index }" href="${ linkURL }" target="_blank">
                <div class="${ classes.promotionImage } ${ promotions.length === 1 ? classes.singleHeadline : '' }" style="background-image: url(${ imageType })"></div>
                <div class="${ classes.promotionContainer }">
                    <!--OPT-125723 START-->
                    <div class="${ classes.promotionHeading }">
                        ${ heading }
                        ${ isExternalLink ? `<div class="${ classes.externalLinkIcon }"></div>` : '' }
                    </div>
                    <!--OPT-125723 END-->
                    <div class="${ classes.promotionDescription }">${ shortDesc }</div>
                </div>
            </a>`;

            gaCollection.push(`${ !Insider.fns.isFalsy(contentType) ? `${ contentType }|` : '' }${ heading }|${ index + 1 }`);

            dataLayerCollection.push({
                id: Insider.utils.generateProductId(linkURL),
                name: heading.split(/\s+/).slice(0, 4).join(' '),
                creative: shortDesc.split(/\s+/).slice(0, 4).join(' '),
                position: `homepage - promo banner - ${ index + 1 }`
            });
        });

        return outerHTML;
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.promotion:${ variationId }`, selectors.promotionBox, (event) => {
            const selectedIndex = Number(event.currentTarget.attr('index'));
            const promotionIndex = promotionsTypes.indexOf(shownPromotions[selectedIndex].contentType);

            clickedPromotions[promotionIndex] = clickedPromotions[promotionIndex] + 1;

            self.setStorage('clickedPromotions', clickedPromotions);
            self.setStorage('lastClicked', shownPromotions[selectedIndex]);

            self.sendImpression({
                eventType: 'click',
                selectedGACollection: gaCollection[selectedIndex],
                selectedDataLayerCollection: dataLayerCollection[selectedIndex],
            });

            self.sendCustomGoal(240 + selectedIndex);
        });

        if (isMobile) {
            Insider.eventManager.once(`resize.promotions:${ variationId }`, window, () => {
                Insider.dom(selectors.promotionBox).css('transform', 'translateX(0)');

                self.touchEvents();
            });
        }
    };

    self.touchEvents = () => {
        const { promotionBox } = selectors;
        const $promotionBox = Insider.dom(promotionBox);
        const promotionBoxWidth = $promotionBox.width() + 20;

        const values = {
            slide: promotionBoxWidth,
            start: 0,
            end: -(shownPromotions.length - 1) * promotionBoxWidth
        };

        let current = 0;
        let xDown = null;
        let yDown = null;

        const handleTouchStart = (event) => {
            xDown = event.touches[0].clientX;
            yDown = event.touches[0].clientY;
        };

        const handleTouchMove = (event) => {
            if (!xDown || !yDown) {
                return;
            }

            const xUp = event.touches[0].clientX;
            const yUp = event.touches[0].clientY;

            const xDiff = xDown - xUp;
            const yDiff = yDown - yUp;

            if (Math.abs(xDiff) > Math.abs(yDiff)) {
                if (xDiff > 0) {
                    current <= values.end ? current = 0 : current -= values.slide;

                    $promotionBox.css('transform', `translateX(${ current }px)`);
                } else {
                    current >= values.start ? current = values.end : current += values.slide;

                    $promotionBox.css('transform', `translateX(${ current }px)`);
                }
            }

            xDown = null;
            yDown = null;
        };

        Insider.eventManager
            .off(`touchstart.slide:box:${ variationId }`)
            .on(`touchstart.slide:box:${ variationId }`, promotionBox, handleTouchStart);
        Insider.eventManager
            .off(`touchmove.slide:box:${ variationId }`)
            .on(`touchmove.slide:box:${ variationId }`, promotionBox, handleTouchMove);
    };

    self.sendImpression = ({ eventType, selectedGACollection, selectedDataLayerCollection }) => {
        const gaConfig = {
            impression: {
                gaAction: 'impressions',
                nonInteraction: true,
            },
            click: {
                gaAction: 'clicks',
                nonInteraction: undefined,
            }
        };

        const dataLayerConfig = {
            impression: {
                event: 'promotionView',
                eventaction: 'Promotions Impression',
                type: 'promoView'
            },
            click: {
                event: 'promotionClick',
                eventaction: 'Promotion Click',
                type: 'promoClick'
            }
        };

        const { gaAction, nonInteraction } = gaConfig[eventType.toLowerCase()];
        const { event, eventaction, type } = dataLayerConfig[eventType.toLowerCase()];

        dataLayer.push({
            event: 'gaEvent',
            gaEvent: {
                category: 'homepage highlights',
                action: `${ gaAction } - ${ Insider.fns.hasKey(lastClickedPromotion) ? algorithm : 'default' }`, /* OPT-107657 */
                label: selectedGACollection,
                value: undefined,
                nonInteraction
            }
        });

        dataLayer.push({
            event,
            eventaction,
            eventcategory: 'INSIDER',
            eventlabel: 'eCommerce',
            ecommerce: {
                [type || 'promoView']: {
                    promotions: selectedDataLayerCollection
                }
            }
        });
    };

    self.sendCustomGoal = (goalId, existence = false) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, existence); /* OPT-112930 */
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.init();
    /* OPT-100203 END */
    /* OPT-112930 START */
};

true;
/* OPT-112930 END */