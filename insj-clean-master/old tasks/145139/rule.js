/* OPT-145139 START */
const builderId = 2807;
const appendSelector = 'div[id*="shopify-section-template-"] > div:eq(1)';

if (Insider.fns.isFunction(Insider.__external.changeLocationConfig)) {
    Insider.__external.changeLocationConfig({
        builderId,
        selectedElement: appendSelector,
        insertAction: 'before'
    });
} else {
    Insider.logger.log(`changeLocationConfig is not a function in builderid ${ builderId }`);
}

true;
/* OPT-145139 END */