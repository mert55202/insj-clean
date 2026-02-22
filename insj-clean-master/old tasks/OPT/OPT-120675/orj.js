/* OPT-108471 START */
(function (self) {
    'use strict';

    /* ZEN-93454 START */
    var getLang = Insider.systemRules.call('getLang');
    var imageUrl = 'https://image.useinsider.com/airarabia/defaultImageLibrary/wallet%20%281%29-1672322659.png';

    var configuration = {
        en_US: {
            title: 'Book now, Pay Later',
            description: 'Hold this price for up to 24 hours and pay later through card or cash.',
            builderId: 4509
        },
        fr_FR: {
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
        /* ZEN-94329 START */
        ar_AR: {
            title: 'احجز الآن وادفع لاحقًا',
            description: 'احتفظ بهذا السعر لمدة تصل إلى 24 ساعة وادفع لاحقًا من خلال البطاقة أو نقدًا.',
            builderId: 4923
        }
        /* ZEN-94329 END */
    }[getLang];

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(configuration.builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    /* ZEN-93454 END */

    var classes = {
        textBoxWrapper: 'ins-pay-later-wrapper-' + variationId,
        textBoxImage: 'ins-pay-later-image-' + variationId,
        innerTextWrapper: 'ins-pay-later-inner-wrapper-' + variationId,
        title: 'ins-pay-later-title-' + variationId,
        description: 'ins-pay-later-description-' + variationId,
        style: 'ins-custom-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        flightFareContainers: '.right-section-body .fare-and-services-container',
        paymentDetails: '.travelfare-summary .drawer-desc',
        payLaterImage: '.payment-logo-group-span img[src="images/payment-logos/cash.jpg"]',
        paymentInformationTitle: '#bottom > h2'
    });

    self.init = function () {
        self.setEvents();
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.select:fare:' + variationId, selectors.flightFareContainers, function () {
            Insider.fns.onElementLoaded(selectors.paymentDetails, function () {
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

    self.reset = function () {
        Insider.dom(selectors.textBoxWrapper + ', ' + selectors.style).remove();
    };

    self.addCSS = function () {
        var styleTag =
        selectors.textBoxWrapper + ' {' +
            'display: flex;' +
            'background-color: #FDF9C6;' +
            'margin-bottom: 10px;' +
        '}' +
        selectors.textBoxImage + ' {' +
            'width: 50px;' +
            'padding: 5px;' +
        '}' +
        selectors.innerTextWrapper + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
            'font-weight: bold;' +
            'padding-top: 5px;' +
        '}' +
        selectors.title + ' {' +
            'font-size: 14px;' +
        '}' +
        selectors.description + ' {' +
            'font-size: 10px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleTag).appendTo('head');
    };

    self.addHTML = function () {
        var textBoxHTML =
        '<div class="' + classes.textBoxWrapper + '">' +
            '<img class="' + classes.textBoxImage + '" src="' + imageUrl + '">' +
            '<div class="' + classes.innerTextWrapper + '">' +
                '<span class="' + classes.title + '">' + configuration.title + '</span>' +
                '<span class="' + classes.description + '">' + configuration.description + '</span>' +
            '</div>' +
        '</div>';

        Insider.dom(selectors.paymentInformationTitle).before(textBoxHTML);
    };

    self.hasPayLater = function () {
        return Insider.dom(selectors.payLaterImage).exists();
    };

    self.init();
})({});

false;
/* OPT-108471 END */