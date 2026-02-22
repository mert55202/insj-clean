/* OPT-103009 START */
(function (self) {
    'use strict';

    var builderId = 180;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isVariationB = variationId === 'c216';
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    var classes = {
        style: 'ins-custom-style-' + variationId,
        displayStyle: 'ins-display-style-' + variationId,
        buttonStyle: 'ins-button-style-' + variationId,
        wrapperStyle: 'ins-wrapper-style-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        overlay: 'ins-overlay-' + variationId,
        img: 'ins-product-img-' + variationId,
        checkmark: 'ins-checkmark-' + variationId
    };
    var selectors = {
        partnerMainWrapper: '.mfp-content',
        partnerButton: '.mfp-content .popup__actions .btn.btn-close.modal-store-close',
        partnerAllButtons: '.mfp-content .modal-store-close',
        partnerInnerWrapper: '.mfp-content #modal_product_added',
        partnerPopupContent: '.mfp-content .popup__content',
        partnerPopupActions: '.mfp-content .popup__actions',
        partnerAddToCartButtons: '.add__to__cart.add-to-cart-button'
    };

    Object.keys(classes).forEach(function (key) {
        selectors[key] = '.' + classes[key];
    });

    self.init = function () {
        if (!isControlGroup) {
            self.reset();
            self.setCss();
            self.buildHtml();
        }

        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.partnerButton).removeClass(classes.buttonStyle);
        Insider.dom(selectors.partnerInnerWrapper + ', ' + selectors.partnerMainWrapper)
            .removeClass(classes.wrapperStyle);

        Insider.dom(selectors.closeButton + ', ' + selectors.style + ', ' + selectors.img + ', ' +
            selectors.overlay + ', ' + selectors.checkmark).remove();
    };

    self.setCss = function () {
        var style =
        selectors.displayStyle + ' {' +
            'display: flex !important;' +
        '}' +
        selectors.buttonStyle + ' {' +
            'background-color: white !important;' +
            'color: black !important;' +
            'border: 1px solid !important;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: -30px;' +
            'right: 10px;' +
            'color: #ffffff;' +
            'font-weight: 700;' +
        '}' +
        selectors.overlay + ' {' +
            'position: absolute;' +
            'top: 0;' +
            'height: 100%;' +
            'width: 100%;' +
        '}' +
        (isVariationB ?
            selectors.wrapperStyle + ' {' +
                'background-color: #F2E9E7 !important;' +
                'border-radius: 8px !important;' +
            '}' +
            selectors.img + ' {' +
                'content: url("' + Insider.dom(Insider.dom('.slider__slide a').nodes[1]).attr('href') + '");' +
                'height: 50px;' +
                'position: relative;' +
                'border-radius: 8px;' +
                'margin-top: 10px;' +
            '}' +
            selectors.checkmark + ' {' +
                'content: url("https://image.useinsider.com/francfrancjp/defaultImageLibrary/check-mark_2714-fe0f-1666853597.png");' +
                'position: relative;' +
                'color: green;' +
                'width: 20px;' +
                'top: 15px;' +
                'margin: 10px;' +
                'height: 20px;' +
            '}' : '');

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var html = {
            closeButton: '<span class="' + classes.closeButton + '">X</span>',
            productImage: '<div class="' + classes.checkmark + '"></div><div class="' + classes.img +
                '" bis_skin_checked="1"></div>',
            overlay: '<div class="' + classes.overlay + '"></div>'
        };

        Insider.dom(selectors.partnerMainWrapper).prepend(html.closeButton).after(html.overlay);

        Insider.dom(selectors.partnerPopupActions).addClass(classes.displayStyle);
        Insider.dom(selectors.partnerButton).addClass(classes.buttonStyle);

        if (isVariationB) {
            Insider.dom(selectors.partnerPopupContent).prepend(html.productImage);

            Insider.dom(selectors.partnerPopupContent).addClass(classes.displayStyle);
            Insider.dom(selectors.partnerMainWrapper + ', ' + selectors.partnerInnerWrapper)
                .addClass(classes.wrapperStyle);
        }
    };

    self.setEvents = function () {
        Insider.eventManager.once('pointerup.ins:send:join:goal:' + variationId, selectors.partnerAllButtons,
            function (event) {
                if (event.isPrimary) {
                    Insider.campaign.custom.storeJoinLog(variationId);

                    Insider.campaign.custom.updateCampaignCookie({
                        joined: true
                    }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
                }
            });

        Insider.eventManager.once('pointerup.ins:send:close:goal:' + variationId, selectors.closeButton,
            function (event) {
                if (event.isPrimary) {
                    Insider.campaign.info.storeCloseLog(variationId);
                }
            });

        Insider.eventManager.once('touchend.ins:build:' + variationId, selectors.partnerAddToCartButtons, function () {
            setTimeout(function () {
                Insider.fns.onElementLoaded('.popup__message', function () { /* QH-105584 */
                    if (!isControlGroup) {
                        self.reset();
                        self.setCss();
                        self.buildHtml();
                    }

                    Insider.campaign.custom.show(variationId);
                }).listen();
            }, 350);
        });

        if (!isControlGroup) {
            Insider.eventManager.once('touchend.ins:close:' + variationId, selectors.closeButton + ', ' +
                selectors.overlay, function () {
                Insider.dom(selectors.partnerButton).click();
            });
        }
    };

    self.init();
})({});

false;
/* OPT-103009 END */