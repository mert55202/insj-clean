/* OPT-135773 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 3783 : 3784;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-seat-map-seen-${ variationId }`;
    /* OPT-150609 START*/
    const firstflightTypeCheck = Insider.utils.getDataFromIO('basket', 'line_items')[0]?.product?.custom?.flight_type === 'fly';
    const secondflightTypeCheck = Insider.utils.getDataFromIO('basket', 'line_items')[1]?.product?.custom?.flight_type === 'fly';
    /* OPT-150609 END*/
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1` /* OPT-150609 */
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        /* OPT-150609 START */
        deleteFirstElements: '.newly_row_of_seat_with_delete_image:first .ng-star-inserted:last',
        deleteSecondElements: '.newly_row_of_seat_with_delete_image:last .ng-star-inserted:last'
        /* OPT-150609 END */
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId) && !Insider.storage.localStorage.get(storageName)
            && (firstflightTypeCheck || secondflightTypeCheck)) { /* OPT-150609 */
                self.reset();
                self.buildCSS();
                self.setDisplay();
            }

            self.addGoal(); /* OPT-150609 */

            return true;
        }
    };

    self.reset = () => {
        const { hide, goal: goalClass } = classes;
        const { deleteFirstElements, deleteSecondElements, goal } = selectors;

        /* OPT-150609 START */
        Insider.dom(`${ deleteFirstElements }, ${ deleteSecondElements }`).removeClass(hide);
        Insider.dom(goal).removeClass(goalClass);
        /* OPT-150609 END */
    };

    self.buildCSS = () => {
        const { style } = classes;
        const { hide } = selectors;

        const customStyle =
        `${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.setDisplay = () => {
        const { hide } = classes;
        const { deleteFirstElements, deleteSecondElements } = selectors;

        Insider.fns.onElementLoaded(deleteFirstElements, () => {
            /* OPT-150609 START */
            firstflightTypeCheck && Insider.dom(deleteFirstElements).addClass(hide);
            secondflightTypeCheck && Insider.dom(deleteSecondElements).addClass(hide);
            /* OPT-150609 END */

            self.setStorage();
        }).listen();
    };

    self.setStorage = () => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true
        });
    };

    /* OPT-150609 START */
    self.addGoal = () => {
        const { deleteFirstElements, deleteSecondElements } = selectors;

        Insider.dom( `${ deleteFirstElements }, ${ deleteSecondElements }`).addClass(classes.goal);
    };
    /* OPT-150609 END */

    return self.init();
})({});
/* OPT-135773 END */