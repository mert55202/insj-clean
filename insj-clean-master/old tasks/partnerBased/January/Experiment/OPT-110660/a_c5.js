var builderId = 1498;
var goalId;
var goalSuccessId;

if (sQuery.cookie('ins-fare-popup-showed') !== null && sQuery('li#passenger').hasClass('current')) { /* OPT-39626 */
    sQuery('html').animate({
        scrollTop: 0
    }, 100);
    sQuery.cookie('ins-fare-popup-showed', null); /* OPT-39626 */
}

switch (spApi.inBoundFare) {
    case 'Basic':
        goalId = 62;
        goalSuccessId = 60;

        break;
    case 'Value':
        goalId = 46;
        goalSuccessId = 59;

        break;
    case 'Extra':
        goalId = 47;
        goalSuccessId = 58;

        break;
    default:
        false;
}

if (spApi.hasParameter('service-app/ibe/reservation.html') && spApi.inBoundFare !== undefined) {
    setTimeout(function () {
        spApi.sendCustomGoal(builderId, goalId);
    }, 400);
}

if (
    spApi.isOnAfterPaymentPage() &&
    typeof goalSuccessId !== 'undefined' /* OPT-14977 */
) {
    setTimeout(function () {
        spApi.sendCustomGoal(builderId, goalSuccessId);
    }, 400);
}

spApi.showBasicFarePopUp(builderId);

false;