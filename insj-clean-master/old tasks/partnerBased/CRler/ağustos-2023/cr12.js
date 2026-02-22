/* OPT-132196 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 212 : 213;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const comfortProductIds = ['8200000000545986', '8200000000546051', '8200000000542618', '8200000000546020',
        '8200000000542738', '8200000000545988', '8200000000545984', '8200000000546019', '8200000000523631',
        '8200000000531077', '8200000000510261', '8200000000545985', '8200000000525875', '8200000000545983',
        '8200000000507842', '8200000000532290', '8200000000542611', '8200000000545992', '8200000000542620',
        '8200000000542615', '8200000000542631', '8200000000542621', '8200000000542636', '8200000000542604',
        '8200000000525896', '8200000000542613', '8200000000545990', '8200000000545995', '8200000000546033',
        '8200000000542616', '8200000000510351', '8200000000545994', '8200000000542622', '8200000000545996',
        '8200000000546023', '8200000000548290', '8200000000549716', '8200000000542623', '8200000000550491',
        '8200000000546026', '8200000000543064', '8200000000542638', '8200000000547087', '8200000000542605',
        '8200000000542619', '8200000000542635', '8200000000546038', '8200000000542633', '8200000000546029',
        '8200000000545993', '8200000000542632', '8200000000542629', '8200000000546034', '8200000000542639',
        '8200000000546093', '8200000000542610', '8200000000546030', '8200000000542630', '8200000000542640',
        '8200000000542628', '8200000000545991', '8200000000542608', '8200000000543039', '8200000000542663',
        '8200000000545989', '8200000000542617', '8200000000546055', '8200000000542624', '8200000000546052',
        '8200000000548617', '8200000000546037', '8200000000550492', '8200000000542612', '8200000000542606',
        '8200000000546054', '8200000000549055', '8200000000549054', '8200000000542626', '8200000000546053',
        '8200000000546028', '8200000000542637', '8200000000546025', '8200000000549715', '8200000000542627',
        '8200000000546032', '8200000000546002'];
    const topRatedProductIds = ['8200000000523631', '8200000000531077', '8200000000545984', '8200000000545985',
        '8200000000525875', '8200000000545983', '8200000000507842', '8200000000532290', '8200000000530153',
        '8200000000535975', '8200000000542611', '8200000000545992', '8200000000542620', '8200000000542738',
        '8200000000542615', '8200000000542607', '8200000000539889', '8200000000525896', '8200000000542618',
        '8200000000545990', '8200000000535970', '8200000000542616', '8200000000510351', '8200000000542622',
        '8200000000545996', '8200000000524568', '8200000000506441', '8200000000543064', '8200000000542638',
        '8200000000547087', '8200000000542619', '8200000000545993', '8200000000519116', '8200000000542632',
        '8200000000542639', '8200000000550507', '8200000000542640', '8200000000542617', '8200000000550500',
        '8200000000549055', '8200000000491969', '8200000000485599', '8200000000491964', '8200000000485472',
        '8200000000507511', '8200000000491974', '8200000000506907', '8200000000491098', '8200000000508079',
        '8200000000485477', '8200000000485482', '8200000000507910', '8200000000522341', '8200000000528765',
        '8200000000533586', '8200000000491965', '8200000000521589', '8200000000521594', '8200000000524069',
        '8200000000530027', '8200000000528818', '8200000000532933', '8200000000531977', '8200000000550506',
        '8200000000530747', '8200000000542631', '8200000000542621', '8200000000531075', '8200000000535947',
        '8200000000542604', '8200000000490809', '8200000000490859', '8200000000531762', '8200000000531778',
        '8200000000546026', '8200000000531768', '8200000000507839', '8200000000535385', '8200000000505529',
        '8200000000535983', '8200000000535878', '8200000000536413'];
    const currentProductId = Insider.systemRules.call('getCurrentProduct').id || '';
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let isShown = false;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        badgeWrapper: `ins-custom-badge-wrapper-${ variationId }`,
        badgeText: `ins-custom-badge-text-${ variationId }`,
        positionRelative: `ins-custom-position-relative-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: '.image-container:not(.slick-cloned)',
        addToCartButton: '#add-to-bag-button',
        sizeSelector: 'app-box-selector[id*=pdp-size] button',
    });

    self.init = () => {
        if (variationId && Insider.systemRules.call('isOnProductPage') && !isShown) {
            self.setOtherBadge();
            self.setNewArrivalBadge();
        }
    };

    self.setOtherBadge = () => {
        if (topRatedProductIds.includes(currentProductId)) {
            self.checkControlGroup('Top Rated');
        } else if (comfortProductIds.includes(currentProductId)) {
            self.checkControlGroup('Comfort Style');
        }
    };

    self.checkControlGroup = (badgeText) => {
        if (!isControlGroup) {
            self.reset();
            self.buildCSS();
            self.buildBadge(badgeText);
            self.setEvents();
        }

        self.showCampaign();
    };

    self.reset = () => {
        const { style, badgeWrapper, positionRelative } = selectors;

        Insider.dom(`${ style }, ${ badgeWrapper }`).remove();
        Insider.dom(positionRelative).removeClass(classes.positionRelative);
    };

    self.buildCSS = () => {
        const { badgeWrapper, badgeText, positionRelative } = selectors;

        const customStyle =
        `${ badgeWrapper } {
            position: absolute;
            top: 0;
            background: #fff;
            border-radius: 50px;
            padding: 3px 0 2px;
            width: 7rem;
            margin: 13px 23px;
        }
        ${ positionRelative } {
            position: relative;
        }
        ${ badgeText } {
            font-family: sans-serif;
            font-size: 10px;
            font-weight: 600;
            letter-spacing: normal;
            line-height: 12.5px;
            text-align: center;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildBadge = (badgeName) => {
        const { badgeWrapper, badgeText, positionRelative, goal } = classes;

        const outerHtml =
        `<div class='${ badgeWrapper } ${ goal }'>
            <div class='${ badgeText }'>${ badgeName }</div>
        </div>`;

        Insider.dom(selectors.appendLocation).first().addClass(positionRelative).append(outerHtml);
    };

    self.setEvents = () => {
        const eventType = isDesktop ? 'click' : 'touchend';

        $(selectors.addToCartButton).on(eventType, () => {
            let isSizeSelected = false;

            Insider.dom(selectors.sizeSelector).accessNodes((node) => {
                const $sizeElement = Insider.dom(node);

                if ($sizeElement.hasClass('selected')) {
                    isSizeSelected = true;
                }
            });

            if (isSizeSelected) {
                self.sendGoal();
            }
        });
    };

    self.sendGoal = () => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, 28, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.showCampaign = () => {
        if (!isShown) {
            Insider.campaign.custom.show(variationId);

            isShown = true;
        }
    };

    self.setNewArrivalBadge = () => {
        Insider.request.get({
            url: `https://recommendationv2.api.useinsider.com/v2/new-arrivals?details=true&locale=${
                Insider.systemRules.call('getLocale') }&partnerName=${ Insider.partner.partnerId }&size=100&currency=${
                Insider.systemRules.call('getCurrency') }`,
            parse: true,
            success(response) {
                response.data.forEach((productList) => {
                    if ((productList.item_id === currentProductId)) {
                        self.checkControlGroup('New Arrival');
                    }
                });
            },
            error(error) {
                Insider.logger.log(`Request Failed: ${ error }, Camp Id: ${ variationId }`);
            }
        });
    };

    self.init();
})({});

false;
/* OPT-132196 END */