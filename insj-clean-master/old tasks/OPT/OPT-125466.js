/* OPT-125466 START */
((self) => {
    'use strict';

    const builderId = 58;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        locationChanged: `ins-location-changed-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        firstItem: '#side-nav .nav-item:first',
        categoryList: '#side-nav ul:first',
        categoryNew: '#side-nav .nav-item:contains(New!)',
        categoryElements: '#side-nav ul:first li'
    });

    self.callSelfInit = () => {
        Insider.fns.onElementLoaded(selectors.categoryElements, () => {
            setTimeout(() => {
                self.init();
            }, 1500);
        }).listen();
    };

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.setLocation();
            self.defineCustomGoals();
        }
    };

    self.setLocation = () => {
        const { locationChanged, join } = classes;
        const { firstItem, categoryList, categoryNew } = selectors;

        if (Insider.dom(firstItem).text().trim() !== 'New!') {
            Insider.dom(categoryList).prepend(Insider.dom(categoryNew).addClass(`${ locationChanged } ${ join }`));
        }
    };

    self.defineCustomGoals = () => {
        if (Insider.systemRules.call('isOnCategoryPage')) {
            self.sendCustomGoal(32);
        } else if (Insider.systemRules.call('isOnProductPage')) {
            self.sendCustomGoal(33);
        }

        Insider.eventManager.once(`touchend.category:new:${ variationId }`, selectors.categoryElements, () => {
            if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                Insider.campaign.info.storeJoinLog(variationId);
            }

            self.sendCustomGoal(35);
        });

    };

    self.sendCustomGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.callSelfInit();
})({});

true;
/* OPT-125466 END */