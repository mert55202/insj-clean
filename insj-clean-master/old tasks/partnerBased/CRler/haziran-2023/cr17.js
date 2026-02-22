/* OPT-73086 START */
Insider.__external.createMiniPopupForSignupRTP1689 = function (config) {
    var variationId = config.variationId;
    var classes = {
        style: 'ins-custom-css' + variationId,
        wrapper: 'ins-overlay-' + variationId,
        popup: 'ins-popup-container-' + variationId,
        icon: 'ins-message-icon-' + variationId,
        side: 'ins-side-image-container-' + variationId,
        header: 'ins-header-' + variationId,
        messageBox: 'ins-message-box-' + variationId,
        /* OPT-78083 */
        description: 'ins-description-' + variationId,
        topPoint: 'ins-top-point-' + variationId,
        close: 'ins-close-button-' + variationId,
        hidden: 'ins-hidden-' + variationId /* OPT-118372 */
    };
    var wrapperSelector = '.' + classes.wrapper; /* OPT-85476 */
	/* OPT-113088 START */
    const positionSelector = '.dwc--SiaHeader__NavLogin';
    const loginSelector = '.dwc--SiaHeader__NavLogin a';
    /* OPT-113088 END */
    var self = this;

    self.init = function () {

        if (!(Insider.storage.localStorage.get('sp-camp-' + variationId) || {}).closed) {
            self.reset();
            self.addCss();
            self.buildHtml();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(wrapperSelector + ', .' + classes.style).remove();
        Insider.dom(loginSelector).removeClass('sp-custom-' + variationId + '-1');
    };

    self.addCss = function () {
        Insider.dom('body').append('<style class="' + classes.style + '">' +
            wrapperSelector + ' {' +
                'position: absolute;' +
                /* OPT-113088 START */
                'display: block;' +
                'top: 200%;' +
                /* OPT-113088 END */
                'width: 240px;' +
                'left: 37%;' + /* OPT-79699 */
                'z-index: 0;' + /* OPT-85476 */
                'justify-content: center; ' +
                //'border: .5px solid grey;' +
                'border-radius: 5px;' +
                'text-align: left;' +
                'box-shadow: 0 2px 8px 0 rgb(0 0 0 / 20%);' + /* OPT-78701 */
            '}' +
            '.' + classes.popup + ' { ' +
                'position: relative;' +
                'width: 100%;' +
                'height: 100%;' +
                'background-color: white;' +
                'border-radius: 4px; ' +
            '}' +
            '.' + classes.side + ' {' +
                'float: left;' +
                'height: 100%;' +
                'width: 50px;' + /* OPT-78083 */
                'border-radius: 4px;' +
                'border-top-right-radius: 44px;' +
                'border-bottom-right-radius: 44px;' +
            //'background: #00266b;' +
            '}' +
            '.' + classes.icon + ' {' +
                'height: 35px;' + /* OPT-78083 */
                'margin: 16px 10px;' +
            '}' +
            '.' + classes.topPoint + ' { ' +
                'position: absolute;' + /* OPT-78083 */
                'top: -3%;' +
                'left: 60%;' +
                'width: 5%;' +
                'height: 10%;' +
                'transform: rotateZ(45deg);' +
                'background: white;' +
                'z-index: -1;' +
            //'border: .5px solid grey;' +
            '}' +
            '.' + classes.header + ' {' +
                'width: 70%;' +
                'float: right;' +
                'display: block;' +
                'padding: 0 5px 0 0px;' +
                'font-size: 15px;' +
            '}' +
            /* OPT-78083 START */
            '.' + classes.messageBox + ' {' +
                'position: relative;' +
                'display: inline-flex;' +
                'padding-bottom: 10px;' +
                'top: -9px;' +
            '}' +
            /* OPT-78083 END */
            '.' + classes.description + ' {' +
                'width: 170px;' + /* OPT-78083 */
                'display: block;' +
                'float: right;' +
                'font-size: 12px;' +
                'margin: 0px 15px 0 5px;' + /* OPT-78083 */
                'color: #000;' + /* OPT-113088 */
            '}' +
            '.' + classes.close + '{' +
                'position: sticky;' +
                'bottom: 100%;' +
                'width: 13px;' +
                'height: 13px;' +
                'margin: 5px;' +
                'float: right;' +
                'z-index: 60;' + /* OPT-78083 */
                'cursor: pointer;' +
                'border-radius: 6px;' +
                'font-size: 8.5px;' +
                'text-align: center;' +
            '}' +
            /* OPT-118372 START */
            `.${ classes.hidden } {
                opacity: 0 !important;
            }</style>`);
            /* OPT-118372 END */
    };

    self.buildHtml = function () {
        var animationClass = 'animate__animated animate__slideInDown'; /* OPT-85476 */

        var html =
            '<div class="' + classes.wrapper + ' ' + animationClass + '">' + /* OPT-85476 */
            '<div class="' + classes.popup + '">' +
            '<div class="' + classes.close + '">' +
            '<img src="/saar5/_desktop/Insider/CloseButton.png" width="14px" height="14px">' +
            '</div>' +
            '<div class="' + classes.side + '">' +
            '<img class="' + classes.icon + '" src="' + config.icon + '">' +
            '</div>' +
            '<div class="' + classes.topPoint + '"></div>' +
            '<div class="' + classes.messageBox + '">' + /* OPT-78083 */
            //'<span class="' + classes.header + '">' + config.header + '</span>' +
            '<span class="' + classes.description + '">' + config.description + '</span>' +
            '</div></div></div>';

        Insider.fns.onElementLoaded(positionSelector, function () {
            Insider.dom(positionSelector).append(html); /* OPT-113088 */

            Insider.dom(loginSelector).addClass('sp-custom-' + variationId + '-1');
        }).listen();

        /* OPT-85476 START */
        setTimeout( function () {
            Insider.dom(wrapperSelector).removeClass(animationClass);
        }, 500);
        /* OPT-85476 END */

        /* OPT-118372 START */
        Insider.dom('.user-summary-panel-container').addClass(classes.hidden);
        /* Insider.dom('.kf-log-in-container').remove(); */
        /* OPT-118372 END */
    };

    self.setEvents = function () {
        var headerHeight = Insider.dom('.header-main').height();
        var $popup = Insider.dom(wrapperSelector);
        var isFadeOut = false;

        Insider.eventManager.once('scroll.ins:is:fade:out:added' + variationId, window, function () {
            if (window.scrollY > headerHeight && !isFadeOut) {
                $popup.fadeOut();
                isFadeOut = true;
            }

            if (window.scrollY + $popup.height() + 50 < headerHeight + $popup.height() && isFadeOut) {
                /* OPT-78083 */
                $popup.fadeIn();
                isFadeOut = false;
            }
        });

        Insider.eventManager.once('click.ins:close:button:clicked:' + variationId, '.' + classes.close, function () {
            var campaignStorageValue = Insider.storage.localStorage.get('sp-camp-' + variationId) || {};

            self.reset();

            campaignStorageValue.closed = true;

            Insider.storage.localStorage.set({
                name: 'sp-camp-' + variationId,
                value: campaignStorageValue,
                expires: 14
            });
        });
    };

    /* OPT-78701 START */
    setTimeout(function () {
        if (!Insider.dom(wrapperSelector).exists()) { /* OPT-85476 */
            self.init();
        }
    }, 750);
    /* OPT-78701 END */
};
/* OPT-73086 END */

true; /* OPT-115891 */