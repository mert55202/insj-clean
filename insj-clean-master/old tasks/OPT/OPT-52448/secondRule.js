/* eslint-disable strict */
var builderId = 69;
var variationId = Insider.campaign.userSegment.segments[builderId];
var eventPrefix = {
    mouseOver: 'mouseover.ins:eureka:search:icon:' + variationId,
    click: 'click.ins:eureka:close:button:' + variationId
};
var selectors = {
    styleSheet: '.ins-custom-style-sheet-' + variationId,
    searchIcon: '.searchsubmit',
    overlay: '.ins-custom-overlay-' + variationId,
    icon: '.searchsubmit',
    searchInput: '#perlgem-search-form',
    partnerOverlay: '.site-header__dim-overlay'
};

Insider.eventManager.once(eventPrefix.mouseOver, '.insider-search', function () {
    if (!Insider.campaign.isControlGroup(variationId)) {
        var styleSheet = '<style class="ins-custom-style-sheet-' + variationId + '">' +
            '.ins-change-search-icon-color-' + variationId + ' { background-color: white !important; color:black}' +
            ' .ins-lock-search-input-' + variationId + ' { visibility: visible !important; opacity: 1 !important;}' +
            ' .ins-change-icon-color-' + variationId + ' {color: black !important;}</style>';

        Insider.dom(selectors.styleSheet).remove();
        Insider.dom(selectors.overlay).remove();
        Insider.dom(selectors.searchIcon).addClass('ins-change-search-icon-color-' + variationId);
        Insider.dom(selectors.searchInput).addClass('ins-lock-search-input-' + variationId);
        Insider.dom(selectors.icon).addClass('ins-change-icon-color-' + variationId);

        if (!Insider.dom(selectors.styleSheet).exists()) {
            Insider.dom('head').append(styleSheet);
        }

        if (!Insider.dom(selectors.overlay).exists()) {
            Insider.dom('.main-page-wrapper')
                .prepend('<div class="ins-custom-overlay-' + variationId + ' site-header__dim-overlay"></div>');
        }
    }

    Insider.eventManager.once(eventPrefix.click, selectors.closeButton, function () {
        Insider.dom(selectors.styleSheet).remove();
        Insider.dom(selectors.overlay).remove();
    });

    setTimeout(function () {
        Insider.campaign.info.show(variationId);
    }, 500);
});

false;