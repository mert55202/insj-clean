var selectors = {
    topSearchMenuContainer: '.ins-top-search-menu-list',
    actionBuilderSelectedElement: '.ins-selected-element'
};
var events = {
    slideStart: 'mousedown.start:slide' + camp.id,
    slide: 'mousemove.slide:' + camp.id,
    slideEnd: 'mouseup.end:slide:' + camp.id
};

if (camp.id === 0) {
    var $keywordsWrapper = Insider.dom(selectors.topSearchMenuContainer).nodes[0];
    var initialPosition = 0;

    Insider.eventManager
        .off(events.slideStart, selectors.topSearchMenuContainer)
        .on(events.slideStart, selectors.topSearchMenuContainer, function (event) {
            initialPosition = $keywordsWrapper.scrollLeft + event.pageX;
        });

    Insider.eventManager
        .off(events.slide)
        .on(events.slide, function (event) {
            if (initialPosition !== 0) {
                $keywordsWrapper.scrollLeft = initialPosition - event.pageX;
            }
        });

    Insider.eventManager
        .off(events.slideEnd)
        .on(events.slideEnd, function () {
            initialPosition = 0;
        });

    Insider.dom(`ins-preview-wrapper-${ camp.id }`).addClass(`sp-custom-${ camp.id }-1`); /* OPT-140927 */
}