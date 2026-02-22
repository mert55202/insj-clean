const HamburgerMenuOld = function () {
    const { id } = camp;
    const that = this;
    const previewWrapper = `.ins-preview-wrapper-${ id }`;
    const hamburgerList = `${ previewWrapper } .ins-hamburger-menu-list`;
    const hamburgerImage = `${ previewWrapper } .ins-hamburger-menu-button-img`;
    const hamburgerButton = `${ previewWrapper } .ins-hamburger-menu-close-button`;
    const hamburgerParentCloseButton = `${ previewWrapper } .ins-hamburger-menu-button-old`;
    const hamburgerMenuItem = `${ previewWrapper } .ins-hamburger-menu-item`;
    const hamburgerMenuContainer = `${ previewWrapper } .ins-hamburger-menu-container`;
    const unfolded = #{{Unfolded}};
    const eventName = `click.insHamburgerMenuButtonOld${ id }`;

    that.closeMenu = () => {
        Insider.dom(hamburgerList).removeClass('opened').addClass('closed');

        if (Insider.dom(hamburgerList).hasClass('closed')) {
            Insider.dom(hamburgerList).attr('style', 'overflow: hidden; height: 0px; top: 100px; position: absolute;');
            Insider.dom(hamburgerImage).removeClass('closed');
            Insider.dom(hamburgerButton).addClass('closed');
        }
    };

    that.openMenu = () => {
        Insider.dom(hamburgerList).removeClass('closed').addClass('opened');

        if (Insider.dom(hamburgerList).hasClass('opened')) {
            const hamburgerListHeight = Insider.dom(hamburgerMenuItem).height() * Insider.dom(hamburgerMenuItem).length;

            Insider.dom(hamburgerList).attr('style', `overflow: hidden; height: ${ hamburgerListHeight }px; top: 100px; position: absolute;`);
            Insider.dom(hamburgerImage).addClass('closed');
            Insider.dom(hamburgerButton).removeClass('closed');
        }
    };

    that.positionAlignment = () => {
        const bottomLeftClass = '.ins-pos-bottom-left';
        const contentWrapper = '.ins-content-wrapper';
        const alignmentClass = 'ins-align-bottom-left';

        if (Insider.dom(bottomLeftClass).exists()) {
            Insider.dom(contentWrapper).addClass(alignmentClass);
        } else {
            Insider.dom(contentWrapper).removeClass(alignmentClass);
        }
    };

    that.templateInit = () => {
        if((camp.id === 0 || unfolded)) {
            that.openMenu();
        } else {
            that.closeMenu(true);
        }

        that.positionAlignment();
        that.setEvents();
    };

    that.setEvents = () => {
        Insider.eventManager.once(eventName, hamburgerParentCloseButton, that.toggleMenu);

        /* OPT-171852 START */
        Insider.eventManager.once(`scroll.product:page:${ camp.id }`, window, Insider.fns.debounce(() => {
            const $hamburgerContainer = Insider.dom(hamburgerMenuContainer);

            if (window.scrollY >= 250) {
                $hamburgerContainer.removeClass('ins-hide');
            } else {
                $hamburgerContainer.addClass('ins-hide');

            }
        }, 111));
        /* OPT-171852 END */
    };

    that.toggleMenu = () => {
        if (Insider.dom(hamburgerList).hasClass('opened')) {
            that.closeMenu();
        } else {
            that.openMenu();
        }
    };
};

const hamburgerMenuOld = new HamburgerMenuOld();

hamburgerMenuOld.templateInit();

Insider.eventManager.on(`framelessInited${ camp.id }`, hamburgerMenuOld.templateInit);



















