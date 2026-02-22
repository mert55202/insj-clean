/* OPT-129405 START */
(function (self) {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 965 : 964;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isThumbnailVariations = ['c363', 'c360'].includes(variationId); /* OPT-138720 */
    const classes = {
        wrapper: `ins-wrapper-${ variationId }`,
        header: `ins-header-${ variationId }`,
        container: `ins-container-${ variationId }`,
        box: `ins-category-box-${ variationId }`,
        thumbnailText: `ins-thumbnail-text-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
    };
    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        append: '.page-title-wrapper:eq(0)'
    });
    const categoryConfig = [
        {
            name: 'New',
            url: 'https://www.beaconlighting.com.au/lighting/latest-lighting',
            goal: 248,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/New-1689602005.png'
        },
        {
            name: 'Pendants',
            url: 'https://www.beaconlighting.com.au/lighting/pendant-lighting',
            goal: 249,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/Pendants-1689602388.png'
        },
        {
            name: 'Exteriors',
            url: 'https://www.beaconlighting.com.au/lighting/outdoor-lighting',
            goal: 250,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/14353BL_Web-Category-Filters-_-Insider-Bubbles_MYM234_Exteriors-1694671830.png'
        },
        {
            name: 'Bathroom',
            url: 'https://www.beaconlighting.com.au/lighting/bathroom-lighting',
            goal: 251,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/Bathroom%20Lighting-1689602458.png'
        },
        {
            name: 'Downlights',
            url: 'https://www.beaconlighting.com.au/lighting/downlights',
            goal: 252,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/Downlights-1689602477.png'
        },
        {
            name: 'Table lamps',
            url: 'https://www.beaconlighting.com.au/lighting/lamps/table-lamps',
            goal: 253,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/TL-1689602493.png'
        },
        {
            name: 'Floor lamps',
            url: 'https://www.beaconlighting.com.au/lighting/lamps/floor-lamps',
            goal: 255,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/FL-1689602505.png'
        },
        {
            name: 'Ceiling lights',
            url: 'https://www.beaconlighting.com.au/lighting/ceiling-lights',
            goal: 256,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/Ceiling%20Lights-1689602517.png'
        },
        {
            name: 'Wall lights',
            url: 'https://www.beaconlighting.com.au/lighting/interior-wall-lights',
            goal: 257,
            imageUrl: 'https://image.useinsider.com/beaconlighting/defaultImageLibrary/Interior%20wall%20lights-1689602529.png'
        }
    ];

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
        }
    };

    self.reset = function () {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, box, header, thumbnailText } = selectors;
        const customStyle =
        `${ wrapper } {
            display: flex;
            flex-direction: column;
            align-items: center;
        }${ header } {
            display: flex;
            justify-content: center;
            align-items: center;
        }${ container } {
            display: flex;
            width: 100%;
            flex-wrap: wrap;
            gap: 0px 10px;
            padding: ${ isMobile ? '10px 10px 0px 10px' : '10px 20px 0px 20px' };
            justify-content: center;
            ${ isThumbnailVariations ? 'height: auto;' : '' }
            
        }${ thumbnailText } {
            margin-top: ${ isMobile ? '60px' : '70px' };
            text-align: center;
            ${ isThumbnailVariations ? 'display: none;' : '' } /* OPT-138720 */
        }${ box } {
            display: flex;
            margin-bottom: 10px;
            padding: 4px 10px 4px 10px;
            ${ isThumbnailVariations ? 'align-items: flex-start' : 'align-items: center' };
            justify-content: center;
            cursor: pointer;
            margin: 5px 0; /* OPT-138720 */
            ${ isThumbnailVariations ? `border: 3px solid #dbdbdb; border-radius: 60px;
                background-size: contain; background-repeat: no-repeat;
                    ${ isMobile ? 'width: 60px; height: 60px;' : 'width: 70px; height: 70px;' }` : 'border: 1px solid #dbdbdb;' }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        /* OPT-138720 START */
        const { wrapper, container, title } = classes;
        const titleText = 'POPULAR SEARCH';
        /* OPT-138720 END */

        const html =
        `<div class="${ wrapper }">
            <div class="${ title }">${ titleText }</div> <!-- OPT-138720 -->
            <div class="${ container }">
                ${ self.buildCategories() }
            </div>
        </div>`;

        Insider.fns.onElementLoaded(selectors.append, (element) => {
            Insider.dom(element).after(html);
        }).listen();
    };

    self.buildCategories = () => {
        let categoryHtml = '';
        const { box, thumbnailText, join } = classes;

        categoryConfig.forEach((category) => {
            categoryHtml += `<div class="${ box } ${ join }" name="${ category.name }"
                ${ isThumbnailVariations ? `style="background-image: url('${ category.imageUrl }');" ` : '' }>
                    ${ isThumbnailVariations ? `<div class="${ thumbnailText }">${ category.name }</div>`
                        : category.name }</div>`;
        });

        return categoryHtml;
    };

    self.setEvents = () => {
        categoryConfig.forEach((category, index) => {
            Insider.eventManager.once(`click.categsory:box:${ index }:${ variationId }`,
                `${ selectors.box }[name="${ category.name }"]`, () => {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, category.goal, false);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                    }

                    setTimeout(() => {
                        window.location.href = category.url;
                    }, 200);
                });
        });
    };

    self.init();
})({});

true;
/* OPT-129405 END */