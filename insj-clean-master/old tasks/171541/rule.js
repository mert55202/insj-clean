/* OPT-171152 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 183 : 184;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        womenNavItems: ['Dames', 'Schoenen'],
        menNavItems: ['Heren', 'Schoenen'],
        womenRedirectLink: 'https://nl.ecco.com/nl-NL/bestsellers?productcollection=Dames',
        bestSellerName: 'Bestsellerschoenen',
        menRedirectLink: 'https://nl.ecco.com/nl-NL/bestsellers?productcollection=Heren',
        newNavItemName: 'Bestsellerschoenen'
    };

    /* OPT-171541 START */
    const goalIds = {
        men: 82,
        women: 81
    };
    /* OPT-171541 END */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const { womenNavItems, menNavItems } = config;

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        womenAppendLocation: isDesktop ?
            `.navigation__item:has(.navigation__item__link:contains(${ womenNavItems[0] })) .subcategory-title:contains(${ womenNavItems[1] })` :
            `.mobile-menu__nav-item:contains(${ womenNavItems[0] }) .mobile-menu__nav-item:contains(${ womenNavItems[1] }) .mobile-menu__nav-item:contains(${ womenNavItems[1] })`,
        menAppendLocation: isDesktop ?
            `.navigation__item:has(.navigation__item__link:contains(${ menNavItems[0] })) .subcategory-title:contains(${ menNavItems[1] })` :
            `.mobile-menu__nav-item:contains(${ menNavItems[0] }) .mobile-menu__nav-item:contains(${ menNavItems[1] }) .mobile-menu__nav-item:contains(${ menNavItems[1] })`,
        /* OPT-171541 START */
        womenBestSellerAppendLocation: 'a[href="/nl-NL/Dames/Schoenen"]:eq(2)',
        menBestSellerAppendLocation: 'a[href="/nl-NL/Heren/Schoenen"]:eq(2) span',
        /* OPT-171541 END */
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setEvent(); /* OPT-171541 */
                self.buildCSS();
                self.buildHTML();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    /* OPT-171541 START */
    self.setEvent = () => {
        const { container } = selectors;
        const { men, women } = goalIds;
        const { menRedirectLink } = config;

        Insider.eventManager.on(`${ isDesktop ? 'click' : 'touchend' }.bestseller:redirect123:${ variationId }`,
            container, (event) => {
                const $bestSellerButton = Insider.dom(event.currentTarget);

                if ($bestSellerButton.attr('href') === menRedirectLink ||
                    $bestSellerButton.attr('ins-href') === menRedirectLink) {
                    Insider.utils.opt.sendCustomGoal(builderId, men, true);
                } else {
                    Insider.utils.opt.sendCustomGoal(builderId, women, true);
                }
            });
    };
    /* OPT-171541 END */

    self.buildCSS = () => {
        const { wrapper, container } = selectors;

        const customStyle =
        `li${ wrapper } ${ container } {
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;
            border: 0;
            display: flex;
            align-items: center;
            width: 100%;
            padding: 15px;
            text-align: left;
            cursor: pointer;
            background: none;
            font-size: 14px;
            line-height: 18px;
            font-weight: 700;
            text-transform: uppercase;
            color: #000;
        }
        div${ wrapper } ${ container } {
            color: #000;
            font-family: Unica77, Helvetica, AppleGothic, sans-serif;
            font-size: 15px;
            line-height: 19px;
            font-weight: 700;
            letter-spacing: .2px;
            margin-bottom: 10px;
        }
        div${ wrapper } ${ container }:hover span:before {
            opacity: 1;
            right: 0;
        }
        div${ wrapper } ${ container } span {
            position: relative;
        }
        div${ wrapper } ${ container } span:before {
            content: "";
            position: absolute;
            bottom: 0;
            height: 1px;
            background: #000;
            left: 0;
            right: 100%;
            opacity: 0;
            transition: all .2s ease-out;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, goal } = classes;
        const { womenAppendLocation, menAppendLocation, womenBestSellerAppendLocation,
            menBestSellerAppendLocation } = selectors;
        const { womenRedirectLink, menRedirectLink, newNavItemName } = config;

        const womenOuterHtml =
        `${ isDesktop ? '<div' : '<li' } class="${ wrapper } ${ goal }">
            <a href="${ womenRedirectLink }" class="${ container }">
                <span>${ newNavItemName }</span>
            </a>
        ${ isDesktop ? '</div>' : '</li>' }`;

        const menOuterHtml =
        `${ isDesktop ? '<div' : '<li' } class="${ wrapper } ${ goal }">
            <a href="${ menRedirectLink }" class="${ container }">
                <span>${ newNavItemName }</span>
            </a>
        ${ isDesktop ? '</div>' : '</li>' }`;

        /* OPT-171541 START */
        if (!isDesktop ) {
            Insider.dom(womenBestSellerAppendLocation).parent().after(womenOuterHtml);
            Insider.dom(menBestSellerAppendLocation).parent().after(menOuterHtml);
        } else {
            Insider.dom(womenAppendLocation).after(womenOuterHtml);
            Insider.dom(menAppendLocation).after(menOuterHtml);
        }
        /* OPT-171541 END */
    };

    return self.init();
})({});
/* OPT-171152 END */