/* OPT-141365 START */
((self) => {
    'use strict';

    const classes = {
        style: `ins-style-${ camp.id }`,
        changeBackground: `ins-change-background-${ camp.id }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        parentElement: '.aem-GridColumn'
    });

    self.init = () => {
        self.reset();
        self.buildCSS();
        self.manipulateDOM();
    };

    self.reset = () => {
        const { style, changeBackground } = selectors;

        Insider.dom(style).remove();

        Insider.dom(changeBackground).removeClass(classes.changeBackground);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.changeBackground } {
            background: #F8F8F8;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.manipulateDOM = () => {
        Insider.dom(mainWrapper).parents(selectors.parentElement).addClass(classes.changeBackground);
    };

    self.init();
})({});
/* OPT-141365 END */