/* OPT-59225 Start */
Insider.__external.setIframeStyle61291 = function (builderId) {
    var self = {};
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var iframeSelector = '.sp-fancybox-iframe-' + variationId;
    var fancyboxWrapperSelector = '.sp-fancybox-wrap-' + variationId;
    var classes = {
        overlay: 'ins-overlay-filter-black-' + variationId,
        boxModal: 'ins-box-modal-' + variationId,
        styleWrapper: 'ins-custom-style-' + variationId,
    };

    self.init = function () {
        if (!isControlGroup) {
            self.reset();
            self.addCss();

            setTimeout(function () {
                self.setIframeCss();
            }, 2000);
        }
    };

    self.reset = function () {
        Insider.dom('.' + classes.styleWrapper + ', .' + classes.overlay).remove();
    };

    self.addCss = function () {
        var styleTag =
            '.' + classes.overlay + ' {' +
            '   width: 100%;' +
            '   height: 100%;' +
            '   position: fixed;' +
            '   top: 0px;' +
            '   left: 0px;' +
            '   z-index: 1031;' +
            '   background-color: rgba(0, 0, 0, 0.25);' +
            '   backdrop-filter: blur(3px);' +
            '   -webkit-backdrop-filter: blur(3px);' +
            '}' +
            '.' + classes.boxModal + ' {' +
            '   margin: 0 1px 0 0;' +
            '   border-radius: 14px !important;' +
            '   box-shadow: rgb(0 0 0 / 10%) 0px 7px 44px 6px !important;' +
            '   background-color: white;' +
            '}';

        Insider.dom('head').append('<style class="' + classes.styleWrapper + '">' + styleTag + '</style>');
    };

    self.setIframeCss = function () {
        Insider.fns.onElementLoaded(iframeSelector, function () {
            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

            Insider.dom(fancyboxWrapperSelector).before('<div class="' + classes.overlay + '"></div>');

            Insider.dom(fancyboxWrapperSelector).addClass(classes.boxModal);

            var target = (Insider.dom(iframeSelector).getNode(0) || {}).contentWindow;

            target && Insider.fns.pm({
                target: target,
                type: 'provider',
                message: {
                    data: JSON.stringify({
                        variationId: variationId,
                    }),
                    callback: encodeURI(function (pmData) {
                        sQuery('div[id^="close-button"]').html('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"> ' +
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

                        var style = '<style class="ins-custom-style-' + pmData.variationId + '">' +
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
                            '    .ins-box-title {' +
                            '        font-family: Maxis-ExtraBold !important;' +
                            '        letter-spacing: normal !important;' +
                            '    }' +
                            '      ' +
                            '    .ins-box-content {' +
                            '        font-family: Maxis !important;' +
                            '        color: #000000 !important;' +
                            '        width: 297px !important;' +
                            '    }' +
                            '      ' +
                            '    .ins-buttons-left {' +
                            '        left: 40px !important;' +
                            '    }' +
                            '      ' +
                            '    .ins-button {' +
                            '        font-family: Maxis-Bold !important;' +
                            '        letter-spacing: 1.5px !important;' +
                            '        font-weight: bold !important;' +
                            '    }' +
                            '   .ins-wrap-close-button {' +
                            '       left: 91% !important;' +
                            '       top: 7% !important;' +
                            '   }' +
                            '</style>';

                        sQuery('.ins-custom-style-' + pmData.variationId).remove();

                        sQuery('head').append(style);

                        sQuery('div[id^="wrap-text"] div[id^="text"]:first').addClass('ins-box-title');
                        sQuery('div[id^="wrap-text"] div[id^="text"]:gt(0)').addClass('ins-box-content');
                        sQuery('div[id^="wrap-button"]').addClass('ins-buttons-left');
                        sQuery('div[id^="wrap-button"] div[id^="button"]:eq(0)').addClass('ins-button');
                        sQuery('div[id^="wrap-button"] div[id^="button"]:eq(1)').addClass('ins-button');
                        sQuery('div[id^="wrap-close-button"]').addClass('ins-wrap-close-button');
                    })
                }
            });
        }).listen();
    };

    self.init();
};

true;
/* OPT-59225 End */
set CSS Bid - 728
/* OPT-61291 START */
var builderId = 726;

if (Insider.fns.isFunction(Insider.__external.setIframeStyle61291)) {
    Insider.__external.setIframeStyle61291(builderId);
}

true;
/* OPT-61291 END */