/* OPT-207961 START */
((self) => {
    'use strict';

    self.getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };

    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const productCategories = Insider.utils.getDataFromIO('product', 'taxonomy');
    const config = {
        listname: 'locationList_OPT207961',
        includedCategories: ['Homewares', 'Bed & Bath', 'Kitchen & Tableware', 'Kids', 'Storage'],
        excludedCategories: ['Rugs', 'Wall Art'],
        loginGoalId: 84
    };

    const classes = {
        hide: 'ins-hide',
    };

    const selectors = {
        linkContainer: '.ins-custom-link-container',
        customLink: '.ins-custom-link',
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId ?? 0)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (self.checkCategories()) {
                self.checkLocation();
            }
        }
    };

    self.checkCategories = () => {
        const { includedCategories, excludedCategories } = config;

        const hasIncludedCategories = includedCategories.some((category) =>
            Insider.fns.has(productCategories, category)
        );
        const hasExcludedCategories = excludedCategories.some((category) =>
            Insider.fns.has(productCategories, category)
        );

        return hasIncludedCategories && !hasExcludedCategories;
    };

    self.checkLocation = () => {
        const storeText = Insider.dom('.store:eq(0)').text().trim();
        const parts = storeText.split(' ');
        const ids = storeText ? [`${ parts[parts.length - 1] }_${ parts.slice(0, -1).join(' ') }`] : [];

        if (!Insider.fns.isEmptyArray(ids)) {
            const params = new URLSearchParams({
                partner: Insider.partner.name,
                list_name: config.listname,
                ids: ids.join(',')
            });

            Insider.request.get({
                url: `https://falcon.useinsider.com/api/v1/list-checker/check?${ params.toString() }`,
                success(response) {

                    if (response.data.length) {
                        self.showCampaign(true);
                    }
                },
                error(error) {
                    Insider.logger.log(`${ error } - variationId: ${ variationId }`);
                },
                parse: true
            });
        } else {
            self.showCampaign(false);
        }
    };

    self.showCampaign = (isRelated) => {
        Insider.campaign.info.show(variationId);

        if (!Insider.campaign.isControlGroup(variationId)) {
            if (isRelated) {
                self.adjustCampaign();
                self.setEvents();
            }
        }
    };

    self.adjustCampaign = () => {
        Insider.fns.onElementLoaded(selectors.linkContainer, ($container) => {
            $container.removeClass(classes.hide);
        }).listen();
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.login:goal:${ variationId }`, selectors.customLink, () => {
            Insider.utils.opt.sendCustomGoal(builderId, config.loginGoalId, true);
        });
    };

    self.init();
})({});
/* OPT-207961 END */