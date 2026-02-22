/* eslint-disable strict */
/* OPt-45370 Start */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 628 : 621;
var variationId = Insider.campaign.userSegment.segments[builderId];
var bannersSelector = 'ul li.level0 .pagebuilder-column-group .pagebuilder-column';
var nodes = Insider.dom(bannersSelector).nodes;
var goalIds = {
    mobile: [184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195],
    desktop: [168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179]
};

Insider.eventManager.once('click.ins:banners:' + variationId, bannersSelector, function () {
    var index = nodes.indexOf(this);
    var goalId = isMobile ? goalIds.mobile[index] : goalIds.desktop[index];

    Insider.__external.sendCustomGoal(builderId, goalId, true);
});

true;
/* OPt-45370 End */