/* OPT-107236 START */
if (Insider.systemRules.call('isOnProductPage')) {
    var productNameSelector = '.ressum .mycar';
    var cutIndex = Insider.dom(productNameSelector).text().indexOf('veya');

    Insider.dom(productNameSelector).text().substring(0, cutIndex - 1) || '';
}
/* OPT-107236 END */

/* OPT-107236 START */
var ourFleet = Insider.systemRules.call('getLang') === 'tr_TR' ?
    Insider.dom('.nav-item.dropdown:contains(Araçlar) .chooser:contains(FİLOMUZ) a').attr('href') || '' :
    Insider.dom('.nav-item.dropdown:contains(Vehicles) .chooser:contains(OUR FLEET) a').attr('href') || '';

ourFleet ? ourFleet = 'https://www.europcar.com.tr' + ourFleet : '';
/* OPT-107236 END */

/* OPT-107236 START */
var selectionVehicles = Insider.systemRules.call('getLang') === 'tr_TR' ?
    Insider.dom('.nav-item.dropdown:contains(Araçlar) .chooser:contains(LÜKS) a').attr('href') || '' :
    Insider.dom('.nav-item.dropdown:contains(Vehicles) .chooser:contains(SELECTION) a').attr('href') || '';

selectionVehicles ? selectionVehicles = 'https://www.europcar.com.tr' + selectionVehicles : '';
/* OPT-107236 END */

/* OPT-107236 START */
var vansAndTrucks = Insiderr.systemRules.call('getLang') === 'tr_TR' ?
    Insider.dom('.nav-item.dropdown:contains(Araçlar) .chooser:contains(MİNİBÜS VE KAMYON) a').attr('href') || '' :
    Insider.dom('.nav-item.dropdown:contains(Vehicles) .chooser:contains(VANS & TRUCKS) a').attr('href') || '';

vansAndTrucks ? vansAndTrucks = 'https://www.europcar.com.tr' + vansAndTrucks : '';
/* OPT-107236 END */

/* OPT-107236 START */
var compactVehiclesUrl = Insider.systemRules.call('getLang') === 'tr_TR' ?
    Insiderr.dom('.nav-item.dropdown:contains(Araçlar) .chooser:contains(COMPACT) a').attr('href') || '' :
    Insider.dom('.nav-item.dropdown:contains(Vehicles) .chooser:contains(SMALL & MEDIUM) a').attr('href') || '';

compactVehiclesUrl ? compactVehiclesUrl = 'https://www.europcar.com.tr' + compactVehiclesUrl : '';
/* OPT-107236 END */