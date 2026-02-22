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

// Helpers - end
resizeImageInSocialProof();

Insider.dom('.ins-dynamic-element-tag.ins-dynamic-attribute').hide(); /* OPT-101847 */