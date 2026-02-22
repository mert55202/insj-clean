/* ZEN-62805 START */
(function () {
    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 204 : 205;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId) || 0;
    var exitIntentEventNamespace = 'mouseout.exit:intent:' + variationId;
    var storageName = 'ins-exit-intent-done-opt-107427'; /* OPT-107427 */

    if (!Insider.campaign.isControlGroup(variationId)) { /* ZEN-81766 */
        if (isDesktop) {
            setTimeout(function () {
                Insider.eventManager.once(exitIntentEventNamespace, window, function (event) {
                    if (!event.toElement && !event.relatedTarget && event.clientY <= 0
                            && !Insider.storage.session.get(storageName)) { /* OPT-107427 */
                        Insider.dom('.chatbubble.glow').click();
                        setTimeout(function () {
                            if (!Insider.dom('.ins-bubble-' + variationId).exists()) {
                                Insider.dom('.bubble > p').addClass('ins-bubble-' + variationId);
                                Insider.dom('.ins-bubble-' + variationId).text('Merhaba ben akıllı bankacılık robotunuz INGo! E turuncu sayfasını incelediğinizi gördüm. Yatırım fonu da alarak ilk kez e-Turuncu Hesap açıp %22,00’ye varan faiz oranları ile birikimlerinizi değerlendirebilirsiniz. Size başka nasıl yardımcı olabilirim?');
                                Insider.dom('.bubble > p').append('<img src="/assets/img/emoji/1f642.png" alt="" class="emoji">');
                            }
                        }, 1500);

                        Insider.campaign.custom.show(variationId);

                        var clickEventAction = isDesktop ? 'click' : 'touchend';

                        Insider.eventManager.once(clickEventAction + '.gönder:button:' + variationId, '.button-send', function () {
                            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                                Insider.__external.sendCustomGoal(builderId, 223, true);
                            } else {
                                Insider.logger.log('Insider.__external.sendCustomGoal is not defined');
                            }
                        });

                        /* OPT-107427 START */
                        Insider.storage.session.set({
                            name: storageName,
                            value: true,
                        });
                        /* OPT-107427 END */
                    }
                });
            }, 5000);
        } else {
            var onFastScroll = function (callback) {
                var lastOffset = Insider.dom(window).scrollTop();
                var lastDate = new Date().getTime();
                var listeningScrollDirection = 'Up';
                var isRun = false;
                var scrollEvent = 'scroll.ins-';

                Insider.eventManager.once(scrollEvent, window, function (event) {
                    var delayInMs = event.timeStamp - lastDate;
                    var offset = event.target.scrollingElement.scrollTop - lastOffset;
                    var speedPerMs = offset / delayInMs;

                    if (!isRun && listeningScrollDirection === 'Up' && speedPerMs < -4) {
                        isRun = true;
                        Insider.eventManager.off(scrollEvent);
                        callback();
                    }
                    lastDate = event.timeStamp;
                    lastOffset = event.target.scrollingElement.scrollTop;
                });
            };

            setTimeout(function () {
                onFastScroll(function () {
                    if (!Insider.storage.session.get(storageName)) { /* OPT-107427 */
                        Insider.dom('.chatbubble.glow').click();

                        setTimeout(function () {
                            if (!Insider.dom('.ins-bubble-' + variationId).exists()) {
                                Insider.dom('.bubble > p').addClass('ins-bubble-' + variationId);
                                Insider.dom('.ins-bubble-' + variationId).text('Merhaba ben akıllı bankacılık robotunuz INGo! E turuncu sayfasını incelediğinizi gördüm. Yatırım fonu da alarak ilk kez e-Turuncu Hesap açıp %22,00’ye varan faiz oranları ile birikimlerinizi değerlendirebilirsiniz. Size başka nasıl yardımcı olabilirim?');
                                Insider.dom('.bubble > p').append('<img src="/assets/img/emoji/1f642.png" alt="" class="emoji">');
                            }
                        }, 1500);

                        Insider.campaign.custom.show(variationId);

                        var clickEventAction = isDesktop ? 'click' : 'touchend';

                        Insider.eventManager.once(clickEventAction + '.gönder:button:' + variationId, '.button-send', function () {
                            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                                Insider.__external.sendCustomGoal(builderId, 223, true);
                            } else {
                                Insider.logger.log('Insider.__external.sendCustomGoal is not defined');
                            }
                        });

                        /* OPT-107427 START */
                        Insider.storage.session.set({
                            name: storageName,
                            value: true,
                        });
                        /* OPT-107427 END */
                    }
                });
            }, 5000);
        }
    } else {
        Insider.campaign.custom.show(variationId);
        var clickEventAction = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(clickEventAction + '.gönder:button:' + variationId, '.button-send', function () {
            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 223, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not defined');
            }
        });
    }
})();

false;
/* ZEN-62805 END */