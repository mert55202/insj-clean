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
    var minHeight = 80;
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
        });}function applyCloseButtonSettings () {
    const isOnApi = camp.id !== 0;

    if (!isOnApi) {
        return;
    }

    const previewWrapper = `.ins-preview-wrapper-${camp.id}`;
    const ENUMS = {
        SELECTORS: {
            CLOSE_BUTTON_WRAPPER: `${previewWrapper} .ins-element-close-button`,
            CLOSE_BUTTON_CONTENT: `${previewWrapper} .ins-element-content`
        },
        CLASSES: {
            HIDE_ELEMENT: 'ins-display-none'
        },
        ATTRIBUTES: {
            CLOSE_BUTTON_DELAY_STATUS: 'close-button-delay-status',
            CLOSE_BUTTON_DELAY_VALUE: 'close-button-delay-value'
        }
    };
    const { SELECTORS, CLASSES, ATTRIBUTES } = ENUMS;
    const $closeButtonWrapper = Insider.dom(SELECTORS.CLOSE_BUTTON_WRAPPER);
    const $closeButton = $closeButtonWrapper.find(SELECTORS.CLOSE_BUTTON_CONTENT);
    const closeButtonDelayStatus = $closeButton.attr(ATTRIBUTES.CLOSE_BUTTON_DELAY_STATUS) === 'true';
    const closeButtonDelayValue = Number($closeButton.attr(ATTRIBUTES.CLOSE_BUTTON_DELAY_VALUE)) || 0;

    if (closeButtonDelayStatus) {
        $closeButtonWrapper.addClass(CLASSES.HIDE_ELEMENT);

        setTimeout(() => {
            $closeButtonWrapper.removeClass(CLASSES.HIDE_ELEMENT);
        }, closeButtonDelayValue * 1000);
    }}/**
 * @param {string} redirectLink
 * @returns {boolean}
 */

function isUrlEmpty(redirectLink) {
    return [undefined, '', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;}/**
 * @description used to redirect when clicked on the wrapper
 * @param {Object} config
 * @param {string} config.wrapper
 * @param {string} config.redirectLink
 * @param {string} [config.logClass]
 * @param {boolean} [config.newTab]
 */

function manageRedirect(config) {
    if (camp.id !== 0 && !isUrlEmpty(config.redirectLink)) {
        $wrapper = Insider.dom(`.ins-preview-wrapper-${camp.id} ${config.wrapper}`);
        var namespace = '.insWrapperRedirect';
        var elementLinkClass = 'ins-element-link';

        $wrapper.css('cursor', 'pointer').addClass(elementLinkClass);

        Insider.eventManager.off(namespace, $wrapper).on('click' + namespace, $wrapper, function (event) {
            var $element = Insider.dom(event.target);
            var isNewTab = typeof config.newTab === 'string' ? config.newTab !== 'false' : config.newTab;
            const tagName = ($element.getNode(0) || {}).tagName || '';
            const isSpanHasLink = tagName === 'SPAN' && $element.attr('data-href');
            const isSubLinkElement = isSpanHasLink && event.target === event.currentTarget;
            const hasSubLink = Insider.dom(event.currentTarget).find('[data-href]');
            const isClickedOnSubLink = isSpanHasLink && event.target !== event.currentTarget;
            const isValidElement = ($element.attr('class') || '')
                .match(/ins-own-link-available|ins-close-button/) === null;
            const $parent = $element.parent();
            const isCloseButton = $parent.attr('id') && $parent.attr('id').indexOf('close-button-') !== -1
                && $parent.closest('.ins-element-close-button').length > 0;

            if ((!isClickedOnSubLink || isSubLinkElement) && (isValidElement || hasSubLink) && !isCloseButton) {
                var $clickJoinElement = Insider.dom(`.ins-preview-wrapper-${camp.id} ${config.logClass}`);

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
    }}// Helpers - end
const isOnApi = camp.id !== 0;
const previewWrapper = '.ins-preview-wrapper-' + camp.id;
const responsiveBanner = {
    notificationContent: '.ins-notification-content-' + camp.id,
    redirectLink: '#{{Top Bar Link}}',
    newTab: '#{{Open In New Tab}}',
    layoutWrapper: previewWrapper + ' .ins-responsive-banner-layout-container:visible .ins-layout-wrapper,' +
        previewWrapper + ' .ins-responsive-banner-layout-container:visible a.ins-element-link span[data-href]',
};
const redirectList = [];

/**
 * @returns {void}
 */
const setAllRedirectLink = () => {
    Insider.dom(responsiveBanner.layoutWrapper).each((key, element) => {
        const $that = Insider.dom(element);
        const redirectObject = {
            wrapper: '#' + $that.attr('id'),
            redirectLink: $that.attr('data-href'),
            newTab: $that.attr('data-blank'),
        };

        redirectList.push(redirectObject);
    });

    redirectList.forEach(manageRedirect);
};

applyCloseButtonSettings();
resizeImageInSocialProof();
setAllRedirectLink();




























