const addedPackage = { 1: 0, 3: 0, 5: 0, 0: 0 };
const cartItems = (JSON.parse(Insider.storage.localStorage.get('cart_totals')).data || {}).items || [];
let mostAdded = 0;

cartItems.forEach(function (item) {
    let lastCharacter = item.sku.slice(-1);

    lastCharacter = parseInt(lastCharacter);

    if (lastCharacter === 1 || lastCharacter === 3 || lastCharacter === 5 || lastCharacter === 0) {
        addedPackage[lastCharacter] = item.qty;
    }
});

for (const number in addedPackage) {
    if (addedPackage[number] > mostAdded) {
        mostAdded = addedPackage[number];
    }
}

if (mostAdded >= 3 && mostAdded < 6) {
    Insider.dom('.ins-added-package:eq(0)').text('3 Added 1 FREE');
    Insider.dom('.ins-added-package:eq(1)').text(`Add ${ 6 - mostAdded } More Get 2 FREE`);
    Insider.dom('.ins-added-package:eq(2)').text(`Add ${ 9 - mostAdded } More Get 3 FREE`);
    Insider.dom('.ins-added-package:eq(3)').text(`Add ${ 12 - mostAdded } More Get 4 FREE`);
    Insider.dom('.ins-added-package:eq(4)').text(`Add ${ 15 - mostAdded } More Get 5 FREE`);
} else if (mostAdded >= 6 && mostAdded < 9) {
    Insider.dom('.ins-added-package:eq(0)').text('3 Added 1 FREE');
    Insider.dom('.ins-added-package:eq(1)').text('6 Added 2 FREE');
    Insider.dom('.ins-added-package:eq(2)').text(`Add ${ 9 - mostAdded } More Get 3 FREE`);
    Insider.dom('.ins-added-package:eq(3)').text(`Add ${ 12 - mostAdded } More Get 4 FREE`);
    Insider.dom('.ins-added-package:eq(4)').text(`Add ${ 15 - mostAdded } More Get 5 FREE`);
} else if (mostAdded >= 9 && mostAdded < 12) {
    Insider.dom('.ins-added-package:eq(0)').text('3 Added 1 FREE');
    Insider.dom('.ins-added-package:eq(1)').text('6 Added 2 FREE');
    Insider.dom('.ins-added-package:eq(2)').text('9 Added 3 FREE');
    Insider.dom('.ins-added-package:eq(3)').text(`Add ${ 12 - mostAdded } More Get 4 FREE`);
    Insider.dom('.ins-added-package:eq(4)').text(`Add ${ 15 - mostAdded } More Get 5 FREE`);
} else if (mostAdded >= 12 && mostAdded < 15) {
    Insider.dom('.ins-added-package:eq(0)').text('3 Added 1 FREE');
    Insider.dom('.ins-added-package:eq(1)').text('6 Added 2 FREE');
    Insider.dom('.ins-added-package:eq(2)').text('9 Added 3 FREE');
    Insider.dom('.ins-added-package:eq(3)').text('12 Added 4 FREE');
    Insider.dom('.ins-added-package:eq(4)').text(`Add ${ 15 - mostAdded } More Get 5 FREE`);
} else {
    Insider.dom('.ins-added-package:eq(0)').text('3 Added 1 FREE');
    Insider.dom('.ins-added-package:eq(1)').text('6 Added 2 FREE');
    Insider.dom('.ins-added-package:eq(2)').text('9 Added 3 FREE');
    Insider.dom('.ins-added-package:eq(3)').text('12 Added 4 FREE');
    Insider.dom('.ins-added-package:eq(3)').text('15 Added 5 FREE');
}
Insider.dom('.ins-thresholds-row:last .ins-progress-radius').addClass('ins-progress-active');