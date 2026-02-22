var builderId = 235;
var variationId = Insider.campaign.userSegment.segments[builderId];

Insider.eventManager.once('mouseover.ins:eureka:mouse:overr:' + variationId, '.site-header__nav-right', function () {
    if (variationId === '481') {
        Insider.dom('.esearch-nav__popular.js-end-typeahead-popular').hide();
        Insider.dom('.ins-custom-style-sheet-' + variationId).remove();
        Insider.dom('.site-header__content').addClass('ins-show-search-bar-' + variationId);
        Insider.dom('.js-nav-content-block:first').addClass('ins-custom-search-bar-' + variationId);
        Insider.dom('.content-dim.js-content-dim').addClass('ins-custom-overlay-' + variationId);

        Insider.dom('head').append('<style class="ins-custom-style-sheet-' + variationId + '">' +
            '.ins-show-search-bar-' + variationId + ' {display: block !important; overflow: auto !important;}' +
            '.ins-custom-search-bar-' + variationId + ' { visibility: visible !important; display: block !important; }' +
            '.ins-custom-overlay-' + variationId + ' { visibility: visible !important; opacity: 1 !important; }</style>');
    }

    Insider.campaign.info.show(variationId);
});

false;