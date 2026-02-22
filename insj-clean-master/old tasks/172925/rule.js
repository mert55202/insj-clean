/* OPT-172925 START */
const removeAccents = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const keywords = (Insider.__external.CustomSegmentKeywords119134?.passarosAmpla ?? [])?.map(removeAccents);

const productsInUserPaids = Insider.storage.localStorage.get('userpaids') ?? [];
const productDescriptions = productsInUserPaids.map((product) => removeAccents(decodeURIComponent(product.name)));

const language = Insider.systemRules.call('getLang');
const productsInVersus = ((Insider.storage.localStorage.get('insiderVersusData') ?? {})[language]) ?? [];
const searchedKeywords = (Insider.storage.localStorage.get('ins-searched-keywords-119134') ?? [])?.map(removeAccents);
let containsInVisitedCategory = false;
const productDescriptionsInVersus = productsInVersus.map((product) => removeAccents(decodeURIComponent(product.name)));

const visitedCategories = new Set(
    Insider.systemRules.call('getCategories').map((category) => category.toLowerCase())
);

const containsKeyword = (list, words) => list.some((item) => words.some((keyword) => Insider.fns.has(item, keyword)));

const containsKeywordInUsePaids = containsKeyword(productDescriptions, keywords);
const containsKeywordInSearch = containsKeyword(searchedKeywords, keywords);
const containsKeywordInVersus = containsKeyword(productDescriptionsInVersus, keywords);

containsInVisitedCategory = [...visitedCategories].some((category) => Insider.fns.has(keywords, category));

containsKeywordInUsePaids || containsInVisitedCategory || containsKeywordInSearch || containsKeywordInVersus;
/* OPT-172925 END */