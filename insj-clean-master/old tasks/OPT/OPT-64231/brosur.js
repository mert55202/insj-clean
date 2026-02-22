/* OPT-64231 START */
(function (self) {
    var builderId = Insider.browser.isMobile() ? 1385 : 1384;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var urls = ['https://talep.peugeot.com.tr/bilgi-talebi/yeni208', 'https://talep.peugeot.com.tr/bilgi-talebi/2008/suv', 'https://talep.peugeot.com.tr/bilgi-talebi/308/hb',
        'https://talep.peugeot.com.tr/bilgi-talebi/yeni3008/suv', 'https://talep.peugeot.com.tr/bilgi-talebi/508', 'https://talep.peugeot.com.tr/bilgi-talebi/yeni5008/suv',
        'https://talep.peugeot.com.tr/bilgi-talebi/rifter', 'https://talep.peugeot.com.tr/bilgi-talebi/expert/van', 'https://talep.peugeot.com.tr/bilgi-talebi/expert/traveller',
        'https://talep.peugeot.com.tr/bilgi-talebi/yenipartner/van', 'https://talep.peugeot.com.tr/bilgi-talebi/boxer/van', 'https://talep.peugeot.com.tr/bilgi-talebi/boxer/minibus'];
    var goalIds = [288, 289, 290, 291, 301, 293, 294, 295, 296, 297, 299, 298];
    var goals = {};
    var classes = {
        style: 'ins-custom-style-' + variationId,
        insLink: 'ins-link-element-' + variationId,
    };
    var selectors = {
        multiMediaTeaser: '.q-multimedia-teaser',
        qImage: '.q-image-container',
        qTitle: '.q-title-container .q-title',
    };

    self.init = function () {
        if (!isControlGroup) {
            self.reset();
            self.setGoals();
            self.setCss();
            self.buildHtml();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.multiMediaTeaser).accessNodes(function (mediaTeaser) {
            var $mediaTeaser = Insider.dom(mediaTeaser);
            var $image = $mediaTeaser.find(selectors.qImage + ' .' + classes.insLink);
            var $title = $mediaTeaser.find(selectors.qTitle + ' .' + classes.insLink);

            if ($image.exists()) {
                $mediaTeaser.find(selectors.qImage).html($image.html());
            }

            if ($image.exists()) {
                $mediaTeaser.find(selectors.qTitle).html($title.html());
            }
        });

        Insider.dom('.' + classes.style).remove();
    };

    self.setGoals = function () {
        urls.forEach(function (url, index) {
            var modelName = ((url || '').split('talebi/')[1] || '').replace('/', '-');

            goals[modelName] = goalIds[index];
        });
    };

    self.setCss = function () {
        var style = (
            '.' + classes.insLink + '{' +
            '    color: #000 !important;' +
            '}' +
            '.' + classes.insLink + ':hover {' +
            '    color: #00a3e0 !important;' +
            '}' +
            '.' + classes.insLink + ' picture:hover {' +
            '    background: rgba(0, 0, 0, 0.1) !important;' +
            '}'
        );

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        Insider.dom(selectors.multiMediaTeaser).accessNodes(function (mediaTeaser, index) {
            self.addLink(mediaTeaser, selectors.qImage, index);
            self.addLink(mediaTeaser, selectors.qTitle, index);
        });
    };

    self.addLink = function (parent, childSelector, childIndex) {
        var modelName = ((urls[childIndex] || '').split('talebi/')[1] || '').replace('/', '-');
        var $child = Insider.dom(parent).find(childSelector);

        $child.html(
            '<a class="' + classes.insLink + '" model="' + modelName + '" href="' + urls[childIndex] + '">' +
            $child.html().trim() + '</a>');
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.ins:click:media:teaser:' + variationId, '.' + classes.insLink,
            function (event) {
                var $mediaTeaser = Insider.dom(event.target).closest('.' + classes.insLink);
                var goalId = goals[$mediaTeaser.attr('model')];
                var storageName = 'ins-send-goal-' + goalId + '-' + variationId;
                var isSendWithTotalGoal = Insider.storage.localStorage.get(storageName) || false;

                Insider.__external.sendCustomGoal(builderId, goalId, true);

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: 45
                });

                if (!isSendWithTotalGoal) {
                    Insider.__external.sendCustomGoal(builderId, 300, false);
                }
            });
    };

    self.init();
})({});

true;
/* OPT-64231 END */