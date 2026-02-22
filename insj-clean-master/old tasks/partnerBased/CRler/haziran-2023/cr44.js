/* OPT-124875 START */
const [cityFrom, cityTo] = Insider.systemRules.getCurrentProduct().cats || [];
const localeInformation = {
    uk: '/kaz/ru-ru/Planirovanie/Kupit-bilet/',
    kk: '/kaz/kk-kz/Josparlau/Bilet-satyp-alu/',
    en: '/kaz/en-us/Plan/Book-Flights/'
};
const selectedLocaleInformation = localeInformation[Insider.systemRules.call('getLang').split('_')[0]];

selectedLocaleInformation && cityFrom && cityTo &&
    `https://airastana.com${ selectedLocaleInformation }origin/${ cityFrom }/destination/${ cityTo }`;
/* OPT-124875 END */