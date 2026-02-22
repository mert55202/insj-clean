(function (self) {
    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 10864 : 10865;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    self.checkUserInSegment = function () {
        var requestData = {
            partnerName: 'thuocsivn',
            lists: {
                userPhonesList_OPT126158: [self.getUserPhone()]
            }
        };

        if (requestData.lists.userPhonesList_OPT126158 !== '') {
            Insider.request.post({
                url: 'https://cronus.useinsider.com/api/inone/product-list/check',
                data: requestData,
                success: function (response) {
                    response.data.userPhonesList_OPT126158;

                    Insider.logger.log('Product List Checker - response - ' + response);

                    if (response.success === true) {
                        (response.data['userPhonesList_OPT126158'] || []).forEach(function () {
                            Insider.campaign.custom.show(variationId);
                        });
                    }
                },

                parse: true
            });
        }
    };

    self.getUserPhone = function () {
        var phoneNumber = '';

        if (Insider.fns.isObject(window.insider_object)) {
            phoneNumber = (Insider.utils.getDataFromIO('user', 'phone_number') || '').replace('+', '');
        }

        return phoneNumber;
    };

    self.checkUserInSegment();
})({});

false;
/* OPT-126158 END */