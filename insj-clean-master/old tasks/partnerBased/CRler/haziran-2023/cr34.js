/* OPT-111463 START */
((self) => {
    'use strict';

    const builderId = 89;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isReturningUser = (Insider.storage.localStorage.get('ins-userDateV') || []).length > 1;
    const storageName = `ins-categories-info-${ variationId }`;
    let countDownInterval = '';

    /* OPT-120581 START */
    const categoriesInfo = Insider.storage.localStorage.get(storageName) || [
        { href: 'house-dan-land', goalId: 33, title: 'Home & Land' },
        { href: 'knockdown-rebuild', goalId: 34, title: 'Knockdown Rebuild' },
        { href: 'dual-occupancy', goalId: 32, title: 'Dual Occupancy & Duplex' },
        { href: 'townhome-builders', goalId: 35, title: 'Townhomes' }
    ];
    /* OPT-120581 END */

    self.init = () => {
        const willBeVisibleCategory = self.getWillBeVisibleCategory();

        if (Insider.systemRules.call('isOnMainPage') && isReturningUser && willBeVisibleCategory) {
            if (!Insider.campaign.userSegment.isControlGroup(variationId)) {
                self.reset();
                self.buildHTML(willBeVisibleCategory);
                self.buildCss(); /* OPT-120581 */
            }

            Insider.campaign.custom.show(variationId);
        } else {
            self.trackCategories();
            self.setEvents();
            self.trackGoals(willBeVisibleCategory);
        }
    };

    self.getWillBeVisibleCategory = () => categoriesInfo.find((categoryInfo) =>
        (categoryInfo.isLastVisited && categoryInfo.countDown >= 90));

    self.reset = () => {
        Insider.dom(`sp-custom-${ variationId }-1`).remove();
    };

    self.buildHTML = (willBeVisibleCategory) => {
        const title = willBeVisibleCategory.title; /* OPT-120581 */

        const HTML =
        `<li class="menu-item menu-item--l1 sp-custom-${ variationId }-1">
            <a href="/${ willBeVisibleCategory.href }">${ title }</a>
        </li>`;

        Insider.dom('nav.nav ul').append(HTML);
    };

    /* OPT-120581 START */
    self.buildCss = () => {
        Insider.dom('.main-header__nav ul .menu-item--l1').addClass('ins-add-css'); 

        const style =
        /* OPT-117897 START */
      `@media (max-width: 1310px) {
        .ins-add-css {
            margin-left: 0 !important;
          }
        }`;

        Insider.dom('<style>').addClass('ins-style').html(style).appendTo('head');
    };
    /* OPT-120581 END */

    self.trackCategories = () => {
        const foundCategoryOnThePage =
            (categoriesInfo.find((categoryInfo) => window.location.href.indexOf(categoryInfo.href) > -1) || {}).href;

        if (foundCategoryOnThePage) {
            const foundCategoryInfo = categoriesInfo.find((category) => category.href === foundCategoryOnThePage) || {};
            let countDown = foundCategoryInfo.countDown || 0;

            clearInterval(countDownInterval);

            countDownInterval = setInterval(() => {
                countDown++;

                if (countDown >= 90) {
                    foundCategoryInfo.isLastVisited = true;

                    clearInterval(countDownInterval);

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: categoriesInfo.map((categoryInfo) => {
                            if (categoryInfo.href === foundCategoryOnThePage) {
                                foundCategoryInfo.countDown = countDown;

                                return foundCategoryInfo;
                            }

                            return Object.assign(categoryInfo, { isLastVisited: false });
                        })
                    });
                } else {
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: categoriesInfo.map((categoryInfo) => {
                            if (categoryInfo.href === foundCategoryOnThePage) {
                                foundCategoryInfo.countDown = countDown;

                                return foundCategoryInfo;
                            }

                            return categoryInfo;
                        })
                    });
                }
            }, 1000);
        }
    };

    self.setEvents = () => {
        Insider.eventManager.on(`visibilitychange.current:tab:${ variationId }`, document, function () {
            if (document.visibilityState === 'visible') {
                self.trackCategories();
            } else {
                clearInterval(countDownInterval);
            }
        });

        Insider.eventManager.once(`resize.scroll:event:${ variationId }`, window, Insider.fns.throttle(function () {
            const windowWidth = window.innerWidth;

            if (windowWidth < 1580 && windowWidth > 1500) {
                Insider.dom('.main-header__nav').css('left', '45%', 'important');
            } else if (windowWidth >= 1580) {
                Insider.dom('.main-header__nav').css('left', '50%', 'important');
            }
        }, 50));
    };

    self.trackGoals = (willBeVisibleCategory) => {
        if (window.location.href.indexOf((willBeVisibleCategory || {}).href) > -1) {
            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, willBeVisibleCategory.goalId, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function!');
            }
        }
    };

    variationId && self.init();
})({});

false;
/* OPT-111463 END */

/* OPT-120625 START */
const storageName = 'ins-pnc-product-image-opt-120625';

if (Insider.fns.hasParameter('payment-not-confirmed')) {
    const productImage = (Insider.dom('.order-confirmation_prod-img__C6FPk').nodes[1] || {}).src || '';

    Insider.storage.localStorage.set({
        name: storageName,
        value: productImage,
        expires: 30
    });
}

Insider.storage.localStorage.get(storageName) || '';
/* OPT-120625 END */