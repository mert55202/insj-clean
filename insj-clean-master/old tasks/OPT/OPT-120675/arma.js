/* OPT-108471 START */
((self) => {
    'use strict';

    /* ZEN-93454 START */
    const getLang = Insider.systemRules.call('getLang');
    const imageUrl = 'https://image.useinsider.com/airarabia/defaultImageLibrary/wallet%20%281%29-1672322659.png';

    const configuration = {
        en_US: {
            title: 'Book now, Pay Later',
            description: 'Hold this price for up to 24 hours and pay later through card or cash.',
            /* OPT-125631 START */
            builderId: 118,
            payLaterSuccessGoalId: 29
            /* OPT-125631 END */
        },
        /*fr_FR: {
            title: 'Réservez maintenant, payez plus tard',
            description: 'Maintenez ce prix jusqu\'à 24 heures et payez plus tard par carte ou en espèces.',
            builderId: 4887
        },
        es_ES: {
            title: 'Reserve ahora, pague más tarde',
            description: 'Mantenga este precio hasta 24 horas y pague más tarde con tarjeta o en efectivo.',
            builderId: 4888
        },
        it_IT: {
            title: 'Prenota ora, paga più tardi',
            description: 'Trattenete questo prezzo per un massimo di 24 ore e pagate in seguito con carta o contanti.',
            builderId: 4889
        },
        ar_AR: {
            title: 'احجز الآن وادفع لاحقًا',
            description: 'احتفظ بهذا السعر لمدة تصل إلى 24 ساعة وادفع لاحقًا من خلال البطاقة أو نقدًا.',
            builderId: 4923
        }, OPT-125631 */
        /* OPT-125631 START */
        ru_RU: {
            title: 'Бронируйте сейчас, платите позже!',
            description: 'Зафиксируйте стоимость на ближайшие 24 часа и оплатите билет позднее банковской картой или наличными.',
            builderId: 117,
            payLaterSuccessGoalId: 30
        }
        /* OPT-125631 END */
    }[getLang];

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(configuration.builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    /* OPT-125631 START */
    const isOnAfterPayLaterPage = Insider.fns.hasParameter('confirmOnhold')
        && /\d/.test(Insider.dom('span[translate="cash_lbl_confirm_dearCustomer1"]').attr('translate-values'));
    /* ZEN-93454 END */

    /* OPT-125631 START */
    const classes = {
        textBoxWrapper: `ins-pay-later-wrapper-${ variationId }`,
        textBoxImage: `ins-pay-later-image-${ variationId }`,
        innerTextWrapper: `ins-pay-later-inner-wrapper-${ variationId }`,
        boxTitle: `ins-pay-later-title-${ variationId }`,
        boxDescription: `ins-pay-later-description-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        flightFareContainers: '.right-section-body .fare-and-services-container',
        paymentDetails: '.travelfare-summary .drawer-desc',
        payLaterImage: '.payment-logo-group-span img[src="images/payment-logos/cash.jpg"]',
        paymentInformationTitle: '#bottom > h2'
    });

    self.init = () => {
        if (variationId) {
            self.setEvents();

            if (!isControlGroup && isOnAfterPayLaterPage) {
                self.sendCustomGoal(configuration.payLaterSuccessGoalId);
            }
        }
    };
    /* OPT-125631 END */

    self.setEvents = () => {
        const { flightFareContainers, paymentDetails } = selectors; /* OPT-125631 */

        Insider.eventManager.once(`click.select:fare:${ variationId }`, flightFareContainers, () => {
            Insider.fns.onElementLoaded(paymentDetails, () => {
                if (self.hasPayLater()) {
                    if (!isControlGroup) {
                        self.reset();
                        self.addCSS();
                        self.addHTML();
                    }

                    Insider.campaign.custom.show(variationId);
                }
            }).listen();
        });
    };

    /* OPT-125631 START */
    self.hasPayLater = () => Insider.dom(selectors.payLaterImage).exists();

    self.reset = () => {
        const { textBoxWrapper, style } = selectors;

        Insider.dom(`${ textBoxWrapper }, ${ style }`).remove();
    };

    self.addCSS = () => {
        const { textBoxWrapper, textBoxImage, innerTextWrapper, boxTitle, boxDescription } = selectors;

        const styleTag =
        `${ textBoxWrapper } {
            display: flex;
            background-color: #FDF9C6;
            margin-bottom: 10px;
        }
        ${ textBoxImage } {
            width: 50px;
            padding: 5px;
        }
        ${ innerTextWrapper } {
            display: flex;
            flex-direction: column;
            font-weight: bold;
            padding-top: 5px;
        }
        ${ boxTitle } {
            font-size: 14px;
        }
        ${ boxDescription } {
            font-size: 10px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleTag).appendTo('head');
    };

    self.addHTML = () => {
        const { textBoxWrapper, textBoxImage, innerTextWrapper, boxTitle, boxDescription } = classes;
        const { paymentInformationTitle } = selectors;
        const { title, description } = configuration;
        const textBoxHTML =
        `<div class="${ textBoxWrapper }">
            <img class="${ textBoxImage }" src="${ imageUrl }">
            <div class="${ innerTextWrapper }">
                <span class="${ boxTitle }">${ title }</span>
                <span class="${ boxDescription }">${ description }</span>
            </div>
        </div>`;

        Insider.dom(paymentInformationTitle).before(textBoxHTML);
    };

    self.sendCustomGoal = (goalId) => {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(configuration.builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };
    /* OPT-125631 END */

    self.init();
})({});

false;
/* OPT-108471 END */