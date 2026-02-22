/* OPT-191927 START */
((self) => {
    'use strict';

    const builderId = {
        web: 1605,
        tablet: 1606,
        mobile: 1607,
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config =  {
        text: 'Pay Drop Off / Pick Up',
        closeButtonText: 'x',
        link: ' https://lutondropoff.apcoa.com/',
        closeGoalId: 7,
    };

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        customLink: `ins-custom-link-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: 'body',
    });

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId) &&
            !Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ config.closeGoalId }`)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvent();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, closeButton, customLink } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            position: fixed;
            top: 50%;
            right: 0;
            transform: translate(34%, -50%) rotate(90deg);
            z-index: 1000;
            background-color: #FFD000;
            padding: 20px;
            cursor: pointer;
            
        }
        ${ closeButton } {
            position: fixed;
            top: 10px;
            left: 10px;
            transform: translate(34%, -50%) rotate(90deg);
            z-index: 1001;
            cursor: pointer;
            width: 10px;
            height: 10px;
        }
        ${ customLink } {
           font-weight: bold;
            color: #000;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, closeButton, customLink, goal } = classes;
        const { closeButtonText, text, link } = config;

        const outerHtml = `
        <div class="${ wrapper }">
           <div class="${ closeButton }"> 
                ${ closeButtonText }
            </div>
            <a href="${ link }" target="_blank" class="${ customLink } ${ goal }">
                ${ text }
            </a>
        </div>`;

        Insider.dom(selectors.appendTo).append(outerHtml);
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.close:${ variationId }`, selectors.closeButton, () => {
            self.reset();
            Insider.utils.opt.sendCustomGoal(builderId, config.closeGoalId, true);
        });
    };

    return self.init();
})({});
/* OPT-191927 END */