/* OPT-119786 START */
(function (self) {
    'use-strict';

    /* OPT-122039 START */
    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 183 : 182; /* OPT-127768 */
    /* OPT-122039 END */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const comfortProductIds = ['8200000000545986', '8200000000546051', '8200000000542618', '8200000000546020', '8200000000542738', '8200000000545988', '8200000000545984', '8200000000546019', '8200000000523631', '8200000000531077', '8200000000510261', '8200000000545985', '8200000000525875', '8200000000545983', '8200000000507842', '8200000000532290', '8200000000542611', '8200000000545992', '8200000000542620', '8200000000542615', '8200000000542631', '8200000000542621', '8200000000542636', '8200000000542604', '8200000000525896', '8200000000542613', '8200000000545990', '8200000000545995', '8200000000546033', '8200000000542616', '8200000000510351', '8200000000545994', '8200000000542622', '8200000000545996', '8200000000546023', '8200000000548290', '8200000000549716', '8200000000542623', '8200000000550491', '8200000000546026', '8200000000543064', '8200000000542638', '8200000000547087', '8200000000542605', '8200000000542619', '8200000000542635', '8200000000546038', '8200000000542633', '8200000000546029', '8200000000545993', '8200000000542632', '8200000000542629', '8200000000546034', '8200000000542639', '8200000000546093', '8200000000542610', '8200000000546030', '8200000000542630', '8200000000542640', '8200000000542628', '8200000000545991', '8200000000542608', '8200000000543039', '8200000000542663', '8200000000545989', '8200000000542617', '8200000000546055', '8200000000542624', '8200000000546052', '8200000000548617', '8200000000546037', '8200000000550492', '8200000000542612', '8200000000542606', '8200000000546054', '8200000000549055', '8200000000549054', '8200000000542626', '8200000000546053', '8200000000546028', '8200000000542637', '8200000000546025', '8200000000549715', '8200000000542627', '8200000000546032', '8200000000546002'];
    const topRatedProductIds = ['8200000000523631', '8200000000531077', '8200000000545984', '8200000000545985', '8200000000525875', '8200000000545983', '8200000000507842', '8200000000532290', '8200000000530153', '8200000000535975', '8200000000542611', '8200000000545992', '8200000000542620', '8200000000542738', '8200000000542615', '8200000000542607', '8200000000539889', '8200000000525896', '8200000000542618', '8200000000545990', '8200000000535970', '8200000000542616', '8200000000510351', '8200000000542622', '8200000000545996', '8200000000524568', '8200000000506441', '8200000000543064', '8200000000542638', '8200000000547087', '8200000000542619', '8200000000545993', '8200000000519116', '8200000000542632', '8200000000542639', '8200000000550507', '8200000000542640', '8200000000542617', '8200000000550500', '8200000000549055', '8200000000491969', '8200000000485599', '8200000000491964', '8200000000485472', '8200000000507511', '8200000000491974', '8200000000506907', '8200000000491098', '8200000000508079', '8200000000485477', '8200000000485482', '8200000000507910', '8200000000522341', '8200000000528765', '8200000000533586', '8200000000491965', '8200000000521589', '8200000000521594', '8200000000524069', '8200000000530027', '8200000000528818', '8200000000532933', '8200000000531977', '8200000000550506', '8200000000530747', '8200000000542631', '8200000000542621', '8200000000531075', '8200000000535947', '8200000000542604', '8200000000490809', '8200000000490859', '8200000000531762', '8200000000531778', '8200000000546026', '8200000000531768', '8200000000507839', '8200000000535385', '8200000000505529', '8200000000535983', '8200000000535878', '8200000000536413'];
    const badgedProductIds = comfortProductIds.concat(topRatedProductIds); /* OPT-132196 */
    /* const newArrivalProducts = ['8200000000532933','8200000000536420','8200000000545384','8200000000546002',
    '8200000000546003','8200000000546004','8200000000546005','8200000000546039','8200000000547578','8200000000547579',
    '8200000000547580','8200000000547582','8200000000547583','8200000000547590','8200000000547593','8200000000547594',
    '8200000000547600','8200000000547995','8200000000549712','8200000000550525','8200000000550526','8200000000550527',
    '8200000000550529','8200000000550535','8200000000550536','8200000000550538','8200000000550541','8200000000550542',
    '8200000000550557','8200000000550848','8200000000550849','8200000000550850','8200000000550851','8200000000550852',
    '8200000000550853','8200000000550854','8200000000550855','8200000000550856','8200000000550857','8200000000550858',
    '8200000000551753','8200000000551754','8200000000551755','8200000000551756','8200000000551757','8200000000551758',
    '8200000000551759','8200000000551931','8200000000551932','8200000000552298','8200000000552331','8200000000552333',
    '8200000000554706','8200000000554709','8200000000554710','8200000000554728','8200000000554729','8200000000554830',
    '8200000000555164','8200000000555165','8200000000555166','8200000000555167','8200000000555168','8200000000555169',
    '8200000000555170','8200000000555171','8200000000555172','8200000000555173','8200000000555176','8200000000555177',
    '8200000000555178','8200000000555180','8200000000555181','8200000000555182','8200000000555183','8200000000555184',
    '8200000000555305','8200000000555324','8200000000555327','8200000000555628','8200000000556544','8200000000556547',
    '8200000000556548','8200000000556551','8200000000556555','8200000000556557','8200000000557383','8200000000557385',
    '8200000000557386','8200000000557387','8200000000557412','8200000000557413','8200000000559074','8200000000559479',
    '8200000000559480','8200000000560647','8200000000560782','8200000000560783','8200000000560784','8200000000560787',
    '8200000000560788','8200000000560791','8200000000560792','8200000000560794','8200000000560795','8200000000560796',
    '8200000000560797','8200000000560798','8200000000560801','8200000000560818','8200000000560824','8200000000563837',
    '8200000000564120','8200000000564121','8200000000553112','8200000000554692','8200000000554694','8200000000555419',
    '8200000000554695','8200000000554699','8200000000554705','8200000000554711','8200000000554712','8200000000556543',
    '8200000000554716','8200000000554717','8200000000554718','8200000000554719','8200000000559211','8200000000555305',
    '8200000000559074','8200000000553160','8200000000553161','8200000000553162','8200000000559344','8200000000559345',
    '8200000000559351','8200000000559352','8200000000553290', '8200000000554708']; OPT-127768 */

    const classes = {
        badgeWrapper: `ins-badge-wrapper-${ variationId }`,
        badgeText: `ins-badge-text-${ variationId }`,
        makeRelative: `ins-make-relative-${ variationId }`,
        style: `ins-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {
        productBox: '.product-tile', /* OPT-127768 */
        /* OPT-132196 START */
        addToCartButton: '#add-to-bag-button',
        sizeSelector: 'app-box-selector[id*=pdp-size] button',
        /* OPT-132196 */
    });

    self.init = () => {
        if (variationId && Insider.systemRules.call('isOnCategoryPage')) { /* OPT-122039 */
            if (!isControlGroup) {
                self.reset();
                self.addCss();
                self.sendGoal();
            }

            Insider.dom('.product-tile').nodes.forEach((productBox) => {
                const product = Insider.dom(productBox);
                const badgeText = self.getProductBadgeText(product);

                if (badgeText) {
                    !isControlGroup && self.addBadge(product, badgeText);

                    Insider.__external.isCampaignShown119786 = true;
                }
            });

            if (Insider.__external.isCampaignShown119786) {
                Insider.campaign.custom.show(variationId);
            }
        }

        /* OPT-132196 START */
        self.setNewArrivalsBadge();
        self.setEvents();
        /* OPT-132196 END */
    };

    self.reset = () => {
        const { badgeWrapper, style } = selectors;

        Insider.dom(style).remove();
        Insider.dom(badgeWrapper).remove();
    };

    /* OPT-127768 START */
    self.setNewArrivalsBadge = function () {
        Insider.request.get({
            url: `https://recommendationv2.api.useinsider.com/v2/new-arrivals?details=true&locale=${
                Insider.systemRules.call('getLocale') }&partnerName=${ Insider.partner.partnerId }&size=100&currency=${
                Insider.systemRules.call('getCurrency') }`,
            parse: true,
            success(response) {
                response.data.forEach(function (productList) {
                    badgedProductIds.push(productList.item_id); /* OPT-132196 */

                    const id = productList.image_url.match(/\/([^/]+)\?\$pdp\$/)[1];

                    Insider.dom(selectors.productBox).accessNodes((current) => {
                        const $product = Insider.dom(current);

                        if (($product.find('picture img').attr('src') || '').includes(id)) {
                            /* OPT-132196 START */
                            if (!isControlGroup) {
                                self.addBadge($product, 'New Arrival');
                            }
                            /* OPT-132196 END */

                            Insider.campaign.custom.show(variationId);
                        }
                    });
                });
            },
            error(error) {
                Insider.logger.log(`ES6 flag endpoint failed! Error message: ${ error }`);
            }
        });
    };
    /* OPT-127768 END */

    self.addCss = () => {
        const { badgeWrapper, badgeText, makeRelative } = selectors;
        const { style } = classes;

        const css =
        `${ badgeWrapper } {
            /* ZEN-110095 START */
            position: absolute; /* OPT-127768 */
            margin-top: 13px; 
            /* ZEN-110095 END */
            /* OPT-122039 START */
            top: ${ isMobile ? '52.5%;' : '50px !important' }; /* OPT-127768 */
            left: 23px;
            border-radius: 50px;
            background: #F0F0F0;
            font-size: 10px;
            padding-bottom: 2px;
            padding-top: 3px;
            font-weight: 600;
            /* OPT-122039 END */
            color: black;
            width: 7rem;
        }
        ${ badgeText } {
            text-align: center;
            font-family: sans-serif;
        }
        ${ makeRelative } {
            position: relative !important;
        }
        /* OPT-122039 START */
        @media screen and (min-width: 1200px) and (max-width: 1280px) {
            ${ badgeWrapper } {
                left: 30px !important;
                top: 45.5vw;
            }
        }
        @media screen and (min-width: 1280px) and (max-width: 1590px){
            ${ badgeWrapper } { 
                top: 25.1vw;
            }
        }
        @media screen and (max-width: 765px) and (orientation:landscape) {
            ${ badgeWrapper } { 
                top: 68%;
            }
        }
        @media screen and (min-width: 765px) and (max-width: 1000px) and (orientation:landscape) {
            ${ badgeWrapper } { 
                top: 64%;
            }
        }`;
        /* OPT-122039 END */

        Insider.dom('head').append(`<style class='${ style }'>${ css }</style>`);
    };

    self.sendGoal = () => {
        /* OPT-122039 START */
        const eventName = isMobile ? 'touchend' : 'mousedown';

        Insider.eventManager.once(`${ eventName }.ins:send:badge:goal:${ variationId }`, '.product-tile', (event) => {
        /* OPT-122039 END */
            const badge = Insider.dom(event.currentTarget).find(selectors.badgeText).text().trim();

            let goalId = 0;

            if (badge === 'New Arrival') {
                goalId = 4;
            } else if (badge === 'Comfort Style') {
                goalId = 5;
            } else if (badge === 'Top Rated') {
                goalId = 6;
            }

            self.sendCustomGoal(goalId); /* OPT-132196 */
        });
    };

    /* OPT-132196 START */
    self.sendCustomGoal = (goalId) => {
        if (goalId && Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };
    /* OPT-132196 END */

    self.getProductBadgeText = (product) => {
        const productId = product.attr('id').split('-').pop();
        let badgeName = '';

        /* OPT-127768 START */
        /* if (newArrivalProducts.indexOf(productId) > -1) {
            badgeName = 'New Arrival';
        } else */
        /* OPT-127768 END */

        if (topRatedProductIds.indexOf(productId) > -1) {
            badgeName = 'Top Rated';
        } else if (comfortProductIds.indexOf(productId) > -1) {
            badgeName = 'Comfort Style';
        }

        return badgeName;
    };

    self.addBadge = function (product, badgeName) {
        const html =
        `<div class='${ classes.badgeWrapper }'>
            <div class='${ classes.badgeText }'>${ badgeName }</div>
        </div>`;

        product.addClass(classes.makeRelative);
        product.find('.product-tile--link').after(html);
    };

    /* OPT-132196 START */
    self.setEvents = () => {
        const eventType = !isMobile ? 'click' : 'touchend';
        const { addToCartButton, sizeSelector } = selectors;

        $(addToCartButton).on(eventType, () => {
            let isSizeSelected = false;

            if (Insider.systemRules.call('isOnProductPage')) {
                let currentProductId = Insider.systemRules.call('getCurrentProduct').id || '';

                if (Insider.fns.hasParameter('activeColor')) {
                    currentProductId = currentProductId.slice(0, -3);
                }

                if (badgedProductIds.includes(currentProductId)) {
                    Insider.dom(sizeSelector).accessNodes((node) => {
                        const $sizeElement = Insider.dom(node);

                        if ($sizeElement.hasClass('selected')) {
                            isSizeSelected = true;
                        }
                    });

                    if (isSizeSelected || !Insider.dom(sizeSelector).exists()) {
                        self.sendCustomGoal(29);
                    }
                }
            }
        });
    };
    /* OPT-132196 END */

    self.init();
})({});

false;
/* OPT-119786 END */