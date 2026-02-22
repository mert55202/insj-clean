/* OPT-167547 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 1791 : 1792;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const notifications = [
        {
            iconLink: 'https://image.useinsider.com/mizuno/2738/Xkk6gYM7rqLq4xUBkOIq1715248177.png',
            url: 'https://tur.mizuno.com/arama?q=daichi',
            messages: ['Wave Daichi Yenilendi', 'Vibram farkını hemen test edin'],
        },
    ];

    const config = {
        sizes: {
            icon: '60px',
            font: '12px',
        },
        notificationDistance: '5px',
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        /* OPT-173813 START */
        allignRight: `ins-custom-allign-right-${ variationId }`,
        hide: `ins-hide-${ variationId }`
        /* OPT-173813 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        bell: '#dropdownBell',
        notificationContainer: '.dropdown-bell-menu .alert:eq(0)',
        dropdownMenu: '.dropdown-menu.dropdown-bell-menu.dropdown-menu-end' /* OPT-173813 */
    });

    self.init = () => {
        if (variationId) {
            self.setCampaign();
            self.setEvents();
        }
    };

    self.setCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.travelNotifications();
        }
    };

    self.reset = () => {
        const { style, wrapper, allignRight } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(allignRight).removeClass(classes.allignRight);
    };

    self.buildCSS = () => {
        const { wrapper, container, allignRight, hide } = selectors;
        const { notificationDistance, sizes } = config;
        const { icon, font } = sizes;

        const customStyle =
        `${ wrapper } {
            display: flex;
        }
        ${ wrapper } a{
            display: flex;
            align-items: center;
            margin: ${ notificationDistance };
            cursor: pointer;
            user-select: none;
            font-size: ${ font };
            color: black !important;
        } 
        ${ wrapper } img {
            width: ${ icon };
            height: ${ icon };
            margin-right: 10px;
        }
        ${ container } {
            display: flex;
            text-align: left;
        }
        /* OPT-173813 START */
        ${ allignRight } {
            left: -230px !important;
        }
        ${ hide } {
            display: none !important;
        }`;
        /* OPT-173813 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.travelNotifications = () => {
        /* OPT-173813 START */
        const { dropdownMenu, notificationContainer } = selectors;

        Insider.dom(dropdownMenu).addClass(classes.allignRight);
        Insider.dom(notificationContainer).text('');
        /* OPT-173813 END */

        notifications.forEach(self.generateNotification);
    };

    self.generateNotification = (notification) => {
        const { wrapper, container, goal } = classes;
        const { iconLink, messages, url } = notification;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <a href="${ url }">
                <img src="${ iconLink }" />
                <div class="${ container }">
                    ${ messages.join('</br>') }
                </div>
            </a>
        </div>`;

        Insider.dom(selectors.notificationContainer).append(outerHtml);
    };

    self.setEvents = () => {
        /* OPT-173813 START */
        const { bell, wrapper, dropdownMenu } = selectors;
        const { hide } = selectors;
        /* OPT-173813 END */

        Insider.eventManager.once(`pointerup.open:notification:${ variationId }`, `${ bell }, ${ wrapper }`,
            (event) => {
                if (event.isPrimary) {
                    if (event.currentTarget.matches(bell)) {
                        Insider.dom(dropdownMenu).addClass(hide); /* OPT-173813 */

                        setTimeout(() => {
                            self.setCampaign();

                            Insider.campaign.custom.show(variationId);

                            Insider.dom(dropdownMenu).removeClass(hide); /* OPT-173813 */
                        }, 100);
                    } else if (event.currentTarget.matches(wrapper)) {
                        if (!Insider.campaign.getCampaignStorage(variationId)?.joined) {
                            Insider.campaign.info.storeJoinLog(variationId);

                            Insider.campaign.updateCampaignCookie({
                                joined: true
                            });
                        }
                    }
                }
            });
    };

    self.init();
})({});
/* OPT-167547 END */