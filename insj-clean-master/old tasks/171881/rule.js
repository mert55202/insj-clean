/* OPT-171881 START */
const builderId = Insider.browser.isDesktop() ? 1031 : 1032;
const storageName = 'ins-randevu-form-submitted-171881';
const goalId = 91;
const appointmentApproveElementSelector = '.appointment-messages';

Insider.fns.onElementLoaded(appointmentApproveElementSelector, () => {
    Insider.storage.localStorage.set({
        name: storageName,
        value: true
    });

    Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
}).listen();

true;
/* OPT-171881 START */
Insider.storage.localStorage.get('ins-randevu-form-submitted-171881'); /* OPT-171881 */