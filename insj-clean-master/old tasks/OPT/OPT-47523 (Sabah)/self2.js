/* eslint-disable strict */
/* OPT-47523 START */
(function (self) {
    var builderId = 19;
    var goalId = 9;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var selectors = {
        lastMiniuteDiv: '.last-minute',
        lastMinuteAElement: '.last-minute a:last',
    };

    self.init = function () {
        if (!isControlGroup) {
            if (!Insider.__external['xhr:listener:' + variationId]) {
                self.listenRequest();
            }
            self.buildHTML();
            self.setEvents(1);
        }

        return true;
    };

    self.listenRequest = function () {
        Insider.__external['xhr:listener:' + variationId] = true;

        Insider.__external.xhrListener(function (url, response) {
            if (url.indexOf('/infinite/article') > -1 && response.indexOf('last-minute') > -1) {
                var responseParse = JSON.parse(response);

                selectors.lastMinuteAElement = 'div[data-article-id=' + responseParse.Id + '] .last-minute a:last';

                var observer = new MutationObserver(function () {
                    self.buildHTML();
                    self.setEvents();

                    observer.disconnect();
                });

                observer.observe(Insider.dom('#articleList').nodes[0],
                    {
                        attributes: false,
                        childList: true,
                        characterData: false,
                        subtree: true
                    });
            }
        });
    };

    self.buildHTML = function () {
        Insider.dom(selectors.lastMinuteAElement).text('Ana Sayfa').attr('style', 'display:flex; font-size:11px;');
    };

    self.setEvents = function (articleId) {
        Insider.eventManager.once('click.ins:home:page:button:' + articleId + ':' + variationId, selectors.lastMiniuteDiv,
            function () {
                console.log('Click Listener');
                Insider.__external.sendCustomGoal1(builderId, goalId, true);
            });
    };

    return self.init();
})({});
/* OPT-47523 END */