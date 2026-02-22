// Helpers - start
const wrapper = `.ins-preview-wrapper-${ camp.id }`;

function resizeImageInSocialProof() {
    if (camp.id !== 0) {
        return;
    }

    const selectors = {
        textArea: `${ wrapper } .ins-dynamic-text-area.ins-dynamic-attribute-popup`,
        textContent: `${ wrapper } .ins-adaptive-description`,
        image: `${ wrapper } .ins-image`,

    };
    const $textContent = document.querySelector(selectors.textContent);
    const $imageContent = document.querySelector(selectors.image);
    const minHeight = 60;
    let newHeight;

    const resizeImage = function () {
        if (!$textContent || !$imageContent) {
            return;
        }

        newHeight = $textContent.offsetHeight;

        $imageContent.style
            .setProperty('height', `${ newHeight < minHeight ? minHeight : newHeight }px`, 'important');
    };

    resizeImage();
    setTimeout(resizeImage, 500);

    Insider.eventManager
        .off('keyup.resize:image', selectors.textArea)
        .on('keyup.resize:image', selectors.textArea, function () {
            resizeImage();
        });
    Insider.eventManager
        .off('keydown.resize:image', selectors.textArea)
        .on('keydown.resize:image', selectors.textArea, function () {
            resizeImage();
        });
}

// Helpers - end
resizeImageInSocialProof();

/* OPT-207607-START */
const { originalPrice, price } = Insider.systemRules.call('getCurrentProduct');
const { discountedProduct, notDiscountedProduct, dynamicAttribute } = {
    discountedProduct: `${ wrapper } .ins-discounted-product`,
    notDiscountedProduct: `${ wrapper } .ins-not-discounted-product`,
    dynamicAttribute: `${ wrapper } .ins-dynamic-attribute`
};
const $discounetProduct = Insider.dom(discountedProduct);
const $notDiscountedProduct = Insider.dom(notDiscountedProduct);
const displayNoneClass = 'ins-display-none';

if (camp.id !== 0) {
    if (originalPrice > price) {
        $discounetProduct.removeClass(displayNoneClass);
        $notDiscountedProduct.addClass(displayNoneClass);
    } else {
        $notDiscountedProduct.removeClass(displayNoneClass);
        $discounetProduct.addClass(displayNoneClass);
        Insider.dom(dynamicAttribute).text(Number(Insider.dom(`${ dynamicAttribute }:eq(0)`).text()) * 2);
    }
}
/* OPT-207607-END */
