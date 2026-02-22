/* OPT-175472 START */
(() => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 89 : 90;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        requiredFieldError: '*:contains("This is a required field.")',
        alreadyExistsError: '*:contains("A customer with the same email address already exists in an associated website.")',
        submitButton: '[type="submit"]'
    };

    const config = {
        loggedInGoalId: 18,
        singInGoalId: 19
    };

    if (variationId) {
        if (Insider.systemRules.call('isUserLoggedIn')) {
            Insider.utils.opt.sendCustomGoal(builderId, config.loggedInGoalId, true);
        }

        if (Insider.fns.hasParameter('create-account')) {
            const { submitButton, alreadyExistsError, requiredFieldError } = selectors;

            Insider.eventManager.once(`click.submit:register:${ variationId }`, submitButton, () => {
                setTimeout(() => {
                    if (!Insider.dom(alreadyExistsError).exists() && !Insider.dom(requiredFieldError).exists()) {
                        Insider.utils.opt.sendCustomGoal(builderId, config.singInGoalId, true);
                    }
                }, 2000);
            });
        }
    }

    return true;
})();
/* OPT-175472 END */