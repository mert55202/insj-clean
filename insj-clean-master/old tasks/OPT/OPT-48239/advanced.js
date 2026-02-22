var radialMenuOptionsCount = #{{Radial Menu Options Count}};
var elements = {
    radialMenuMainContainer: '.ins-radial-menu-container',
    radialMenuWrapper: '.ins-radial-menu-wrapper',
    radialMenuAnimationElement: '.ins-radial-menu-main-button-wrapper',
    previewWrapper: '.ins-preview-wrapper-' + camp.id,
    radialOption: '.ins-radial-menu-option', /* OPT-48239 START-END */
    previewWrapperCentered: 'ins-transform-wrapper-to-center',
    radialMenuAnimation: 'ins-radial-menu-animation',
    radialMenuOpened: 'ins-radial-menu-opened',
    previewWrapperTransition: 'ins-wrapper-transition-class'
};

var $overlayElement = Insider.dom('#ins-frameless-overlay[data-camp-id=' + camp.id +']'); /* OPT-44484 */
var isOnActionBuilder = camp.id === 0;

var initiliazeRadialMenu = function () {
    resetAnimation(); /* OPT-48239 START-END */
    addClassAccordingToOptionCount();
    removeNotVisibleOptions();
    setEvents();
    setAnimationForPreview();
};

/* OPT-48239 START */
var resetAnimation = function () {
    $overlayElement.hide(); /* OPT-44484 */
    
    if(Insider.dom(elements.radialMenuWrapper).hasClass(elements.radialMenuOpened)) {
        Insider.dom(elements.radialMenuWrapper).removeClass(elements.radialMenuOpened);
    }
}
/* OPT-48239 END */
var addClassAccordingToOptionCount = function () {
    var className = 'six';

    switch (radialMenuOptionsCount) {
        case 5:
            className = 'five';
            break;
        case 4:
            className = 'four';
            break;
        case 3:
            className = 'three';
            break;
        case 2:
            className = 'two';
            break;
    }

    sQuery(elements.radialMenuWrapper).addClass('ins-radial-menu-with-' + className + '-options');
};

var removeNotVisibleOptions = function () {
    sQuery(elements.radialOption + ':not(:lt(' + radialMenuOptionsCount + '))' /* OPT-48239 START-END */).remove(); 
};

var setEvents = function () {
    /* Animation event */
    Insider.eventManager.once('touchend.insTriggerRadial', '.ins-radial-menu-container', function (event) {
        event.preventDefault(); /* OPT-48239 START-END */

        var $previewWrapper = sQuery(elements.previewWrapper);
        var $animationElement = sQuery(elements.radialMenuAnimationElement);
        var $radialMenuWrapper = sQuery(elements.radialMenuWrapper);
        var isRadialMenuOpened = $previewWrapper.hasClass(elements.previewWrapperCentered);
        var isCloseButtonClicked = event.target.getAttribute('class').indexOf('ins-radial-menu-close') > -1;

        if (isOnActionBuilder && isRadialMenuOpened && !isCloseButtonClicked) {
            return false;
        }

        if (isRadialMenuOpened) {
            $animationElement.addClass(elements.radialMenuAnimation);
            $radialMenuWrapper.removeClass(elements.radialMenuOpened);
            $previewWrapper.removeClass(elements.previewWrapperCentered);

            $overlayElement.hide(); /* OPT-44484 */

            /* Radial Menu Animation Transition duration is 0.25s */
            setTimeout(function () {
                $previewWrapper.removeClass(elements.previewWrapperTransition);
            }, 250);
        } else {
            $previewWrapper.addClass(elements.previewWrapperTransition + ' ' + elements.previewWrapperCentered);

            $overlayElement.show(); /* OPT-44484 */

            /* Radial Menu Animation Transition duration is 0.25s */
            setTimeout(function () {
                $radialMenuWrapper.toggleClass(elements.radialMenuOpened);
                $animationElement.addClass(elements.radialMenuAnimation);
            }, 250);
        }

        /* Animation duration for radial menu is 0.9s */
        setTimeout(function () {
            $animationElement.removeClass(elements.radialMenuAnimation);

            /* OPT-48239 START */
            if(Insider.dom(event.target).closest(elements.radialOption).exists() && event.target.href){
                window.location.assign(event.target.href);
            }
            /* OPT-48239 END */
        }, 900);
    });

    Insider.eventManager.once('touchend.insRadialOptions', elements.radialOption, /* OPT-48239 START-END */ function (event) {
        event.stopPropagation();
    });

    sQuery(document).on('framelessInited' + camp.id, initiliazeRadialMenu);
};

var setAnimationForPreview = function () {
    if (camp.id === 0) {
        sQuery(elements.radialMenuMainContainer).click();
    }
};

initiliazeRadialMenu();

























