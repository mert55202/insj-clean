/* OPT-96044 START */
(function (self) {
    'use strict';

    /* OPT-97184 START */
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 19 : 6;
    /* OPT-97184 END */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var imageSource = 'https://image.useinsider.com/nexityilr/defaultImageLibrary/arrow-1660301812.png';
    var goalId = 1;

    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-popup-wrapper-' + variationId,
        textContainer: 'ins-text-container-' + variationId,
        arrowImage: 'ins-arrow-image-' + variationId,
        popupText: 'ins-popup-text-' + variationId,
        header: 'ins-popup-header-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        /* OPT-97184 START */
        continueButton: 'ins-continue-button-' + variationId,
        landscapeFontSize: 'ins-landscape-font-size-' + variationId
        /* OPT-97184 END */
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();

        /* OPT-97184 START */
        if (Insider.fns.hasParameter('simulateur')) {
            self.setEvents();

            setTimeout(self.showCamp, 60000);
        }
        /* OPT-97184 END */
    };

    self.setEvents = function () {
        /* OPT-97184 START */
        if (isMobile) {
            Insider.utils.onFastScroll(function () {
                self.showCamp();
            });

            Insider.eventManager.once('orientationchange.landscape:mode:' + variationId, window, function () {
                setTimeout(function () {
                    if (window.matchMedia('(orientation: landscape)').matches) {
                        Insider.dom(selectors.header + ', ' + selectors.popupText + ', ' + selectors.continueButton).
                            addClass(classes.landscapeFontSize);

                        Insider.dom(selectors.arrowImage).css('width', '15%');
                        Insider.dom(selectors.wrapper).css('height', '35%');
                    } else {
                        Insider.dom(selectors.header + ', ' + selectors.popupText + ', ' + selectors.continueButton).
                            removeClass(classes.landscapeFontSize);

                        Insider.dom(selectors.arrowImage).css('width', '29%');
                        Insider.dom(selectors.wrapper).css('height', '23%');
                    }
                }, 200);
            });
        } else {
            Insider.eventManager.once('mouseleave.custom:exit:intent' + variationId,
                document, Insider.fns.debounce(function (event) {
                    if (event.pageY - Insider.dom(window).scrollTop() <= 1) {
                        self.showCamp();
                    }
                }), 250);
        }

        /* OPT-99440 START */
        Insider.eventManager.once('click.close:popup:' + variationId, selectors.closeButton, function () {
            self.reset();

            goalId = Insider.dom('.simulateur__title.text').text().trim() === 'Qui êtes-vous ?' ? 7 : 5;

            self.sendCustomGoal(goalId);
        });

        Insider.eventManager.once('click.continue:button:popup:' + variationId, selectors.continueButton, function () {
            self.reset();

            goalId = Insider.dom('.simulateur__title.text').text().trim() === 'Qui êtes-vous ?' ? 8 : 6;

            self.sendCustomGoal(goalId);
        });
        /* OPT-99440 END */

        Insider.eventManager.once('click.redirect:page', '.header__container a', function (event) {
            event.stopPropagation();
            event.preventDefault();

            var redirectionLink = Insider.dom(event.target).hasClass('core-link') ?
                Insider.dom(event.target).attr('href') : Insider.dom(event.target).parent().attr('href');
            var location = window.location.origin + redirectionLink;

            self.showCamp('redirect', location);
        }, true);
        /* OPT-97184 END */
    };

    /* OPT-99440 START */
    self.sendCustomGoal = function (goalID) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalID, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };
    /* OPT-99440 END */

    self.showCamp = function (pageType, link) {
        var isUserCompleteSimulateur = dataLayer.some(function (event) {
            return event.nom_page === 'code-confirmation_step9';
        });

        if (!isUserCompleteSimulateur) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHtml(pageType, link);
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
    };

    self.buildCSS = function () {
        var popupStyle =
            selectors.wrapper + ' {' +
            'position: fixed;' +
            'display: flex;' +
            /* OPT-97184 START */
            'width: ' + (isMobile ? '67%;' : '25%;') +
            'height: ' + (isMobile ? '23%;' : '20%;') +
            'top: ' + (isMobile ? '40%;' : '50%;') +
            'left: ' + (isMobile ? '15%;' : '35%;') +
            /* OPT-97184 END */
            'border-radius: 25px;' +
            'justify-content: center;' +
            'align-items: center;' +
            'background-color: #214BC3;' +
            'z-index: 99;' +
            '}' +
            selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: 10px;' +
            'right: 20px;' +
            'color: #ffffff;' +
            'cursor: pointer;' +
            '}' +
            selectors.textContainer + ' {' +
            'text-align: center;' +
            'width: 80%;' +
            'font-family: Circular;' +
            'color: #ffffff;' +
            '}' +
            selectors.arrowImage + ' {' +
            'position: absolute;' +
            'left: ' + (isMobile ? '-11px;' : '-30px;') + /* OPT-97184 */
            'top: ' + (isMobile ? '-15px;' : '-30px;') + /* OPT-97184 */
            'width: 29%;' +
            '}' +
            selectors.header + ' {' +
            'font-weight: bolder;' +
            'padding-bottom: ' + (isMobile ? '1em;' : '0.2em;') + /* OPT-97184 */
            'font-size: ' + (isMobile ? '2vh;' : '2.1vh;') + /* OPT-97184 */
            '}' +
            selectors.popupText + ' {' +
            'font-weight: normal;' +
            'font-size: 1.6vh;' +
            'padding-bottom: ' + (isMobile ? '1em;' : '2em;') + /* OPT-97184 */
            '}' +
            /* OPT-97184 START */
            selectors.continueButton + ' {' +
            'position: absolute;' +
            'bottom: 1.3em;' +
            'background-color: #214BC3;' +
            'text-decoration: underline;' +
            'font-size: 1.8vh;' +
            'width: 34%;' +
            'font-weight: bold;' +
            'color: #ffffff;' +
            '}' +
            selectors.landscapeFontSize + ' {' +
            'font-size: 3vh !important;' +
            '}';
        /* OPT-97184 END */

        Insider.dom('<style>').addClass(classes.style).html(popupStyle).appendTo('head');
    };

    self.buildHtml = function (pageType, link) {
        var simulateurQuestion = Insider.dom('.simulateur__title.text').text().trim();
        var header = simulateurQuestion === 'Qui êtes-vous ?' ? 'Dernière étape !' : 'Vous y êtes presque !';
        var popupText = simulateurQuestion === 'Qui êtes-vous ?' ?
            'Le partage de vos coordonnées permettra à nos experts de vous contacter afin de vous proposer un projet 100% personnalisé.' :
            'Plus que quelques questions pour découvrir le projet immobilier le plus adapté à votre besoin.';

        var popupHTML =
            '<div class="' + classes.wrapper + '">' +
            '<a class="' + classes.closeButton + '">X</a>' +
            '<img src="' + imageSource + '" class="' + classes.arrowImage + '"></img>' +
            '<div class="' + classes.textContainer + '">' +
            '<h1 class="' + classes.header + '">' + header + '</h1>' +
            '<p class="' + classes.popupText + '">' + popupText + '</p>' +
            '</div>' +
            (pageType === 'redirect' ? '<button class="' + classes.continueButton + '">Je continue</button>' : '') + /* OPT-97184 */
            '</div>';

        Insider.dom('body').append(popupHTML);

        pageType === 'redirect' && Insider.dom(selectors.closeButton).attr('href', link); /* OPT-97184 */
    };

    self.init();
})({});

false;
/* OPT-96044 END */