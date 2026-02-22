/* OPT-61291 START */
Insider.__external.setMobileFibreStyle61291 = function (builderId) {
    var self = {};
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var classes = {
        styleWrapper: 'ins-custom-style-' + variationId,
        boxShadow: 'ins-box-shadow-' + variationId,
        closeButton: 'ins-wrap-close-button-' + variationId,
        marginReset: 'ins-m-0-' + variationId,
        ctaButtons: 'ins-cta-button-' + variationId,
        cancelButton: 'ins-cancel-button-' + variationId,
        title: 'ins-box-title-' + variationId,
        strong: 'ins-strong-' + variationId,
        content: 'ins-box-content-' + variationId,
    };

    self.init = function () {
        if (!isControlGroup) {
            self.reset();
            self.addCss();
            self.setEvent();
        }
    };

    self.reset = function () {
        Insider.dom('.' + classes.styleWrapper).remove();
    };

    self.addCss = function () {
        var styleTag =
            '    @font-face {' +
            '        font-family: "Maxis";' +
            '        src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/maxismy/Maxis-Regular.otf");' +
            '    }' +
            '  ' +
            '    @font-face {' +
            '        font-family: "Maxis-Bold";' +
            '        src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/maxismy/Maxis-Bold.otf");' +
            '    }' +
            '  ' +
            '    @font-face {' +
            '        font-family: "Maxis-ExtraBold";' +
            '        src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/maxismy/Maxis-ExtraBold.otf");' +
            '    }' +
            '.' + classes.boxShadow + ' {' +
            '   box-shadow: rgb(0 0 0 / 10%) 0px 7px 44px 6px !important;' +
            '}' +
            '.' + classes.title + ' {' +
            '    font-family: Maxis-ExtraBold !important;' +
            '    font-weight: normal !important;' +
            '    font-size: 20px !important;' +
            '    margin: 20px 5% 20px 5px !important;' +
            '}' +
            '  ' +
            '.' + classes.content + ' {' +
            '    font-family: Maxis !important;' +
            '    color: #000000 !important;' +
            '    font-weight: 500 !important;' +
            '    line-height: 23px !important;' +
            '}' +
            '  ' +
            '.' + classes.strong + ' {' +
            '    font-weight: 800 !important;' +
            '}' +
            '  ' +
            '.' + classes.ctaButtons + ' {' +
            '    letter-spacing: 1.5px !important;' +
            '}' +
            '.' + classes.closeButton + '{' +
            '   left: 87% !important;' +
            '}';

        Insider.dom('head').append('<style class="' + classes.styleWrapper + '">' + styleTag + '</style>');
    };

    self.setEvent = function () {
        Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId + ' .ins-message-box-container', function () {
            Insider.dom('div[id^="close-button"]').html('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"> ' +
                '<g fill="none" fill-rule="evenodd">' +
                '<g fill="#000" fill-rule="nonzero">' +
                '<g>' +
                '<g>' +
                '<g>' +
                '<path d="M.287.287c.353-.353.909-.38 1.293-.082l.093.082 14.04 14.04c.383.383.383 1.003 0 1.386-.353.353-.909.38-1.293.082l-.093-.082L.287 1.673C-.096 1.29-.096.67.287.287z" transform="translate(-891 -365) translate(514 345) translate(357) translate(20 20)"/>' +
                '<path d="M14.327.287c.383-.383 1.003-.383 1.386 0 .353.353.38.909.082 1.293l-.082.093-14.04 14.04c-.383.383-1.003.383-1.386 0-.353-.353-.38-.909-.082-1.293l.082-.093L14.327.287z" transform="translate(-891 -365) translate(514 345) translate(357) translate(20 20)"/>' +
                '</g>' +
                '</g>' +
                '</g>' +
                '</g>' +
                '</g>' +
                '</svg>');

            Insider.dom('#ins-frameless-overlay').css('opacity', '1');
            Insider.dom('div[id^="wrap-text"]:first').css('margin', '0');

            Insider.dom('.ins-notification-content-' + variationId).addClass(classes.boxShadow);
            Insider.dom('div[id^="wrap-close-button"]').addClass(classes.closeButton);
            Insider.dom('div[id^="wrap-text"] div[id^="text"]:first').addClass(classes.title);
            Insider.dom('div[id^="wrap-text"] div[id^="text"]:gt(0)').addClass(classes.content);
            Insider.dom('div[id^="wrap-text"] div[id^="text"]:gt(0) b').addClass(classes.strong);
            Insider.dom('div[id^="wrap-button"] div[id^="button"]').addClass(classes.ctaButtons);
        }).listen();
    };

    self.init();
};

true;
/* OPT-61291 END */

