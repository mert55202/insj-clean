/* OPT-189067 START */
((self) => {
    'use strict';

    const builderId = {
        web: 3727,
        mobile: 3728,
        tablet: 3729,
    }[Insider.browser.getPlatform()];

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const badgeUrls = {
        /* OPT-192176 START */
        'wanpy': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/0dac15a8-066b-49b3-bc04-f19977260a99-1747045471.png',
        'snacky': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/54696dd5-ad46-49ee-836b-5875677340bc-1747045542.png',
        'skudo': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/94f8d34d-7857-4c3a-8ae0-85c5dd166508-1747045649.png',
        'ranova': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/a87f11e1-4f81-49d3-a8da-d285491378ca-1747045694.png',
        'quik': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/bd026aff-cc65-4358-b722-9c10e7d702b8-1747045729.png',
        'mps': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/526a2a3e-5a9e-4325-911e-cc9f43bfa7da-1747045755.png',
        'kardelen': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/e13768d5-116a-4a26-8726-00d5def3e295-1747045778.png',
        'jungle': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/a00ab532-ae28-489e-8511-bd9220ef6126-1747045902.png',
        'herkul': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/c3031dff-3492-493d-a6e6-1efa1ac7adb3-1747045953.png',
        'gold-wings': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/18d2f551-e408-4be2-a65b-177614d43a94-1747045971.png',
        'flip': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/98f34633-3aa0-4c6e-b53b-21765ab62bed-1747046001.png',
        'duvo': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/e48ae2e8-809e-4066-a4a5-b9e5dc6dab38-1747046045.png',
        'beavis': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/07e0b105-f6ee-4194-ab9b-9109e732c4aa-1747046071.png',
        'felicia': 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/9a0dbace-d383-4ffd-8900-80223de28087-1747046028.png',
        /* OPT-192176 END */
    };

    const badgeUrl = badgeUrls[Insider.fns.keys(badgeUrls).find((key) =>
        Insider.fns.has(Insider.fns.parseURL().rawHref, key))];

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        certificateWrapper: `ins-certificate-wrapper-${ variationId }`,
        certificate: `ins-certificate-${ variationId }`,
        certificateContainer: `ins-certificate-container-${ variationId }`,
        displayNone: `ins-display-none-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#pageContent #productName',
        emailWrapper: '.esd-email-paddings',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] :
            variationId && Insider.__external.certificateHTML192176) { /* OPT-192176 */
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, certificateWrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ certificateWrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, displayNone, certificate,
            certificateContainer, certificateWrapper, emailWrapper } = selectors;

        const customStyle =
        `${ wrapper } {
            float: left;
            position: relative;
            z-index: 9;
            margin-top: 10px;
            margin-right: 10px;
            cursor: pointer;
        }
        ${ displayNone } {
            display: none !important;
        }
        ${ certificate } {
			flex-grow = 1;
            max-width: 100%;
			height: auto:
			overflow-y: auto;
        }
        ${ certificateWrapper } {
            position: fixed;
            top: 0;
            right: 0;
            width: 100%;
            height: 100%;
            z-index: 2147483647;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
        }
        ${ certificateContainer } {
            overflow-x: hidden;
            position: relative;
            width: 700px;
            height: 800px;
            border-radius: 10px;
            overflow-y: auto;
            background-color: #fff;
        }
        ${ certificateContainer } p {
            padding: 10px;
        }
        ${ certificateContainer } ${ emailWrapper } {
            display: flex;
            align-items: center;
            flex-direction: column;
        }
        @media (max-width: 749px) {
            ${ certificate } {
                max-width: 100%;
                height: auto;
            }
            ${ certificateContainer } {
                width: 320px;
                height: 500px;
                padding: 2px;
                margin-top: 5%;
                overflow-y: auto;
            }
            ${ certificateContainer } table {
                width: 100%;
            }
        }
        @media screen and (orientation:landscape) and (max-width: 1000px) {
            ${ certificate } {
                max-width: 100% !important;
                height: auto !important;
            }
            ${ certificateContainer } {
                height: 270px !important;
                margin-top: 5% !important;
                overflow-y: auto !important;
            }
        }
        @media (min-width: 750px) and (max-width: 1200px) {
            ${ certificateContainer } {
                width: 700px;
                height: 700px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal, certificateWrapper, displayNone, certificateContainer, certificate, } = classes;

        const badgeHtml =
        `<div class="${ wrapper } ${ goal }">
            <img src="${ badgeUrl }">
        </div>`;

        const certificateHtml =
        `<div class="${ certificateWrapper } ${ displayNone }">
            <div class="${ certificateContainer }">
                <div class="${ certificate } ${ goal }">
                    ${ Insider.__external.certificateHTML192176 } /* OPT-192176 */
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(certificateHtml);
        Insider.dom(selectors.appendLocation).after(badgeHtml);
    };

    self.setEvents = () => {
        const { wrapper, certificateWrapper } = selectors;

        Insider.eventManager.once(`click.custom:badge:${ variationId }`, wrapper, () => {
            Insider.dom(certificateWrapper).removeClass(classes.displayNone);
        });

        Insider.eventManager.once(`click.close:area:${ variationId }`, certificateWrapper,
            ({ target, currentTarget }) => {
                if (target === currentTarget) {
                    Insider.utils.opt.sendCustomGoal(builderId, 334, false);

                    Insider.dom(certificateWrapper).addClass(classes.displayNone);
                }
            });
    };

    return self.init();
})({});
/* OPT-189067 END */