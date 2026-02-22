/* OPT-142350 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 326 : 327;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const badgeUrl = 'https://image.useinsider.com/trescoracoes/defaultImageLibrary/blackFriday-1699876033.png';
    let isOnProductPage = false;

    const productList = new Set(['12151000', '12151001', '20038953', '20038955', '20038960', '20038961', '20038964',
        '20038966', '20038972', '20038976', '20039139', '20039168', '20039258', '20039289', '20039329', '20039354',
        '20039024', '20039035', '20039036', '20039037', '20039042', '20039043', '20039045', '20039047', '20039055',
        '20039143', '20039145', '20039147', '20039158', '20039159', '20039161', '20039162', '20039163', '20039164',
        '20039169', '20039173', '20039174', '20039176', '20039179', '20039192', '20039193', '20039196', '20039197',
        '20039260', '20039263', '20039266', '20039271', '20039272', '20039274', '20039275', '20039278', '20039286',
        '20039300', '20039305', '20039306', '20039311', '20039312', '20039313', '20039314', '20039318', '20039328',
        '20039330', '20039331', '20039332', '20039333', '20039335', '20039336', '20039350', '20039352', '20039353',
        '20039355', '20039367', '20039371', '20039375', '20039381', '20039388', '20039412', '20039417', '20039418',
        '20039558', '20039559', '20039560', '20039561', '20039594', '20039605', '20039606', '20039607', '20039608',
        '20039627', '20039653', '20039659', '20039677', '20039758', '20039759', '20039760', '20039761', '20039805',
        '20039894', '20039895', '20039896', '20039921', '20039922', '20039935', '20040023', '20040024', '20040025',
        '20040124', '20040125', '20040257', '20040521', '20040524', '20040525', '20040526', '20040594', '20040595',
        '20040621', '20040646', '20040649', '20040665', '20040672', '20040673', '20040674', '20040677', '20040683',
        '20040743', '20040744', '20040745', '20040746', '20040747', '20040748', '20040749', '20040767', '20040769',
        '20040773', '20040827', '20040828', '20040829', '20040831', '20040832', '20040833', '20040834', '20040839',
        '20040967', '20040975', '20040976', '20041028', '20041029', '20041030', '20041032', '20041033', '20041060',
        '20041107', '20041118', '20041119', '20041135', '20041147', '20041154', '20041155', '20041156', '20041157',
        '20041222', '20041313', '20041314', '20041315', '20041391', '20041392', '20041393', '20041401', '20041402',
        '20041404', '20041413', '20041414', '20041415', '20041526', '20041557', '20041559', '20041561', '20041570',
        '20047052', '20047499', '20047541', '20039270', '20039419', '20039609', '20039893', '20040046', '20040614',
        '20040694', '20040771', '20040840', '20041082', '20041219', '20041403', '20041571']);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        badge: `ins-custom-badge-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        specialProduct: `ins-special-product-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        pdpBadgeLocation: '.react-multi-carousel-list',
        allPageRecommender: 'h2:contains(Conheça nossos cafés especiais)',
        allPageProductBox: 'a[data-testid="product-link"]:visible'
    });

    self.init = () => {
        if (variationId) {
            if (self.checkSpecialProduct()) {
                if (!isControlGroup) {
                    self.reset();
                    self.buildCSS();
                    self.setBadges(self.buildHTML());
                }

                return true;
            }
        }

        return false;
    };

    self.checkSpecialProduct = () => {
        const { pdpBadgeLocation, allPageRecommender, allPageProductBox } = selectors;
        const { specialProduct } = classes;
        let hasSpecialProduct = false;

        if (productList.has(Insider.fns.parseURL().rawHref.split('-').pop().split('/')[0])) {
            hasSpecialProduct = true;
            isOnProductPage = true;

            !isControlGroup && Insider.dom(pdpBadgeLocation).addClass(specialProduct);
        }

        Insider.dom(allPageRecommender).parent().find(allPageProductBox).accessNodes((node) => {
            if (productList.has((node.href || '').split('-').pop().split('/')[0])) {
                hasSpecialProduct = true;

                !isControlGroup && Insider.dom(node).addClass(specialProduct);
            }
        });

        Insider.eventManager.once(`orientationchange.landscape:mode:${ variationId }`, window, () => {
            setTimeout(() => {
                self.init();
            }, 1000);
        });

        return hasSpecialProduct;
    };

    self.setBadges = (outerHtml) => {
        const { specialProduct } = classes;
        const { wrapper, specialProduct: specialProductSelector } = selectors;

        Insider.dom(specialProductSelector).accessNodes((node) => {
            const productBox = Insider.dom(node);

            productBox.find(wrapper).remove();

            productBox.append(outerHtml).removeClass(specialProduct);
        });
    };

    self.buildHTML = () => {
        const { wrapper, goal, badge } = classes;

        const outerHtml = `
        <a class="${ wrapper } ${ goal }">
            <img class="${ badge }" src="${ badgeUrl }">
        </a>`;

        return outerHtml;
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { badge, relative } = selectors;

        const customStyle =
        `${ badge } {
            position: absolute;
            top: ${ isOnProductPage ? '10px;' : '45px;' }
            right: 5px;
            width: 100px !important;
            z-index: 99;
        }
        ${ relative } {
            position: relative;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    return self.init();
})({});
/* OPT-142350 END */