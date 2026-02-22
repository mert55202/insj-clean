/* OPT-107034 START */
Insider.fns.onElementLoaded(
    '[src*="https://image.useinsider.com/chillibeans/defaultImageLibrary/20..-1668711749.png"]:visible', function () {
        (function (self) {
            'use strict';

            var builderId = 322;
            var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
            var isControlGroup = Insider.campaign.isControlGroup(variationId);
            var $campaignBox = Insider.dom('.c-ame-produto:last');
            var $campaignBoxInfo = Insider.dom('.c-ame-produto:last > div');
            var classes = {
                style: 'ins-custom-style-' + variationId,
                directLink: 'ins-direct-link-' + variationId,
                defCursor: 'ins-def-cursor-' + variationId
            };

            var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
                createdSelector[key] = '.' + classes[key];

                return createdSelector;
            }, {});

            self.init = function () {
                if (!isControlGroup) {
                    self.reset();
                    self.setCss();
                    self.buildHtml();
                    self.setEventManagers();
                }

                return true;
            };

            self.reset = function () {
                Insider.dom(selectors.style).remove();
                Insider.dom('.c-ame-produto:last').remove();
            };

            self.setCss = function () {
                var style =
                selectors.directLink + '{' +
                    'display: flex;' +
                    'color: #000;' +
                '}' +
                selectors.defCursor + '{' +
                    'cursor: auto !important;' +
                '}';

                Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
            };

            self.buildHtml = function () {
                var campaignDirectLinkHTML =
                '<a class= "' + classes.directLink + '" href= "https://loja.chillibeans.com.br/pix-parcelado"></a>';

                $campaignBox.prepend(campaignDirectLinkHTML);
                Insider.dom('.product__infos').append($campaignBox);
                Insider.dom(selectors.directLink).append($campaignBoxInfo);

                $campaignBox.addClass(classes.defCursor);
            };

            self.setEventManagers = function () {
                Insider.eventManager.once('click.hide:element:' + variationId, '.c-ame-produto:last', function () {
                    Insider.dom('#c-modal-ame').hide();
                });
            };

            return self.init();
        })({});
    }).listen();

true;
/* OPT-107034 END */