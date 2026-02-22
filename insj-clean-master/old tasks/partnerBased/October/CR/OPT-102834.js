/* OPT-102834 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var variationId = isDesktop ? 615 : 630;
    var partnerName = Insider.partner.name;
    var storageName = 'ins-is-user-subscribed-' + variationId;
    var isSubscribed = !!Insider.storage.localStorage.get(storageName);

    var classes = {
        customStyle: 'ins-custom-style-' + variationId,
        customLeadCollection: 'ins-custom-lead-collection-' + variationId,
        footerBlocks: 'footer__blocks',
        footerBlock: 'footer__block',
        mobileSection: 'footer__mobile-section',
        footerBlocksMobile: 'footer__blocks--mobile',
        footerBlockMobile: 'footer__block--mobile',
        footerTitle: 'footer__title',
        subscribeButton: 'ins-custom-subscribe-button',
        errorText: 'ins-error-text',
        successText: 'ins-success-text'
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.buildCSS();
        self.setEventListener();
    };

    self.reset = function () {
        Insider.dom(selectors.customStyle + ', ' + selectors.customLeadCollection).remove();
    };

    self.buildHTML = function () {
        var html =
        '<div class="' + classes.customLeadCollection + ' ' + classes.footerBlock + '" >' +
            '<div class="' + classes.mobileSection + '" > ' +
                '<div class="' + classes.footerBlocksMobile + '" >' +
                    '<div class="' + classes.footerBlockMobile + '" > ' +
                        '<div class="' + classes.footerTitle + '" > Sing up & get 10% off your next order </div> ' +
                        '<input type="email" id="ins-email-' + variationId + '" placeholder="Email Address" >' +
                        '<div class="' + classes.subscribeButton + '"> SUBSCRIBE </div>' +
                        '<div class="' + classes.errorText + '"></div>' +
                    '</div>' +
                '</div> ' +
        '</div> ';

        Insider.dom(selectors.footerBlocks).append(html);
    };

    self.buildCSS = function () {
        var styleText =
        selectors.subscribeButton + ' {' +
            'padding: 10px;' +
            'color: white;' +
            'background: black;' +
            'display: inline-block;' +
            'cursor: pointer;' +
            'margin-top: 10px;' +
        '}' +
        selectors.errorText + ' {' +
            'margin-top: 10px;' +
            'color: red;' +
        '}' +
        selectors.successText + ' {' +
            'margin-top: 10px;' +
            'color: green;' +
        '}';

        Insider.dom('<style>').addClass(classes.customStyle).html(styleText).appendTo('head');
    };

    self.setEventListener = function () {
        Insider.eventManager.once('click.subscribe:button-' + variationId, selectors.subscribeButton, function () {
            var userMail = Insider.dom('#ins-email-' + variationId + ':last').nodes[0].value;

            if (Insider.fns.validateEmail(userMail)) {
                self.setLocalStorage();
                self.sendRequestForAuthKey(userMail);

                isSubscribed = !!Insider.storage.localStorage.get(storageName);
            } else {
                !isSubscribed && Insider.dom(selectors.errorText).text('Invalid Email');
            }
        });
    };

    self.setLocalStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
        });
    };

    self.sendRequestForAuthKey = function (content) {
        if (isSubscribed) {
            var payload = {
                partner: partnerName,
                user_id: Insider.getUserId(),
                campaigns: [{
                    id: variationId,
                    et: Insider.dateHelper.getTime(Insider.dateHelper.addDay(7)),
                }],
            };

            Insider.request.post({
                url: 'https://carrier.useinsider.com/y/v1/z',
                headers: {
                    'Content-Type': 'application/json',
                    'partner': partnerName
                },
                data: Insider.fns.stringify(payload),
                success: function (response) {
                    var authKey = (Insider.fns.parse(response.body || '[]')[0] || {}).t;

                    Insider.dom('#ins-email-' + variationId + ':last').nodes[0].value = '';
                    Insider.dom(selectors.errorText + ':last').addClass(classes.successText).text('Subscribed');

                    self.sendUserData(authKey, content);
                },
            });
        }
    };

    self.sendUserData = function (authKey, content) {
        var formData = [{
            type: 'text',
            id: '1545222171109',
            text: '',
            options: [
                {
                    id: '1545222171109',
                    text: content,
                    type: 'text',
                    inputType: 'email'
                }
            ],
            questionId: '1545222171109',
            required_question: 'true'
        }];

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/' + partnerName,
            headers: Insider.fns.assign({
                'x-ins-auth-key': authKey
            }, {
                'Content-Type': 'application/json',
                'partner': partnerName
            }),
            type: 'POST',
            data: Insider.fns.stringify({
                is_frameless: true,
                form_data: formData,
                uid: Insider.getUserId(),
                campaign_id: variationId,
                source: window.location !== window.parent.location ? document.referrer : document.location.href,
                coupon_action: {
                    type: 'none',
                    email: '',
                    coupon_code: '',
                },
            }),
            success: function () {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: variationId,
                    formData: formData,
                    email: '',
                });
            },
        });
    };

    self.init();
})({});

false;
/* OPT-102834 END */