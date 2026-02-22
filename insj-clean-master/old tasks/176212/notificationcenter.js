var initNotificationCenter = function () {
    var mainContainer = Insider.dom('.ins-notification-center-wrapper');
    var contentContainer = mainContainer.find('.ins-notification-center-content');
    var previewContainer = mainContainer.closest('.ins-preview-wrapper');
    var badgeElement = mainContainer.find('.ins-notification-center-button-count');
    var isOnAPI = camp.id !== 0;

    Insider.eventManager
        .off('click.notificationCenter', '.ins-notification-center-button-img-wrapper')
        .on('click.notificationCenter', '.ins-notification-center-button-img-wrapper', function () {
            contentContainer.toggleClass('ins-notification-center-closed');

            if (isOnAPI) {
                badgeElement.hide();
            }
        });

    if (isOnAPI) {
        if (!contentContainer.hasClass('ins-notification-center-closed')) {
            contentContainer.addClass('ins-notification-center-closed');
        }

        if (mainContainer.hasClass('ins-notification-center-content-rtl')) {
            mainContainer.removeClass('ins-notification-center-content-rtl');
        }
    }

    var rightToLeftLangList = [
        'ar_AE',
        'ar_AR',
        'ar_EG',
        'ar_ME',
        'ar_SA',
        'fa_FA',
        'ur_UR'
    ];

    if (rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1) {
        mainContainer.addClass('ins-notification-center-content-rtl');
        Insider.dom('.ins-notification-center-wrapper').attr('dir', 'ltr');
    }

    var positionToSelectedElement = function () {
       if (typeof camp.locationConfig.relativePosition.element !== 'undefined') {
            const selectedElement = Insider.dom(camp.locationConfig.relativePosition.element);

            if (!selectedElement.exists()) {
                return false;
            }

            previewContainer.css({
                position: 'unset', /* OPT-176212 */
                left: `${ selectedElement.offset().left }px`,
                top: `${ selectedElement.offset().top }px`
            });
        }

        /* OPT-176212 START */
        Insider.fns.onElementLoaded('#mini-cart', ($minicart) => {
            $minicart.after(previewContainer);

            previewContainer.css('display', 'block', 'important');
        }).listen();
        /* OPT-176212 END */
    };

    positionToSelectedElement();

    Insider.eventManager.off('resize.insFrameless', window).on('resize.insFrameless', window, function () {
        positionToSelectedElement();
    });
};

initNotificationCenter();

Insider.eventManager.on('framelessInited-notification-center', initNotificationCenter);
