/* OPT-61103 START */
(function (self) {
    var variationId = 27;
    var classes = {
        styleWrapperClass: 'ins-custom-style-' + variationId,
        cloneItem: 'ins-clone-item-' + variationId,
        cloneLinkItem: 'ins-clone-link-item-' + variationId,
        displayNone: 'ins-display-none-' + variationId,
    };
    var selectors = {
        appCarouselItem: '.custom-slider app-carousel-item',
        appCarouselItemLink: '.custom-slider .' + classes.cloneItem + ' a:first',
        carouselSlider: '.custom-slider .carousel.carousel-slider',
    };

    self.init = function () {
        self.reset();
        self.setCss();
        self.hideElement();
        self.buildHtml();
        self.setEvents();

        return true;
    };

    self.reset = function () {
        Insider.dom('.' + classes.displayNone).removeClass(classes.displayNone);
        Insider.dom('.' + classes.cloneItem + ', ' + '.' + classes.styleWrapperClass).remove();
    };

    self.setCss = function () {
        var style =
            '.' + classes.displayNone + '{' +
            '    display: none;' +
            '}';

        Insider.dom('<style>').addClass(classes.styleWrapperClass).html(style).appendTo('head');
    };

    self.hideElement = function () {
        Insider.dom(selectors.carouselSlider + ', ' + selectors.appCarouselItem).addClass(classes.displayNone);
    };

    self.buildHtml = function () {
        Insider.dom('.custom-slider div:first').append(
            Insider.dom(selectors.appCarouselItem).first().clone()
                .removeClass(classes.displayNone).addClass(classes.cloneItem));

        Insider.dom(selectors.appCarouselItem + ' img')
            .attr('src',
                'https://image.useinsider.com/flylevel/defaultImageLibrary/Banner%20Mobile%28ZLTEEVEwp1h%29-1621524731.jpeg');

        var $appCarouselItemLinkClone = Insider.dom(selectors.appCarouselItemLink)
            .clone(true).addClass(classes.cloneLinkItem);

        Insider.dom(selectors.appCarouselItemLink).addClass(classes.displayNone);

        Insider.dom(selectors.appCarouselItemLink).after(Insider.dom($appCarouselItemLinkClone));
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.ins:app:carousel:item:' + variationId, '.' + classes.cloneLinkItem,
            function () {
                window.open('https://www.flylevel.com/es/ofertas/vuelos-baratos-verano-2021-desde-argentina/', '_blank');
            });
    };

    self.init();
})({});
/* OPT-61103 END */