set CSS Bid - 728
/* OPT-61291 START */
var builderId = 726;

if (Insider.fns.isFunction(Insider.__external.setMobileFibreStyle61291)) {
    Insider.__external.setMobileFibreStyle61291(builderId);
}

true;
/* OPT-61291 END */


// var tickHtml = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">' +
//     '    <g fill="none" fill-rule="evenodd">' +
//     '        <g>' +
//     '            <g>' +
//     '                <g>' +
//     '                    <g transform="translate(-35 -253) translate(15 169) translate(20 40) translate(0 44)">' +
//     '                        <circle cx="10" cy="10" r="10"/>' +
//     '                        <path fill="#40C706" fill-rule="nonzero" d="M16.997 5.275c.524-.425 1.296-.35 1.725.169.41.495.359 1.217-.104 1.65l-.066.058-10.547 8.573c-.478.388-1.17.36-1.615-.053l-.062-.062-4.002-4.286c-.46-.492-.43-1.26.067-1.715.475-.435 1.205-.427 1.67.005l.062.062 3.218 3.447 9.654-7.848z"/>' +
//     '                    </g>' +
//     '                </g>' +
//     '            </g>' +
//     '        </g>' +
//     '    </g>' +
//     '</svg>';

/* OPT-61291 START */
Insider.__external.setMobileFibreStyle61291 = function (builderId) {
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId + ' .ins-message-box-container', function () {
        Insider.dom('.ins-notification-content-' + variationId).css('box-shadow', 'rgb(0 0 0 / 10%) 0px 7px 44px 6px');
        Insider.dom('#ins-frameless-overlay').css('opacity', '1');
        Insider.dom('div[id^="close-button"]').html('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"> ' +
            '<g fill="none" fill-rule="evenodd">' +
            '<g fill="#000" fill-rule="nonzero">' +
            '<g>' +
            '<g>' +
            '<g>' +
            '<path d="M.287.287c.353-.353.909-.38 1.293-.082l.093.082 14.04 14.04c.383.383.383 1.003 0 1.386-.353.353-.909.38-1.293.082l-.093-.082L.287 1.673C-.096 1.29-.096.67.287.287z" transform="translate(-891 -365) translate(514 345) translate(357) translate(20 20)"/>' +
            '<path d="M14.327.287c.383-.383 1.003-.383 1.386 0 .353.353.38.909.082 1.293l-.082.093-14.04 14.04c-.383.383-1.003.383-1.386 0-.353-.353-.38-.909-.082-1.293l.082-.093L14.327.287z" transform="translate(-891 -365) translate(514 345) translate(357) translate(20 20)"/>' +
            '</g>' +
            '</g>' +
            '</g>' +
            '</g>' +
            '</g>' +
            '</svg>');

        Insider.dom('div[id^="wrap-close-button"]').css('left', '87%');

        var style = '<style class="ins-custom-style-' + variationId + '">' +
            '    @font-face {' +
            '        font-family: "Maxis";' +
            '        src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/maxismy/Maxis-Regular.otf");' +
            '    }' +
            '  ' +
            '    @font-face {' +
            '        font-family: "Maxis-Bold";' +
            '        src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/maxismy/Maxis-Bold.otf");' +
            '    }' +
            '  ' +
            '    @font-face {' +
            '        font-family: "Maxis-ExtraBold";' +
            '        src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/maxismy/Maxis-ExtraBold.otf");' +
            '    }' +
            '</style>';

        Insider.dom('.ins-custom-style-' + variationId).remove();

        Insider.dom('head').append(style);

        Insider.dom('div[id^="wrap-close-button"]').css('left', '87%');
        Insider.dom('div[id^="wrap-text"]:first').css('margin', '0');
        Insider.dom('div[id^="wrap-text"] div[id^="text"]:first').css({ 'font-family': 'Maxis', 'font-weight': '800', 'font-size': '20px', 'margin': '20px 5%' });
        Insider.dom('div[id^="wrap-text"] div[id^="text"]:gt(0)').css({ 'line-height': '23px', 'font-weight': '500' });
        Insider.dom('div[id^="wrap-text"] div[id^="text"]:gt(0) b').css('font-weight', '800');
        Insider.dom('div[id^="wrap-button"] div[id^="button"]:eq(0)').css({ 'font-family': 'Maxis', 'font-size': '14px', 'letter-spacing': '2px', 'font-weight': 'bold' });
        Insider.dom('div[id^="wrap-button"] div[id^="button"]:eq(1)').css({ 'font-family': 'Maxis-Bold', 'font-size': '14px', 'letter-spacing': '2px', 'font-weight': '500' });
    }).listen();
};

true;
/* OPT-61291 END */