/* OPT-105675 START */
if (Insider.fns.isFunction(Insider.__external.listenExitIntent)) {
    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 306 : 307; /* OPT-128253 */

    Insider.__external.listenExitIntent(builderId, function () {
        'use strict';

        var self = {};

        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        var clickAction = 'click';

        var goalIds = {
            agenciesButtonClick: 43,
            customerServiceButtonClick: 44,
            close: 45
        };

        var classes = {
            style: 'ins-style-' + variationId,
            hide: 'ins-display-none-' + variationId,
            goal: 'sp-custom-' + variationId + '-1',
            mainWrapper: 'ins-main-wrapper-' + variationId,
            mainContent: 'ins-main-content-' + variationId,
            overlay: 'ins-overlay-' + variationId,
            overlayActive: 'ins-overlay-active-' + variationId,
            campaignWrapper: 'ins-campaign-wrapper-' + variationId,
            campaignContent: 'ins-campaign-content-' + variationId,
            sectionHeaderWrapper: 'ins-section-header-wrapper-' + variationId,
            header: 'ins-header-' + variationId,
            subheader: 'ins-subheader-' + variationId,
            sectionButtonsWrapper: 'ins-section-buttons-wrapper-' + variationId,
            leftSideWrapper: 'ins-left-side-wrapper-' + variationId,
            leftTitle: 'ins-left-title-' + variationId,
            leftButton: 'ins-left-button-' + variationId,
            rightSideWrapper: 'ins-right-side-wrapper-' + variationId,
            rightTitle: 'ins-right-title-' + variationId,
            rightButton: 'ins-right-button-' + variationId,
            rightButtonNumber: 'ins-right-button-number-' + variationId,
            rightButtonImage: 'ins-right-button-image-' + variationId,
            sectionFooterWrapper: 'ins-section-footer-wrapper-' + variationId,
            footerImageWrapper: 'ins-footer-image-wrapper-' + variationId,
            footerImage: 'ins-footer-image-' + variationId,
            closeIcon: 'ins-close-icon-' + variationId,
            link: 'ins-link-' + variationId,
        };

        var selectors = Object.keys(classes).reduce(function (accumulator, nextItem) {
            accumulator[nextItem] = '.' + classes[nextItem];

            return accumulator;
        }, {
            exactLocation: 'body'
        });

        var isClosed = (Insider.storage.localStorage.get('sp-camp-' + variationId) || {}).closed || false;

        self.init = function () {
            if (!isClosed && !Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildHTML();
                self.buildCSS();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId); /* OPT-128253 */
        };

        self.reset = function () {
            Insider.dom(selectors.mainWrapper + ', ' + selectors.style).remove();
        };

        self.buildHTML = function () {
            var html =
            '<div class="' + classes.mainWrapper + '">' +
                '<div class="' + classes.mainContent + '">' +
                    '<div class="' + classes.overlay + ' ' + classes.overlayActive + '"></div>' +
                    '<div class="' + classes.campaignWrapper + ' ' + classes.goal + '">' +
                        '<div class="' + classes.campaignContent + '">' +
                            '<div class="' + classes.campaignContent + '">' +
                                '<div class="' + classes.sectionHeaderWrapper + '">' +
                                    '<div class="' + classes.header + '">' +
                                        'Vous n\'avez pas trouvé ce que vous cherchez ?</div>' +
                                    '<div class="' + classes.subheader + '">' +
                                        'Contactez-nous par téléphone !' + (isDesktop ? ' Nous vous aidons' : '') +
                                    '</div>' +
                                '</div>' +
                                '<div class="' + classes.sectionButtonsWrapper + '">' +
                                    '<div class="' + classes.leftSideWrapper + '">' +
                                        '<div class="' + classes.leftTitle + '">' +
                                            (isDesktop ? 'Contacter gratuitement une de nos agences' : '') +
                                        '</div>' +
                                        '<div class="' + classes.leftButton + '">' +
                                            '<a class="' + classes.link + '" href="/agences">Trouver les coordonnées d’une agence</a>' +
                                        '</div>' +
                                    '</div>' +
                                    '<div class="' + classes.rightSideWrapper + '">' +
                                        '<div class="' + classes.rightTitle + '">' +
                                            (isDesktop ? 'Contacter directement le service client' : '') +
                                        '</div>' +
                                        '<div class="' + classes.rightButton + '">' +
                                            '<a class="' + classes.link + '" href="tel:+330891700200">' +
                                                '<div class="' + classes.rightButtonNumber + '">0 891 700 200</div>' +
                                                '<img class="' + classes.rightButtonImage + '"' +
                                                    ' src="https://image.useinsider.com/rentacar/defaultImageLibrary/image-20221110-143216-1669134443.png"/>' +
                                            '</a>' +
                                        '</div>' +
                                    '</div>' +
                                '</div>' +
                                '<div class="' + classes.sectionFooterWrapper + '">' +
                                    '<div class="' + classes.footerImageWrapper + '">' +
                                        '<img class="' + classes.footerImage + '"' +
                                            ' src="https://image.useinsider.com/rentacar/defaultImageLibrary/image-20221110-143229-1669134409.png"/>' +
                                    '</div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="' + classes.closeIcon + '"/>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';

            Insider.dom(selectors.exactLocation).append(html);
        };

        self.buildCSS = function () {
            var style =
            selectors.hide + '{' +
                'display: none;' +
            '}' +
            selectors.mainWrapper + '{' +
                'z-index: inherit;' +
                'position: relative;' +
                'display: block;' +
                'width: 100%;' +
                'height: 100%;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.mainContent + '{' +
                'position: absolute;' +
                'width: inherit;' +
                'height: inherit;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.overlay + '{' +
                'background-color: hsla(0, 0%, 100%, 0.7);' +
                'left: 0;' +
                'opacity: 0;' +
                'position: fixed;' +
                'top: 0;' +
                'transition: opacity 0.3s ease-in-out;' +
                'width: 100%;' +
                'height: 100%;' +
                'z-index: -1;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.overlayActive + '{' +
                'top: 0 !important;' +
                'left: 0 !important;' +
                'width: 100% !important;' +
                'opacity: 0.4 !important;' +
                'background: #000 !important;' +
                'z-index: 10001 !important;' +
                'height: 100% !important;' +
                'position: fixed !important;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.campaignWrapper + '{' +
                'position: fixed;' +
                'top: 50%;' +
                'left: 50%;' +
                'transform: translate(-50%, -50%);' +
                'width: 740px;' +
                (isDesktop ? 'height: 390px;' : 'height: 260px;') +
                'background: white;' +
                'z-index: 10002;' +
                'display: flex;' +
                'flex-direction: column;' +
                'align-items: center;' +
                'justify-content: center;' +
                'font-family: inherit;' +
                'border-radius: 10px;' +
                'padding: 40px 0px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.campaignContent + '{' +
                'display: flex;' +
                'flex-direction: column;' +
                'align-items: center;' +
                'text-align: center;' +
                'gap: 45px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.sectionHeaderWrapper + '{' +
                'color: #062e5e;' +
                'display: flex;' +
                'flex-direction: column;' +
                'justify-content: center;' +
                'align-items: center;' +
                'gap: 20px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.header + '{' +
                'font-size: 23px;' +
                'font-weight: 500;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.subheader + '{' +
                'font-size: 20px;' +
                'font-weight: 500;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.sectionButtonsWrapper + '{' +
                'display: flex;' +
                'flex-direction: row;' +
                'justify-content: space-between;' +
                'align-items: baseline;' +
                'color: #0069b4;' +
                (isDesktop ? '' : 'gap: 10px;') +
            '}' +
            selectors.mainWrapper + ' ' + selectors.leftSideWrapper + ',' +
            selectors.mainWrapper + ' ' + selectors.rightSideWrapper + '{' +
                'width: 50%;' +
                'display: flex;' +
                'flex-direction: column;' +
                'align-items: center;' +
                'justify-content: center;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.leftTitle + ',' +
            selectors.mainWrapper + ' ' + selectors.rightTitle + '{' +
                'width: 60%;' +
                (isDesktop ? 'height: 60px;' : 'height: 20px;') +
                'font-weight: 450;' +
                'font-size: 14px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.leftButton + '{' +
                'background: #0069b4;' +
                'color: #ffffff;' +
                'width: 174px;' +
                'height: 70px;' +
                'display: flex;' +
                'flex-direction: column;' +
                'justify-content: center;' +
                'align-items: center;' +
                'font-size: 13px;' +
                'border-radius: 5px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.rightButton + '{' +
                'position: relative;' +
                'height: 70px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.rightButtonNumber + '{' +
                'position: absolute;' +
                'width: 100%;' +
                'font-size: 20px;' +
                'font-weight: 600;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.rightButtonImage + '{' +
                'height: 100%;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.sectionFooterWrapper + '{' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.footerImageWrapper + '{' +
                'width: 240px;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.footerImage + '{' +
                'width: 100%;' +
                'height: 100%;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.closeIcon + '{' +
                'position: absolute;' +
                'top: 0px;' +
                'right: 12px;' +
                'font-size: 36px;' +
                'color: #0069b4;' +
                'cursor: pointer;' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.closeIcon + ':after{' +
                'content: "\\d7";' +
            '}' +
            selectors.mainWrapper + ' ' + selectors.link + '{' +
                'text-decoration: none !important;' +
                'color: unset !important;' +
            '}' +
            '@media screen and (max-width: 1000px) {' +
                selectors.mainWrapper + ' ' + selectors.campaignWrapper + '{' +
                    'width: 90%;' +
                '}' +
                selectors.mainWrapper + ' ' + selectors.campaignContent + '{' +
                    'gap: 5px;' +
                '}' +
                selectors.mainWrapper + ' ' + selectors.leftButton + '{' +
                    'width: 149px;' +
                    'height: 60px;' +
                '}' +
                selectors.mainWrapper + ' ' + selectors.rightButton + '{' +
                    'height: 60px;' +
                '}' +
                selectors.mainWrapper + ' ' + selectors.header + '{' +
                    'font-size: 18px;' +
                '}' +
                selectors.mainWrapper + ' ' + selectors.subheader + '{' +
                    'font-size: 16px;' +
                '}' +
            '}' +
            '@media screen and (max-width: 1000px) and (orientation: landscape) {' +
                selectors.mainWrapper + ' ' + selectors.campaignWrapper + '{' +
                    'width: 65%;' +
                    'height: 210px;' +
                '}' +
                selectors.mainWrapper + ' ' + selectors.leftTitle + ',' +
                selectors.mainWrapper + ' ' + selectors.rightTitle + '{' +
                    (isDesktop ? 'height: 40px;' : 'height: 10px;') +
                '}' +
            '}';

            Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
        };

        self.setEvents = function () {
            Insider.eventManager.once(clickAction + '.customer:service:button:' + variationId,
                selectors.leftButton, function () {
                    self.sendCustomGoal(goalIds.agenciesButtonClick);
                });

            Insider.eventManager.once(clickAction + '.agencies:button:' + variationId, selectors.rightButton,
                function () {
                    self.sendCustomGoal(goalIds.customerServiceButtonClick);
                });

            Insider.eventManager.once(clickAction + '.close:' + variationId, selectors.closeIcon, function () {
                setTimeout(function () {
                    self.sendCustomGoal(goalIds.close);
                    self.reset();
                }, 250);
            });
        };

        self.sendCustomGoal = function (goalId) {
            Insider.campaign.updateCampaignCookie({ closed: true }, variationId);

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, goalId, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
            }
        };

        return self.init();
    });
} else {
    Insider.logger.log('Insider.__external.listenExitIntent is not a function.');
}

false;
/* OPT-105675 END */