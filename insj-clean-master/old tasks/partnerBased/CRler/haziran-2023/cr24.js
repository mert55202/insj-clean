/* OPT-96972 START */
if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
    /* OPT-118412 START */
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 576 : 577;
    const goalId = 136;
    /* OPT-118412 END */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const addToCartButtonSelector = 'button.button-root[type=submit]:contains(Add to Cart):last';

    Insider.fns.onElementLoaded(addToCartButtonSelector, () => {
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.add:to:cart:${ variationId }`, /* OPT-118412 */
            addToCartButtonSelector, () => {
                if (Insider.dom('button.available.selected').exists()) {
                    Insider.__external.sendCustomGoal(builderId, goalId, true);
                }
            });
    }).listen();
} else {
    Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
}

true;
/* OPT-96972 END */