/* OPT-126784 START */
(function (self) {
    'use strict';

    var config = {
        'zh-cn': {
            builderId: 145,
            announcement: '由於疫情关系，送货订单数量急增，建议选择免费门市自取服务，下午5时前於网店下单，最快即日取货*。' +
                '<br>*实际取货日期以结帐版面显示作准</br>'
        },
        'zh_tw': {
            builderId: 145,
            announcement: '由於疫情關係，送貨訂單數量急增，建議選擇免費門市自取服務，下午5時前於網店下單，最快即日取貨*。' +
                '<br> *實際取貨日期以結帳版面顯示作準 </br>'
        },
        'en_US': {
            builderId: 145,
            announcement: 'Due to the outbreak of epidemic and increasing delivery order, suggest to select free' +
                ' store pickup service. Collect your order at store on same day* if you place order at eShop before' +
                ' 5pm.<br>*Actual pickup date will be shown on checkout page </br>'
        },
    };

    var language = Insider.systemRules.call('getLang');
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(config[language].builderId);
    var isShown = false;
    var storageName = 'ins-campaign-closed-126784';
    var isClosed = Insider.storage.localStorage.get(storageName);

    var classes = {
        wrapper: 'ins-wrapper-' + variationId,
        custom: 'sp-custom-' + variationId,
        container: 'ins-container-' + variationId,
        announcement: 'ins-announcement-' + variationId,
        close: 'ins-close-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce( function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {
        partnerDeliveryArea: '.CheckOutPickUp, .CheckOutDelivery'
    });

    self.init = function () {
        if (variationId && !isClosed) {
            Insider.fns.onElementLoaded(selectors.partnerDeliveryArea, function () {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.addCustomStyle();
                    self.addCustomHtml();
                    self.setEvents();
                }

                !isShown && self.showCampaign();
            }).listen();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
    };

    self.addCustomStyle = function () {
        var customStyle =
        selectors.wrapper + ' {' +
            'position : absolute;' +
            'display: flex;' +
            'top: 255px;' +
            'right: 9%;' +
            'z-index: 99;' +
            'width: 440px;' +
            'height: 118px;' +
            'padding: 15px 15px 8px;' +
            'object-fit: contain;' +
            'background-color: #fff8eb;' +
        '}' +
        selectors.announcement + ' {' +
            'width: 335px;' +
            'height: 64px;' +
            'margin: 1px 25px 0 0;' +
            'object-fit: contain;' +
            'font-family: "Roboto";' +
            'font-size: 14px;' +
            'font-weight: normal;' +
            'font-stretch: normal;' +
            'font-style: normal;' +
            'line-height: 1.36;' +
            'letter-spacing: normal;' +
            'color: #4a4a4a;' +
        '}' +
        selectors.close + ' {' +
            'width: 15px;' +
            'height: 15px;' +
            'margin: 0 0 60px 30px;' +
            'object-fit: contain;' +
            'font-size: 20px;' +
            'cursor: pointer;' +
        '}' +
        '@media screen and (min-width: 1800px) {' +
            selectors.wrapper + ' {' +
                'right: 14.3%;' +
            '}' +
        '}' +
        '@media screen and (min-width: 1600px) and (max-width: 1799px) {' +
            selectors.wrapper + ' {' +
                'right: 10%;' +
            '}' +
        '}' +
        '@media screen and (min-width: 1400px) and (max-width: 1475px) {' +
            selectors.wrapper + ' {' +
                'right: 2.4%;' +
            '}' +
        '}' +
        '@media screen and (min-width: 1476px) and (max-width: 1550px) {' +
            selectors.wrapper + ' {' +
                'right: 6.4%;' +
            '}' +
        '}' +
        '@media screen and (max-width: 1399px) {' +
            selectors.wrapper + ' {' +
                'right: 3px;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addCustomHtml = function () {
        var customHtml =
        '<div class = "' + classes.wrapper + ' ' + classes.custom + '">' +
            '<div class = "' + classes.announcement + '">' + config[language].announcement + '</div>' +
            '<div class = "' + classes.close + '">X</div>' +
        '</div>';

        Insider.dom('body').append(customHtml);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.button:close:' + variationId, selectors.close, function () {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
                expires: 1
            });

            self.reset();
        });
    };

    self.showCampaign = function () {
        Insider.campaign.custom.show(variationId);

        isShown = true;
    };

    self.init();
})({});

false;
/* OPT-126784 END */