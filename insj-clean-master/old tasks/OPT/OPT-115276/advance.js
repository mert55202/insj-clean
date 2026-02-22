// Helpers - start
function resizeImageInSocialProof() {
    if (camp.id !== 0) {
        return;
    }

    var wrapper = '.ins-preview-wrapper-' + camp.id;
    var selectors = {
        textArea: wrapper + ' .ins-dynamic-text-area.ins-dynamic-attribute-popup',
        textContent: wrapper + ' .ins-adaptive-description',
        image: wrapper + ' .ins-image'
    };
    var $textContent = document.querySelector(selectors.textContent);
    var $imageContent = document.querySelector(selectors.image);
    var minHeight = 60;
    var newHeight;

    var resizeImage = function () {
        if (!$textContent || !$imageContent) {
            return;
        }

        newHeight = $textContent.offsetHeight;

        $imageContent.style
            .setProperty('height', (newHeight < minHeight ? minHeight : newHeight) + 'px', 'important');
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

function isUrlEmpty(redirectLink) {
    return [undefined, '', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;
}

function manageRedirect(config) {
    if (camp.id !== 0 && !isUrlEmpty(config.redirectLink)) {
        $wrapper = Insider.dom(config.wrapper);
        var namespace = '.insWrapperRedirect';
        var elementLinkClass = 'ins-element-link';

        $wrapper.css('cursor', 'pointer').addClass(elementLinkClass);

        Insider.eventManager.off(namespace, $wrapper).on('click' + namespace, $wrapper, function (event) {
            var $element = Insider.dom(event.target);
            var isNewTab = typeof config.newTab === 'string' ? config.newTab !== 'false' : config.newTab;

            if ($element.attr('class').match(/ins-own-link-available|ins-close-button/) === null) {
                var $clickJoinElement = Insider.dom(config.logClass);

                if ($clickJoinElement.exists()) {
                    $clickJoinElement.click();
                }

                if (isNewTab) {
                    window.open(config.redirectLink, '_blank');
                } else {
                    window.location.href = config.redirectLink;
                }

                return true;
            }
        });
    }
}
// Helpers - end
resizeImageInSocialProof();

/* OPT-115276 START */
Insider.eventManager.once(`DOMSubtreeModified.product:content-${ camp.id }`, '.product-image-container',
    Insider.fns.debounce(() => {
        //Insider.campaign.info.show(169);
        console.log('ey')
    }, 20));
console.log('dışarısı')
/* OPT-115276 END */

/* OPT-115276 START */
Insider.fns.onElementLoaded('.add-to-cart-footer-section', () => {
    if (window.innerWidth < 768) {
        Insider.dom('.add-to-cart-footer-section').addClass('ins-add-to-cart-footer');
    }
}).listen();

true;
/* OPT-115276 END */

Insider.eventManager.once(`DOMSubtreeModified.product:content:${ camp.id }`, '.product-image-container',
    Insider.fns.debounce(() => {
        Insider.campaign.info.show(camp.id);
        
        if (window.innerWidth < 768) {
        Insider.dom('.add-to-cart-footer-section').addClass('ins-add-to-cart-footer');
        }
    }, 20));