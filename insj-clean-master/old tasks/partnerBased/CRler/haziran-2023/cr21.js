/* OPT-116887 START */
Insider.__external.customPopUpMessage116887 = function (configuration) {
    'use strict';

    var self = {};
    var isMobile = Insider.browser.isMobile();
    var builderId = configuration.builderId;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    var classes = {
        wrapper: 'ins-custom-wrapper-' + variationId,
        gifContainer: 'ins-custom-gif-container-' + variationId,
        popUpContainer: 'ins-custom-pop-up-container-' + variationId,
        popUp: 'ins-custom-pop-up-' + variationId,
        closeButton: 'ins-custom-close-button-' + variationId,
        hide: 'ins-custom-hide-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
        style: 'ins-custom-banner-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        if (variationId) {
            if (!isControlGroup) {
                self.reset();
                self.buildCss();
                self.buildHtml();
                self.setEvents();
            }

            self.showCampaign();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
    };

    self.buildCss = function () {
        var style =
        selectors.wrapper + ' {' +
            'float: right;' +
            'position: fixed;' +
            'bottom: 0;' +
            'right: 0;' +
            'display: flex;' +
            'align-items: flex-end;' +
            'justify-content: flex-end;' +
            'padding: 10px 6.5px;' +
            'z-index: 99;' +
        '}' +
        selectors.gifContainer + ' {' +
            'position: sticky;' +
            'float: right;' +
            'cursor: pointer;' +
            'height: 94px;' +
            'width: 77px;' +
            'left: 12px;' +
            'top: 4px;' +
            'border-radius: 0px;' +
        '}' +
        selectors.popUpContainer + ' {' +
            'display: flex;' +
            'width: 320px;' +
            'cursor: pointer;' +
            'flex-direction: row;' +
            'height: max-content;' +
            'float: right;' +
            'position: relative;' +
        '}' +
        selectors.popUpContainer + ' img {' +
            'position: absolute;' +
            'top: -15px;' +
            'left: -20px;' +
            'width: 55px;' +
        '}' +
        selectors.closeButton + ' {' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'width: 23px;' +
            'height: 23px;' +
            'border-radius: 100% !important;' +
            'background-color: #939CA3;' +
            'color: #ffffff;' +
            'float: right;' +
            'padding: 6px;' +
            'font-size: 35px;' +
            'bottom: 25px;' +
            'position: relative;' +
            'right: 20px;' +
            'margin-left: 8px;' +
            'transform: rotate(45deg);' +
        '}' +
        selectors.hide + ' {' +
            'display: none;' +
        '}' +
        selectors.gifContainer + ' img {' +
            'max-width: 100% !important;' +
        '}' +
        selectors.popUp + ' {' +
            'display: flex;' +
            'width: max-content;' +
            'height: max-content;' +
            'min-height: 135px;' +
            'flex-direction: column;' +
            'justify-content: center;' +
            'align-items: center;' +
            'font-size: 16px;' +
            'font-family: Roboto,Helvetica,Arial,sans-serif;' +
            'font-weight: 400;' +
            'line-height: 24px;' +
            'text-align: center;' +
            'color: #444B52;' +
            'background-color: #fff;' +
            'border-radius: 20px;' +
            'border: 3px solid #CB1C22;' +
            'padding: 15px !important;' +
            'overflow: hidden;' +
        '}' +
        selectors.popUp + ' p {' +
            'font-size: 18px !important;' +
            'line-height: 24px !important;' +
            'margin: unset !important;' +
            'padding-bottom: 10px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var letterGif = 'https://image.useinsider.com/fptshop/defaultImageLibrary/letter-1679039633.gif';
        var bellImage = 'https://image.useinsider.com/fptshop/defaultImageLibrary/speaker-03-02%201-1679268842.png';

        var html =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.gifContainer + ' ' + classes.goal + '">' +
                '<img src="' + letterGif + '">' +
            '</div>' +
            '<div class="' + classes.popUpContainer + ' ' + classes.hide + '">' +
                '<img src="' + bellImage + '">' +
                '<div class="' + classes.popUp + ' ' + classes.goal + '">' + configuration.text + '</div>' +
                '<div class="' + classes.closeButton + ' ' + classes.hide +  '">+' + '</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(html);
    };

    self.setEvents = function () {
        var eventType = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(eventType + '.letter:gif:' + variationId, selectors.gifContainer, function () {
            self.adjustVisibility();
        });

        Insider.eventManager.once(eventType + '.close:button:' + variationId, selectors.closeButton, function (event) {
            event.preventDefault();
            event.stopPropagation();
            self.closeCampaign();
        });
    };

    self.adjustVisibility = function () {
        Insider.dom(selectors.gifContainer).addClass(classes.hide);
        Insider.dom(selectors.popUpContainer + ', ' + selectors.closeButton).removeClass(classes.hide);
    };

    self.closeCampaign = function () {
        self.reset();
        Insider.campaign.info.storeCloseLog(variationId);
    };

    self.showCampaign = function () {
        Insider.campaign.custom.show(variationId);
    };

    !(Insider.storage.localStorage.get('sp-camp-' + variationId) || {}).closed && self.init();
};

true;
/* OPT-116887 END */

/* OPT-116887 START */
if (Insider.fns.isFunction(Insider.__external.customPopUpMessage116887)) {
    Insider.__external.customPopUpMessage116887({
        builderId: Insider.browser.isMobile() ? 2141 : 2137,
        text: '<p> Chào buổi sáng, <br> Quý khách! </p> Một ngày thật đẹp để mua sắm. Cảm ơn vì đã lựa chọn FPT Shop!'
    });
} else {
    Insider.logger.log('Insider.__external.customPopUpMessage116887 is not a function');
}
/* OPT-116887 END */

/* OPT-116887 START */
if (Insider.fns.isFunction(Insider.__external.customPopUpMessage116887)) {
    Insider.__external.customPopUpMessage116887({
        builderId: Insider.browser.isMobile() ? 2144 : 2140,
        text: 'Chúc Quý khách! buổi tối vui vẻ, bình an và thư thái đặt hàng tại FPT Shop nhé!'
    });
} else {
    Insider.logger.log('Insider.__external.customPopUpMessage116887 is not a function');
}
/* OPT-116887 END */


/* OPT-116887 START */
if (Insider.fns.isFunction(Insider.__external.customPopUpMessage116887)) {
    Insider.__external.customPopUpMessage116887({
        builderId: Insider.browser.isMobile() ? 2142 : 2138,
        text: 'Mua sắm thật nhanh trước giờ nghỉ trưa nhé  Quý khách!.'
    });
} else {
    Insider.logger.log('Insider.__external.customPopUpMessage116887 is not a function');
}
/* OPT-116887 END */

/* OPT-116887 START */
if (Insider.fns.isFunction(Insider.__external.customPopUpMessage116887)) {
    Insider.__external.customPopUpMessage116887({
        builderId: Insider.browser.isMobile() ? 2143 : 2139,
        text: 'Quý khách! hẳn đang rất bận. Mua sắm thật nhanh để tiếp tục công việc nhé!'
    });
} else {
    Insider.logger.log('Insider.__external.customPopUpMessage116887 is not a function');
}
/* OPT-116887 END */