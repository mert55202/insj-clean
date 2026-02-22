/* OPT-126061 START */
((self) => {
    'use strict';

    const builderId = 411;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        locationChanged: `ins-location-changed-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        categoryElements: '.navigation li:has(a:contains(SHOP)) ul .has-children li',
        categoryButtons: '.navigation li:has(a:contains(SHOP)) ul.drilldown-sub:first li ul li:visible'
    });

    const lastClickedCategoriesStorageName = `ins-last-clicked-categories-${ variationId }`;

    const lastClickedCategories = Insider.storage.localStorage.get(lastClickedCategoriesStorageName) ||
    {
        'Category': '',
        'Collections': '',
        'Featured': '',
        'Gift cards': '',
    };

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.categoryElements, () => {
                if (!isControlGroup) {
                    setTimeout(() => {
                        self.setLocation();
                    }, 500);
                }

                self.setLastClickedCategory();
                self.showCampaign();
            }).listen();
        }
    };

    self.setLocation = () => {
        Insider.fns.keys(lastClickedCategories).forEach((category) => {
            if (lastClickedCategories[category] !== '') {
                const $categoryList = Insider.dom(`.navigation li:has(a:contains(SHOP)) ul.drilldown-sub:first li.has-children:contains(${ category }) ul`);
                const $clickedCategory = $categoryList.find(`li:contains(${ lastClickedCategories[category] })`);

                $categoryList.prepend($clickedCategory.addClass(classes.locationChanged));
            }
        });
    };

    self.setLastClickedCategory = () => {
        Insider.eventManager.once(`click.last:category:${ variationId }`, selectors.categoryElements, (element) => {
            const $clickedElement = Insider.dom(element.target);
            const mainCategoryName = $clickedElement.closest('.has-children').find('a:first').text().trim();
            const subCategoryName = $clickedElement.text().trim();

            lastClickedCategories[mainCategoryName] = subCategoryName;

            Insider.storage.localStorage.set({
                name: lastClickedCategoriesStorageName,
                value: lastClickedCategories,
                expires: 365
            });
        });
    };

    self.showCampaign = () => {
        const hasClicked = Insider.fns.keys(lastClickedCategories)
            .some((category) => lastClickedCategories[category] !== '');

        if (hasClicked) {
            Insider.campaign.custom.show(variationId);

            if (!isControlGroup) {
                self.setJoinLog();
            }
        }
    };

    self.setJoinLog = () => {
        Insider.eventManager.once(`click.campaign:category:${ variationId }`, selectors.categoryButtons, () => {
            if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                Insider.campaign.info.storeJoinLog(variationId);
            }
        });
    };

    self.init();
})({});

false;
/* OPT-126061 END */