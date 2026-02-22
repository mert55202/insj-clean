/* OPT-174781 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 2259 : 2260;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const secondRecommenderBuilderId = isDesktop ? 2261 : 2262;
    const secondRecommenderVariatinId = Insider.campaign.userSegment
        .getActiveVariationByBuilderId(secondRecommenderBuilderId);

    const config = {
        fistTabText: 'Buy 1 Get 1 Free',
        secondTabText: 'Previous Picks',
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        secondRecommenderPreviewWrapper: `ins-preview-wrapper-${ secondRecommenderVariatinId }`,
        firstTab: `ins-custom-tab-first-${ variationId }`,
        secondTab: `ins-custom-tab-second-${ variationId }`,
        tabsContent: `ins-custom-tab-content-${ variationId }`,
        tabs: `ins-custom-tabs-${ variationId }`,
        border: `ins-custom-border-${ variationId }`,
        activeTab: `ins-custom-active-tab-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#addedtocartpopover',
        mobilAppendLocation: '#addedtocartpopover .w-full.flex',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(Number(variationId))) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
                self.adjustRecommenders();
            } else {
                Insider.fns.onElementLoaded(`${ selectors.appendLocation }:visible`, () => {
                    Insider.campaign.info.show(variationId);
                }).listen();
            }
        }
    };

    self.reset = () => {
        const { style, wrapper, border } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ border }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, tabs, firstTab, secondTab, tabsContent, activeTab, hide, border } = selectors;

        const customStyle =
        `${ wrapper } {
            width: 672px;
            width: 100%;
            border-bottom: 1px solid #D0D0D0;
            z-index: 99999;
            position: relative;
            top: -24px;
        }
        ${ tabs } {
            display: flex;
            margin-top: 10px;
        }
        ${ border } {
            width: 576px;
            border-top: 1px solid #D0D0D0;
            position: relative;
            top: -24px;
            margin: 0 3rem
        }
        ${ hide } {
            display: none !important;
        }
        ${ firstTab },
        ${ secondTab } {
            border-bottom: 1px solid grey;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
        }
        ${ tabsContent } {
            min-height: 300px;
        }
        ${ firstTab } {
            margin-left: 10px;
        }
        ${ secondTab } {
            padding-left: 17px;
        }
        ${ activeTab } {
            border-bottom: 1px solid black !important;
            color: black !important;
            font-weight: bolder !important;
        }
        @media screen and (max-width: 1150px) {
            ${ wrapper } {
                width: 100%;
                top: 0 !important;
            }
            ${ border } {
               display: none !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, firstTab, secondTab, tabsContent, activeTab, tabs, border } = classes;
        const { fistTabText, secondTabText } = config;
        const { appendLocation, mobilAppendLocation } = selectors;

        const outerHtml =
        ` 
        <div class="${ border }"> </div>
        <div class="${ wrapper }">
            <div class="${ tabs }">
                <div class="${ firstTab } ${ activeTab }">${ fistTabText }</div>            
                <div class="${ secondTab }">${ secondTabText }</div>            
            </div> 
            <div>
                <div class="${ tabsContent }">
                          
                </div>
            </div>         
        </div>`;

        if (isDesktop) {
            Insider.dom(appendLocation).append(outerHtml);
        } else {
            Insider.dom(mobilAppendLocation).before(outerHtml);
        }
    };

    self.setEvents = () => {
        const { previewWrapper, secondRecommenderPreviewWrapper, firstTab, secondTab } = selectors;
        const { activeTab, hide, firstTab: firstTabClass } = classes;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.first:tab:${ variationId }`,
            `${ firstTab }, ${ secondTab }`, (event) => {
                const $currentTarget = Insider.dom(event.currentTarget);
                const $previewWrapper = Insider.dom(previewWrapper);
                const $secondRecommenderPreviewWrapper = Insider.dom(secondRecommenderPreviewWrapper);

                $currentTarget.addClass(activeTab);

                if ($currentTarget.hasClass(firstTabClass)) {
                    Insider.dom(secondTab).removeClass(activeTab);
                    $previewWrapper.removeClass(hide);
                    $secondRecommenderPreviewWrapper.addClass(hide);
                } else {
                    Insider.campaign.info.show(secondRecommenderVariatinId);

                    Insider.dom(firstTab).removeClass(activeTab);
                    $secondRecommenderPreviewWrapper.removeClass(hide);
                    $previewWrapper.addClass(hide);
                }
            });
    };

    self.adjustRecommenders = () => {
        const { appendLocation, previewWrapper, secondRecommenderPreviewWrapper, tabsContent } = selectors;

        if (!Insider.campaign.isControlGroup(variationId)) {
            Insider.fns.onElementLoaded(previewWrapper, ($element) => {
                Insider.dom(tabsContent).append($element);
            }).listen();

            Insider.fns.onElementLoaded(secondRecommenderPreviewWrapper, ($element) => {
                Insider.dom(tabsContent).append($element);
            }).listen();
        }

        Insider.fns.onElementLoaded(`${ appendLocation }:visible`, () => {
            Insider.campaign.info.show(variationId);
        }).listen();
    };

    self.init();
})({});
/* OPT-174781 END */
