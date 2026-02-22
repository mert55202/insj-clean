let filters = 'filter=(';

Insider.systemRules.getCategories().forEach(category => {
    filters += `[category][~][${ encodeURIComponent(category) }]*`;
});

//son yıldızı silebiliriz

filters += ')&'


https://recommendationv2.api.useinsider.com/v2/most-popular?details=true&locale=tr_TR&partnerName=10007118&size=15&currency=TRY&filter=([category][~][%C4%B0LKBAHAR%20YAZ]*[category][~][Alt%20Giyim]*[category][~][Pantolon])&shuffle=true&