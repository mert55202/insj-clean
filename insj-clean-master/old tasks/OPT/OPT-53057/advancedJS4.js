var radialMenuOptionsCount = 0; //#{{Radial Menu Options Count}};
var previewWrapperSelector = '.ins-preview-wrapper-' + camp.id;
var selectors = {
    radialMenuMainContainer: previewWrapperSelector + ' .ins-radial-menu-container',
    radialMenuWrapper: '.ins-radial-menu-wrapper',
    radialMenuAnimationElement: '.ins-radial-menu-main-button-wrapper',
    radialMenuOption: previewWrapperSelector + ' .ins-radial-menu-option',
    notSelectedRadialOptions: '.ins-radial-menu-option:not(:lt(' + radialMenuOptionsCount + '))'
};
var classes = {
    previewWrapperCentered: 'ins-transform-wrapper-to-center',
    radialMenuAnimation: 'ins-radial-menu-animation',
    radialMenuOpened: 'ins-radial-menu-opened',
    previewWrapperTransition: 'ins-wrapper-transition-class'
};
var isOnActionBuilder = camp.id === 0;
var $previewWrapper;
var $radialMenuWrapper;

var initializeRadialMenu = function () {
    $previewWrapper = sQuery(previewWrapperSelector);
    $radialMenuWrapper = $previewWrapper.find(selectors.radialMenuWrapper);

    addClassAccordingToOptionCount();
    removeNotVisibleOptions();
    setEvents();
    setAnimationForPreview();
};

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

    $radialMenuWrapper.addClass('ins-radial-menu-with-' + className + '-options');
};

var removeNotVisibleOptions = function () {
    $previewWrapper.find(selectors.notSelectedRadialOptions).remove();
};

var setEvents = function () {
    var $radialMenuAnimation = $previewWrapper.find(selectors.radialMenuAnimationElement);

    /* Animation event */
    sQuery(document)
        .off('click.radial:menu:toggle:' + camp.id, selectors.radialMenuMainContainer)
        .on('click.radial:menu:toggle:' + camp.id, selectors.radialMenuMainContainer, function (event) {
            var isRadialMenuOpened = $previewWrapper.hasClass(classes.previewWrapperCentered);
            var isCloseButtonClicked = event.target.getAttribute('class').indexOf('ins-radial-menu-close') > -1;

            if (isOnActionBuilder && isRadialMenuOpened && !isCloseButtonClicked) {
                return false;
            }

            if (isRadialMenuOpened) {
                $radialMenuAnimation.addClass(classes.radialMenuAnimation);
                $radialMenuWrapper.removeClass(classes.radialMenuOpened);
                $previewWrapper.removeClass(classes.previewWrapperCentered);

                /* OPT-53057 Start */
                if (Insider.dom(event.target).closest('[data-element-name="Option 2"]').exists()) {
                    var $chatBot = (((Insider.dom('iframe[id^="jetlinkWidgetFrame"]').nodes[0] || {}).contentWindow || {}).document ||
						window.document).getElementsByClassName('jetlink-open');

                    jQuery($chatBot).click();
                    Insider.dom('#ins-frameless-overlay[data-camp-id="' + camp.id + '"]').click();
                } else if (Insider.dom(event.target).closest('[data-element-name="Option 5"]').exists()) {
                    var $img = (((Insider.dom('iframe[title="Usabilla Feedback Button"]').nodes[0] || {}).contentWindow || {}).document ||
						window.document).getElementsByTagName('img');

                    Insider.dom($img[0]).click();
                    Insider.dom('#ins-frameless-overlay[data-camp-id="' + camp.id + '"]').click();
                }
                /* OPT-53057 End */

                /* Radial Menu Animation Transition duration is 0.25s */
                setTimeout(function () {
                    $previewWrapper.removeClass(classes.previewWrapperTransition);
                }, 250);
            } else {
                $previewWrapper.addClass(classes.previewWrapperTransition + ' ' + classes.previewWrapperCentered);

                /* Radial Menu Animation Transition duration is 0.25s */
                setTimeout(function () {
                    $radialMenuWrapper.toggleClass(classes.radialMenuOpened);
                    $radialMenuAnimation.addClass(classes.radialMenuAnimation);
                }, 250);
            }

            /* Animation duration for radial menu is 0.9s */
            setTimeout(function () {
                $radialMenuAnimation.removeClass(classes.radialMenuAnimation);
            }, 900);
        });

    sQuery(document)
        .off('click.menu:option:stop:propagation:' + camp.id, selectors.radialMenuOption)
        .on('click.menu:option:stop:propagation:' + camp.id, selectors.radialMenuOption, function (event) {
            event.stopPropagation();
        });

    sQuery(document).on('framelessInited' + camp.id, initializeRadialMenu);
};

var setAnimationForPreview = function () {
    if (camp.id === 0) {
        sQuery(selectors.radialMenuMainContainer).click();
    }
};

initializeRadialMenu();
