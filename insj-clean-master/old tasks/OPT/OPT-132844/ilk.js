/* OPT-132844 START */
Insider.__external.buildStoreHotlinkCampaign132844 = function (mobileId, desktopId) {
    'use strict';

    var self = {};
    var builderId = Insider.browser.isMobile() ? mobileId : desktopId;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        campaignLink: 'ins-campaign-link-' + variationId,
        textChanged: 'ins-text-changed-' + variationId,
        style: 'ins-custom-style-' + variationId,
        join: 'sp-custom-' + variationId + '-1'
    };

    var config = {
        linkText: 'Click here',
        linkDirection: 'https://api.whatsapp.com/send?phone=60123451123&text=%5BMaxisWeb_HotlinkPostpaid_SpecialOffer%5D%3A%20Hi.%20I%20would%20like%20to%20know%20more%20about%20the%20offer.%20Please%20WhatsApp%20or%20call%20me',
        oldText: 'Choose your preferred device contract and postpaid plan',
        newText: 'to get yours for FREE on Hotlink Postpaid 70 with 36 months contract, or choose your preferred plan and device contract below.',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        changedElement: 'div:contains(' + config.oldText + '):last'
    });

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCss();
            self.buildHtml();
            self.setMutationObserver();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style).remove();
    };

    self.setCss = function () {
        var style =
        selectors.campaignLink + ' {' +
            'color: #1677FF !important;' +
            'cursor: pointer !important; ' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var html =
        '<a href="' + config.linkDirection + '" class="' + classes.campaignLink + ' ' + classes.join + '">' + config.linkText + '</a>' + ' ' + config.newText;

        Insider.dom(selectors.changedElement).html(html).addClass(classes.textChanged);
    };

    self.setMutationObserver = function () {
        if (Insider.dom(selectors.textChanged).parent().parent().exists()) {
            Insider.__external.mutationObserver132844 && Insider.__external.mutationObserver132844.disconnect();

            Insider.__external.mutationObserver132844 = new MutationObserver(function () {
                self.reset();
                self.setCss();
                self.buildHtml();
            });

            Insider.__external.mutationObserver132844.observe(
                Insider.dom(selectors.textChanged).parent().parent().nodes[0],
                {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: false
                });
        }
    };

    self.init();
};

true;
/* OPT-132844 END */