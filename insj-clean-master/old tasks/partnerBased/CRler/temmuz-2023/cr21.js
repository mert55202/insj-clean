/* OPT-129496 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1176 : 1177;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const goalClass = `sp-custom-${ variationId }-1`;
    const colorsAtBottom = '.colors-wrapper li:nth-child(n+7):nth-child(-n+12)';
    const colorsAtTop = '.colors-wrapper li:nth-child(-n+6)';

    self.init = () => {
        Insider.fns.onElementLoaded('.colors-wrapper--smaller-gap', () => {
            (!isControlGroup && !Insider.dom('.ins-order-changed').exists()) && self.setColors();

            self.setGoalDefinition();
            Insider.campaign.custom.show(variationId);
        }).listen();
    };

    self.setColors = () => {
        const firstSixLi = Insider.dom(colorsAtTop).nodes;

        Insider.dom('.colors-wrapper').addClass(goalClass);

        firstSixLi.forEach((li) => {
            Insider.dom('.colors-wrapper').nodes[0].appendChild(li);
            Insider.dom(li).addClass('ins-order-changed');
        });

    };

    self.setGoalDefinition = () => {
        Insider.eventManager.once(`click.bottom:colors:${ variationId }`, colorsAtBottom, () => {
            self.sendCustomGoals(151);
        });

        Insider.eventManager.once(`click.first:colors:${ variationId }`, colorsAtTop, () => {
            self.sendCustomGoals(152);
        });

        Insider.eventManager.once(`click.save:for:later:${ variationId }`, '.save-for-later', () => {
            self.sendCustomGoals(153);
        });
    };

    self.sendCustomGoals = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.init();
})({});

false;
/* OPT-129496 END */