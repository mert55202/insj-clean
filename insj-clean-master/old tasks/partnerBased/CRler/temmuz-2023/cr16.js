/* OPT-129209 START */
const builderId = 30;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

variationId && !Insider.campaign.isControlGroup(variationId)
    && Insider.eventManager.once(`pointerup.lead:collect:${ variationId }`, 'a[id^="link-button-"]',
        ({ isPrimary }) => {
            setTimeout(() => {
                if (isPrimary && !Insider.dom(`.ins-preview-wrapper-${ variationId } .ins-input-error-text`).exists()
                        && !Insider.dom(`.ins-preview-wrapper-${ variationId } .ins-validation-error`).exists()) {
                    const leadData = {
                        FirstName: Insider.dom('input[inputtype="name-input"]').val(),
                        LastName: Insider.dom('input[inputtype="surname-input"]').val(),
                        Email: Insider.dom('input[inputtype="email-input"]').val(),
                        PhoneCode: Insider.dom('.ins-dial-code').text(),
                        PhoneNumber: Insider.dom('input[inputtype="phone-input"]').val().replace(' ', ''),
                        AllowGDPR: true,
                        TreatmentId: Insider.dom('.ins-id-holder').nodes[0].value,
                    };

                    Insider.request.post({
                        url: 'https://www.flymedi.com/get-a-free-quote',
                        headers: {
                            'Content-Type': 'application/json; charset=utf-8'
                        },
                        parse: true,
                        data: Insider.fns.stringify(leadData),
                        error(xhr) {
                            Insider.logger.log(xhr.response);
                        },
                    });
                }
            }, 500);
        });

true;
/* OPT-129209 END */