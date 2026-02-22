/* OPT-145461 START */
const builderId = Insider.browser.isDesktop() ? 688 : 625;

const goalIds = {
    purchased3000: 81,
    purchased5000: 82,
    purchased7500: 83,
};

const sendGoal = (goalId) => {
    Insider.utils.opt.(builderId, goalId, true);
};

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    const paidProducts = Insider.storage.localStorage.get('paid-products') || [];

    const totalAmount = paidProducts.reduce((total, product) => total + (product.price * product.quantity), 0);

    let goalId;

    if (totalAmount >= 3000 && totalAmount < 5000) {
        goalId = goalIds.purchased3000;
    } else if (totalAmount >= 5000 && totalAmount < 7500) {
        goalId = goalIds.purchased5000;
    } else if (totalAmount >= 7500) {
        goalId = goalIds.purchased7500;
    }

    sendGoal(goalId);
}

true;
/* OPT-145461 START */