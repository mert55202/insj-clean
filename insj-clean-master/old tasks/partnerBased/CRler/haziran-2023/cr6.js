/* OPT-116086 START */
var getLocale = Insider.systemRules.getLocale();
var builderId = getLocale === 'en_US' ? 6015 : 6010;
var selectedElement = '.PDPLeftBox';

if (Insider.fns.isFunction(Insider.__external.changeLocationConfig)) {
    Insider.__external.changeLocationConfig({
        builderId: builderId,
        selectedElement: selectedElement,
        insertAction: 'insert-end'
    });
} else {
    Insider.logger.log('changeLocationConfig is not a function!!');
}

true;
/* OPT-116086 END */