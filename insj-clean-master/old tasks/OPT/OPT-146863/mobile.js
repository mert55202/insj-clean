    /* OPT-146863 START */
    smartRecommenderSlider.setOwlCarousel = () => {
        const owlCarouselSelector = `${ mainWrapper } .owl-carousel`;

        Insider.dom('.jCarouselLite').addClass(templateConfig.classes.hideRecommenderClass);

        if (Insider.fns.isFunction($) && Insider.dom(owlCarouselSelector).exists() &&
            Insider.fns.isFunction($(owlCarouselSelector).owlCarousel)) {
            $(owlCarouselSelector).owlCarousel({
                loop: true,
                nav: true,
                navigation: true,
                navText: [
                    '<span aria-label="Previous">‹</span>',
                    '<span aria-label="Next">›</span>'
                ],
                dots: false,
                autoplay: true,
                autoplayTimeout: 3000,
                smartSpeed: 700,
                autoplayHoverPause: true,
                responsiveClass: true,
                responsive: {
                    0: {
                        items: 2
                    },
                    768: {
                        items: 4
                    }
                }
            });
        }

        Insider.dom(`${ mainWrapper } .owl-nav`).remove();
    };
    /* OPT-146863 END */

smartRecommenderSlider.setOwlCarousel(); /* OPT-146863 */

/* QH-112918 START */
if (product.original_price.TRY > product.price.TRY) {
    const discountPercentage = Math.round(100 * (product.original_price.TRY - product.price.TRY) /
        product.original_price.TRY, 10);
        
    this.global.itemContainer.find('.ins-dicount-rate-container-209279').css('display', 'block');
    this.global.itemContainer.find('.ins-dicount-rate-209279').text('').text(`${ discountPercentage }%`);
} else {
        this.global.itemContainer.find('.ins-dicount-rate-container-209279').css('display', 'none');
}
/* QH-112918 END */

const windowItemCount = window.innerHeight > window.innerWidth ? 2 : 4; /* OPT-146863 */