/* OPT-136764 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 3485 : 3484;
    var leadCampaignBuilderId = Insider.browser.isMobile() ? 3524 : 3523;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var leadCampaignVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(leadCampaignBuilderId);

    var classes = {
        wrapper: 'ins-custom-wrapper-' + variationId,
        image: 'ins-custom-image-' + variationId,
        style: 'ins-custom-style-' + variationId,
        goal: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    var config = {
        start: 'https://image.useinsider.com/fptshop/defaultImageLibrary/pop-ic-start%20%281%29-1695306535.png',
        end: 'https://image.useinsider.com/fptshop/defaultImageLibrary/pop-ic-end%20%281%29%20%281%29-1695306562.png'
    };

    self.init = function () {
        if (variationId && !(Insider.systemRules.call('getCurrentProduct') || {}).id &&
            !Insider.storage.localStorage.get('ins-icon-banner-side-menu-control-137015')) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }

        return false;
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
    };

    self.buildCSS = function () {
        var style =
        selectors.wrapper + ' {' +
            'position: fixed;' +
            'bottom: 25px;' +
            'cursor: pointer;' +
            'left: ' + (isMobile ? '15px;' : '20px;') +
            'width: ' + (isMobile ? '80px;' : '100px;') +
            'height: ' + (isMobile ? '80px;' : '100px;') +
            'z-index: 999999;' +
        '}' +
        selectors.image + ' {' +
            'width: 100%;' +
            'height: 100%;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = function () {
        var outerHTML =
        '<div class="' + classes.wrapper + ' ' +  classes.goal + '">' +
            '<img class="' + classes.image + '" src="' +  config.start + '">' +
        '</div>';

        Insider.dom('body').append(outerHTML);
    };

    self.setEvents = function () {
        var currentImage = config.start;

        clearInterval(Insider.__external.setAnimation136764);

        Insider.__external.setAnimation136764 = setInterval(function () {
            currentImage = currentImage === config.start ? config.end : config.start;

            Insider.dom(selectors.image).attr('src', currentImage);
        }, 750);

        Insider.eventManager.once('click.icon:' + variationId, selectors.wrapper, function () {
            Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

            Insider.storage.localStorage.remove('sp-camp-' + leadCampaignVariationId);

            Insider.campaign.custom.show(leadCampaignVariationId);
        });
    };

    return self.init();
})({});
/* OPT-136764 END */