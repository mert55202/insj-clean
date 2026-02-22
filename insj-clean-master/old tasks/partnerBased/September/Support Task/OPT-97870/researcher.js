/* OPT-97870 START */
var visitedProductPages = Insider.storage.localStorage.get('ins-visited-product-pages-opt-97870') || [];
var currentProductUrl = (Insider.systemRules.call('getCurrentProduct') || {}).url;
var sameProductCount = 0;
var visitedCategories = Insider.storage.localStorage.get('ins-visited-categories-opt-97870') || [];
var currentCategory = Insider.systemRules.call('getCategories')[0] || '';
var sameCategoryCount = 0;
var reviewBlockPosition = Insider.dom('#netreviews_reviews_tab').nodes[0].getBoundingClientRect();
var numberOfVisitSite = Insider.storage.localStorage.get('ins-number-of-visits-to-site-opt-97870') || 0;
var numberOfVisitBlogPage = Insider.storage.localStorage.get('ins-number-of-visits-to-blog-page-opt-97870') || 0;

//Visited the blog page (3 times in the last 5 visits)
numberOfVisitBlogPage > 2 && numberOfVisitSite > 4;

//scrolling down to review and reading them(if there is a review block on the web site)
if (Insider.dom('#netreviews_reviews_tab').length === 1) {
    Insider.eventManager.once('mousemove.ins:check', window, function (event) {
        event.clientY > reviewBlockPosition.bottom;
    });
}
//visit at least 3 product page after research
(Insider.storage.session.get('ins-visited-products-opt-97870') || []).length > 2;

//The users who use search
Insider.systemRules.call('getSearchKeyWords') !== false;

//The users who visit the same product 3 or more times in the last 30 days
visitedProductPages.forEach(function (visitedProductPage) {
    visitedProductPage === currentProductUrl && sameProductCount++;
});

sameProductCount > 2;

//The users who visit the same category 3 or more times in the last 30 days
visitedCategories.forEach(function (visitedCategory) {
    visitedCategory === currentCategory && sameCategoryCount++;
});

sameCategoryCount > 2;
//The users who comes from price comparison sites (url needed, or we may try to develop a condition for users 
//    who are redirected from another website)"
/* OPT-97870 END */