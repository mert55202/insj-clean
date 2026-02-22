var initNotificationCenter = function () {
    var mainContainer = sQuery('.ins-notification-center-wrapper');
    var contentContainer = mainContainer.find('.ins-notification-center-content');
    var previewContainer = mainContainer.closest('.ins-preview-wrapper');
    var badgeElement = mainContainer.find('.ins-notification-center-button-count');

    sQuery('body').off('click.notificationCenter', '.ins-notification-center-button-img-wrapper')
        .on('click.notificationCenter', '.ins-notification-center-button-img-wrapper', function () {
            contentContainer.toggleClass('ins-notification-center-closed');
            badgeElement.hide();
        });

    if (camp.id !== 0) {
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

    if (rightToLeftLangList.indexOf(spApi.getLang()) > -1) {
        mainContainer.addClass('ins-notification-center-content-rtl');
        sQuery('.ins-notification-center-wrapper').attr('dir', 'ltr');
    }

    var positionToSelectedElement = function () {
        if (typeof camp.locationConfig.relativePosition.element !== 'undefined') {
            var selectedElement = sQuery(camp.locationConfig.relativePosition.element);

            if (!selectedElement.exists()) {
                return false;
            }

            /* OPT-58320 START */
            previewContainer.css({
                position: 'fixed',
                left: (selectedElement.offset().left - 50) + 'px',
                top: (selectedElement.offset().top - 10) + 'px'
            });

            selectedElement.addClass('ins-padding-right-opt-58320');
            /* OPT-58320 END */
        }
    };

    positionToSelectedElement();

    sQuery(window).off('resize.insFrameless').on('resize.insFrameless', function() {
        positionToSelectedElement();
    });
};

initNotificationCenter();

sQuery(document).on('framelessInited-notification-center', initNotificationCenter);
