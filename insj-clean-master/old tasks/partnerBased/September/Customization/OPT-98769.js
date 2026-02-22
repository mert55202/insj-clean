/* OPT-98769 START */
var currentCategorySelector = '.megadropList._level1.rwd-submenu > .megadropList-wrp > li > ';
var mainCategorySelector = currentCategorySelector + '.linkMegadrop._current';
var subCategorySelector = currentCategorySelector + 'ul > .megadropList-wrp > li > .linkMegadrop._current';
var mainCategoryFromSubcategory = Insider.dom(subCategorySelector).parents('ul').siblings('.linkMegadrop');
var categoryName = Insider.dom(mainCategorySelector).text();
var icon = '<img src="https://www.pngkey.com/png/full/552-5524021_diamond-shape-clipart-green-clip-art-at-clker.png"' +
    'width="15" height="15">';

if (Insider.dom(mainCategorySelector).length === 1) {
    Insider.dom(mainCategorySelector).html(categoryName + ' ' + icon);
} else if (Insider.dom(subCategorySelector).length > 0) {
    mainCategoryFromSubcategory.html(mainCategoryFromSubcategory.text() + ' ' + icon);
}
/* OPT-98769 END */