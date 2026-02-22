/* OPT-113971 START */
(function (self) {
    'use strict';

    /* OPT-115263 START */
    var builderId = 2042;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-115263 END */

    var classes = {
        custom: 'sp-custom-' + variationId,
        close: 'ins-close-' + variationId,
        image: 'ins-image-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        parnerChatBot: '.l-chatWing__btn'
    });

    /* OPT-115263 START */
    self.triggerExitIntent = function () {
        if (Insider.fns.isFunction(Insider.utils.onExitIntended)) {
            Insider.utils.onExitIntended(variationId, function () {
                Insider.fns.onElementLoaded('.l-chatWing__btn:visible', function () {
                    self.init();
                }).listen();
            });
        } else {
            Insider.logger.log('Insider.utils.onExitIntended is not a function');
        }
    };
    /* OPT-115263 END */

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) { /* OPT-115263 */
            self.reset();
            self.addCustomStyle();
            self.addCustomHtml();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId); /* OPT-115263 */
    };

    self.reset = function () {
        Insider.dom(selectors.custom + ', ' + selectors.style).remove();
    };

    self.addCustomStyle = function () {
        var customStyle =
        selectors.close + ' {' +
            'position: absolute;' +
            'cursor: pointer;' +
            'margin-left: -40px;' +
            'margin-top: 5px;' +
        '}' +
        selectors.image + ' {' +
            'margin-left: -321px !important;' +
            'width: 400px !important;' +
            'height: 135px !important;' +
            'max-width: 400px !important;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addCustomHtml = function () {
        var gifUrl = 'https://image.useinsider.com/misumith/defaultImageLibrary/chatbox-1627427557.gif';

        var customHtml =
        '<div class="' + classes.custom + '">' +
            '<div class="' + classes.close + '">x</div>' +
            '<img class="' + classes.image + '" src="' + gifUrl + '">' +
        '</div>';

        Insider.dom(customHtml).insertBefore(selectors.parnerChatBot);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:' + variationId, selectors.close, function () {
            self.reset();
        });
    };

    variationId && self.triggerExitIntent(); /* OPT-115263 */
})({});

false;
/* OPT-113971 END */

https://recommendationv2.api.useinsider.com/v2/user-based?details=true&locale=tr_TR&partnerName=10007626&size=10&currency=TRY&userId=16775737147460a10209013.06128a86&filter=([item_id][=][125079084-2017]|[item_id][=][125342026-1001])&