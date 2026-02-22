// Helpers - start
function formatPrice(options) {
    /**
     * @param {string} activeCurrency
     * @returns {object}
     */
    function getCurrencyRule (activeCurrency) {
        return (
            typeof camp.currencyFormatRules === 'string'
                ? Insider.fns.parse(camp.currencyFormatRules)
                : camp.currencyFormatRules
        )[activeCurrency];
    }

    var currency = options.currency || Insider.systemRules.call('getCurrency');
    var currencyRule = getCurrencyRule(currency) || {};
    var currencySymbol = options.currencySymbol || currencyRule.symbol;

    if (typeof currencyRule.decimalCount === 'string') {
        currencyRule.decimalCount = parseInt(currencyRule.decimalCount);
    }

    /**
     * @param {number} currentPrice
     * @param {number} floatingPrice
     * @returns {string}
     */
    function addDigitToSinglePrice(currentPrice, floatingPrice) {
        var decimalPrice = currentPrice.toString();

        if (decimalPrice.length === 1 && !floatingPrice && currencyRule.decimalCount === 2) {
            decimalPrice += currencyRule.decimalSeparator + '00';
        }

        return decimalPrice;
    }

    if (!currencyRule) {
        return addDigitToSinglePrice(options.price, 0) + ' ' + currency;
    }

    currencyRule.alignment = currencyRule.alignment.toString();
    var price = options.price.toString();
    var splittedPrice = price.toString().split('.');
    var floatingPrice = splittedPrice[1] || '';
    var basePrice = splittedPrice[0] || '';
    var formattedPrice = [];
    var percentile = 0;

    for (var i = (basePrice.length - 1); i >= 0; i--) {
        if (percentile > 0 && percentile % 3 === 0) {
            formattedPrice.push(currencyRule.thousandSeparator);
            percentile = 0;
        }
        formattedPrice.push(basePrice[i]);
        percentile++;
    }
    basePrice = formattedPrice.reverse().join('');

    if ((currencyRule.decimalCount === -1 && !floatingPrice) || !currencyRule.decimalCount) {
        return currencyRule.alignment === '1'
            ? addDigitToSinglePrice(basePrice, 0) + ' ' + currencySymbol
            : currencySymbol + ' ' + addDigitToSinglePrice(basePrice, 0);
    }

    floatingPrice = Number(basePrice.split(currencyRule.thousandSeparator).join('') + '.' + floatingPrice)
        .toFixed(currencyRule.decimalCount !== -1 ? currencyRule.decimalCount : 2)
        .split('.')[1] || '';

    if (currencyRule.alignment === '1') {
        return addDigitToSinglePrice(basePrice, floatingPrice) + currencyRule.decimalSeparator +
            floatingPrice + ' ' + currencySymbol;
    }

    return currencySymbol + ' ' + addDigitToSinglePrice(basePrice, floatingPrice) +
        currencyRule.decimalSeparator + floatingPrice;
}
function isArabic() {
    const rightToLeftLanguages = [
        'ar_AR', // Arabic
        'ar_AE', // Arabic (United Arab Emirates)
        'ar_DZ', // Arabic (Algeria)
        'ar_EG', // Arabic (Egypt)
        'ar_IQ', // Arabic (Iraq)
        'ar_JO', // Arabic (Jordan)
        'ar_KW', // Arabic (Kuwait)
        'ar_LB', // Arabic (Lebanon)
        'ar_LY', // Arabic (Libya)
        'ar_MA', // Arabic (Morocco)
        'ar_OM', // Arabic (Oman)
        'ar_QA', // Arabic (Qatar)
        'ar_SA', // Arabic (Saudi Arabia)
        'ar_SD', // Arabic (Sudan)
        'ar_SY', // Arabic (Syria)
        'ar_TN', // Arabic (Tunisia)
        'ar_YE', // Arabic (Yemen)
        'fa_IR', // Persian (Iran)
        'fa_AF', // Persian (Afghanistan - Dari)
        'ur_PK', // Urdu (Pakistan)
        'ur_IN', // Urdu (India)
        'he_IL', // Hebrew (Israel)
        'yi', // Yiddish
        'ps_AF', // Pashto (Afghanistan)
        'ku_TR', // Kurdish (Turkey)
        'ku_IR', // Kurdish (Iran)
        'ug_CN', // Uyghur (China)
        'sd_IN', // Sindhi (India)
        'sd_PK', // Sindhi (Pakistan)
        'ckb_IQ', // Central Kurdish (Iraq)
        'ckb_IR', // Central Kurdish (Iran)
    ];

    return rightToLeftLanguages.includes(Insider.systemRules.call('getLang'));
}
function setWrapperDirToRTL () {
    var wrapperSelector = '.ins-preview-wrapper-' + camp.id;

    Insider.dom(wrapperSelector).attr('dir', 'rtl');
}
// Helpers - end
'use strict';

const storyCount = Number('#{{Story Count}}');
const isPreviewScreen = camp.id === 0 && typeof window.ActionBuilder === 'undefined';
const rtl = '#{{Scroll Right to Left}}' === 'true' || isArabic();
const container = '.ins-content-wrapper-' + camp.id;
const currency = Insider.systemRules.call('getCurrency');
const userId = Insider.getUserId() || 'insiderTestUserId';
/** @type {ProductResponse[][]} */
let productsData;

/** @type {PredictiveFeedSettings} */
const feedSettings = Insider.fns.isString(camp.predictiveFeedSettings)
    ? Insider.fns.parse(camp.predictiveFeedSettings)
    : camp.predictiveFeedSettings;
const locale = Insider.systemRules.call('getLocale');

const SELECTORS = {
    AB_FULL_STORY_HEADER: '.ins-full-story-header',
    AB_STORIES: container + ' .ins-stories',
    AB_STORY_WRAP: container + ' .ins-instory',
    API_STORY_GROUP_ITEM: container + ' .instory-v2-group__item',
    STORY_IMAGE: '.ins-story-image',
    STORY_OVERLAY: container + ' .ins-instory-overlay',
    STORY_THUMBNAIL_TEXT: container + ' .ins-story-text .ins-element-content',
    STORY_TITLE: '.ins-story-text > div',
    STORY_WRAP: container + ' .ins-wrap-story',
    WRAP_FULL_STORY: '.ins-wrap-full-story',
    WRAP_STORY: '.ins-wrap-story',
    STORY_INDEX: '[data-story-index]',
    STORY_PRICE: '.ins-full-story-product-price',
    STORY_DISCOUNT_PRICE: '.ins-full-story-discount-product-price',
    /* OPT-184719 START */
    addToCartButton: '.ins-wrap-full-story-add-to-cart-button',
    storyCloseButton: '.instory-v2-top-menu__close-button',
    sliderCloseButton: '.instory-v2-modal-slider__close',
    /* OPT-184719 END */
};

const ATTRS = {
    SELECTED_ID: 'data-selected-element-id',
    STORY_INDEX: 'data-story-index',
};

const CLASSES = {
    ON_SCROLL: 'ins-on-scroll',
};

const enums = {
    AB: 'actionbuilder',
};

const request = {
    /**
     * @param {RequestPayload.get} options
     * @returns {Promise<XMLHttpRequest>}
     */
    get: options => new Promise((resolve, reject) => {
        Object.assign(options, { success: resolve, error: reject });

        Insider.request.get(options);
    }),
};

/**
 * @returns {Promise<void>}
 */
const initialize = async () => {
    if (!isValidStoryCount()) {
        return;
    }

    if (isPreviewScreen || camp.id !== 0) {
        Insider.dom(SELECTORS.STORY_OVERLAY).hide();

        const response = await Promise.all([fetchProductsFromPredictive(), initScripts()]);

        if (!isValidStoryCount()) {
            return;
        }

        productsData = response[0];

        if (Insider.fns.isEmptyArray(productsData)) {
            return;
        }

        if (Insider.__external.inStoryCoreInstance) {
            Insider.__external.inStoryCoreInstance.destroy();
        }

        const core = initInStoryCore();

        Insider.__external.inStoryCoreInstance = core;

        setLastSelectionInPreviewScreen(core);
        setEvents();

        return;
    }

    initActionBuilder();

    if (rtl) {
        setWrapperDirToRTL();
    }

    fetchProductsForAB();
};

/**
 * @returns {boolean}
 */
const isValidStoryCount = () => {
    return !(Insider.dom(container + ' .ins-wrap-full-story-product:lt(' + storyCount + ')').nodes.length < storyCount);
};

/**
 * @returns {Promise<ProductResponse[][]>}
 */
const fetchProductsFromPredictive = async () => {
    const userLocation = Insider.storage.localStorage.get('userLocation') || {};
    const requests = [];

    Insider.dom(container + ' .ins-wrap-full-story-product:lt(' + storyCount + ')').nodes.forEach((el) => {
        let recommendationUrl = Insider.dom(el).attr('data-recommendation-url');

        if (!recommendationUrl) {
            const storyName = Insider.dom(el)
                .parents('div[data-element-name]:not(.ins-full-story)')
                .attr('data-element-name') || '';
            const storyOrder = Number(storyName.replace(/[^0-9]/g, '') || 1) - 1;

            recommendationUrl = generateRecommendationUrl(storyOrder, 'api');
        }

        if (recommendationUrl.includes('{country}')) {
            if (!Insider.fns.isUndefined(userLocation.country)) {
                recommendationUrl = recommendationUrl.replace('{country}', userLocation.country);
            }

            if (!Insider.fns.isUndefined(userLocation.city)) {
                recommendationUrl = recommendationUrl.replace('{city}', userLocation.city);
            }
        }

        recommendationUrl = recommendationUrl
            .replace('insiderTestUserId', userId)
            .replace('{language}', locale)
            .replace(/{currency}/g, currency);

        if (recommendationUrl) {
            requests.push(request.get({ url: recommendationUrl, parse: true }));
        }
    });

    const responses = await Promise.all(requests);

    return responses.map((response) => response.data);
};

/**
 * @returns {Promise<void>}
 */
const initScripts = async () => {
    const requests = [];

    if (!Insider.dom('#ins-story-core-script').exists()) {
        requests.push(callScript({
            id: 'ins-story-core-script',
            url: Insider.__external.EITRI_URL + 'ins-story.js',
        }));
    }

    await Promise.all(requests);
};

/**
 * @param {{ id: string, url: string }} props
 * @returns {Promise<Event|OnErrorEventHandler>}
 */
const callScript = (props) => new Promise((resolve, reject) => {
    const $script = document.createElement('script');

    $script.id = props.id;
    $script.src = props.url;
    $script.async = true;
    $script.onload = resolve;
    $script.onerror = reject;

    document.head.append($script);
});

/**
 * @returns {import('@useinsider/instory-core/dist/lib').default}
 */
const initInStoryCore = () => {
    /**
     * @type {import('@useinsider/instory-core/dist/lib').StoryOptions}
     */
    const multiStoryConfig = {
        campId: camp.id,
        globalDuration: Number('#{{Story Duration}}'),
        isCloseButton: true,
        isEditorMode: isPreviewScreen,
        isFullScreen: false,
        isMobile: false,
        isSmartScroll: true,
        isReorder: '#{{Auto-Reorder}}' === 'true',
        isRtl: rtl,
        isVisibleScroll: false,
        size: '#{{Thumbnail Size}}',
        stories: getStoryConfig(),
        specialStyle: {
            circleActiveColor: '#{{Active Story}}',
            circleSeenColor: '#{{Seen Story}}',
            progressBarColor: '#{{Progress Bar}}',
            storyGroupNameColor: '#{{Story Name}}',
            storyGroupAlignment: '#{{Alignment}}',
            storyGroupTextDisplay: '#{{Optional Title}}',
        },
    };

    return new window.InStoryCore(multiStoryConfig);
};

/**
 * @param {import('@useinsider/instory-core/dist/lib').default} core
 * @returns {void}
 */
const setLastSelectionInPreviewScreen = (core) => {
    if (!(isPreviewScreen && window.top.activeDomain === enums.AB)) {
        return;
    }

    const lastSelectedElementId = '#' + Insider.dom(SELECTORS.AB_STORY_WRAP).attr(ATTRS.SELECTED_ID);
    const isClickedFullStory = Insider.dom(lastSelectedElementId).closest(SELECTORS.WRAP_FULL_STORY).exists();

    if (isClickedFullStory) {
        const storyGroupId = Insider.dom(lastSelectedElementId)
            .closest(SELECTORS.STORY_WRAP)
            .find(SELECTORS.STORY_INDEX)
            .attr(ATTRS.STORY_INDEX);

        core.showForEditorMode(getStoryIdByStoryGroupId(Number(storyGroupId)));
    } else {
        const selectedStoryGroupIndex = Insider.dom(lastSelectedElementId).closest(SELECTORS.WRAP_STORY).index();
        const $targetStoryGroup = Insider.dom(SELECTORS.API_STORY_GROUP_ITEM)
            .eq(selectedStoryGroupIndex - 1)
            .getNode(0);

        if ($targetStoryGroup) {
            $targetStoryGroup.scrollIntoView({ block: 'nearest', inline: 'start' });
        }
    }
};

/**
 * @param {number} stroyGroupId
 * @returns {number}
 */
const getStoryIdByStoryGroupId = (stroyGroupId) => {
    return productsData.reduce((previousValue, currentValue, index) => {
        if (index >= stroyGroupId) {
            return previousValue;
        }

        return previousValue + currentValue.length;
    }, 100);
};

/**
 * @returns {import('@useinsider/instory-core/dist/lib').StoryGroup[]}
 */
const getStoryConfig = () => {
    /** @type {import('@useinsider/instory-core/dist/lib').StoryGroup[]} */
    const storyList = [];

    for (let i = 0, id = 100; i < storyCount; i += 1) {
        const $storyGroup = Insider.dom(container + ' .ins-wrap-story:eq(' + i + ')');
        const storyGroupId = Number($storyGroup.find('[data-story-index]').attr('data-story-index')) || 0;
        const $text = $storyGroup.find(SELECTORS.STORY_THUMBNAIL_TEXT);
        const $img = $storyGroup.find(SELECTORS.STORY_IMAGE);
        const items = productsData[i].map((product) => {
            const storyId = id;
            const $story = $storyGroup.find(SELECTORS.WRAP_FULL_STORY).getNode(0);

            id += 1;

            return createStoryItem($story, product, storyId);
        });

        if (items.length === 0) {
            // eslint-disable-next-line no-continue
            continue;
        }

        storyList.push({
            id: storyGroupId,
            items,
            name: $storyGroup.find(SELECTORS.STORY_TITLE).prop('outerHTML'),
            photo: getImageUrl($img),
            photoBackgroundColor: $img.css('backgroundColor'),
            photoBackgroundSize: ($img.nodes[0].style['backgroundSize'] || 'cover'),
            scheduling: false,
            style: {
                fontSize: $text.css('fontSize'),
                color: $text.css('color'),
                fontWeight: $text.css('fontWeight'),
            },
        });
    }

    return storyList;
};

/**
 * @param {HTMLElement} storyEl
 * @param {ProductResponse} product
 * @param {number} storyId
 * @returns {import('@useinsider/instory-core/dist/lib').StoryItem}
 */
const createStoryItem = (storyEl, product, storyId) => {
    const $story = Insider.dom(storyEl.outerHTML);
    const originalPrice = (product.original_price || {})[currency] || 0;
    const price = (product.price || {})[currency] || 0;
    const isSwipe = $story.find(container + ' .ins-full-story').attr('data-button-type') === 'swipe';
    const $button = isSwipe
        ? $story.find(container + ' .ins-wrap-full-story-swipe-button')
        : $story.find('.ins-wrap-full-story-button');
    const buttonText = $button.find(container + ' .editable').text();

    $story.find(SELECTORS.AB_FULL_STORY_HEADER).remove();
    $story.css('display', 'block');

    $story.find('.ins-full-story-product-title').text(product.name);
    $story.find(SELECTORS.STORY_PRICE).text(formatPrice({ price: originalPrice }));
    $story.find(SELECTORS.STORY_DISCOUNT_PRICE).text(formatPrice({ price: price }));
    $story.find('.ins-full-story-product-image').css('background-image', 'url("' + product.image_url + '")');
    $story.find('.ins-wrap-full-story-add-to-cart-button').attr('data-product-id', product.item_id);
    $button.find('a').attr('href', product.url);

    // Remove the </div> element inside </a> element for creating a proper link element in API side
    if (buttonText) {
        $button.find('.ins-element-link').text(buttonText);
    }

    // Don't use classes for styling here, the action builder's price toggle overwrites classes
    if (price > 0 && price < originalPrice) {
        $story.find(SELECTORS.STORY_PRICE).css('text-decoration', 'line-through');
        $story.find(SELECTORS.STORY_DISCOUNT_PRICE).css('display', 'block');
    } else {
        $story.find(SELECTORS.STORY_PRICE).css('text-decoration', 'none');
        $story.find(SELECTORS.STORY_DISCOUNT_PRICE).css('display', 'none');
    }

    return {
        id: storyId,
        type: 'html',
        contentHtml: $story.prop('outerHTML'),
        style: {},
    };
};

/**
 * @param {DOM} $img
 * @returns {string}
 */
const getImageUrl = ($img) => {
    const emptyImage = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';
    const src = $img.css('background-image').replace('url(', '').replace(')', '').replace(/"/g, '');

    if (src === 'none') {
        return emptyImage;
    }

    return src;
};

/* Action Builder Methods */
const initActionBuilder = () => {
    Insider.dom(SELECTORS.AB_STORIES).attr('story-count', storyCount);
    Insider.dom(SELECTORS.STORY_WRAP + ':lt(' + storyCount + ')').show();
    Insider.dom(SELECTORS.STORY_WRAP + ':not(:lt(' + storyCount + '))').remove();

    setScrollable();
};

/**
 * @returns {void}
 */
const setScrollable = () => {
    const $storiesWrapper = Insider.dom(SELECTORS.AB_STORIES);
    const $storyGroupScroll = $storiesWrapper.getNode(0);
    let isClicked = false;
    let clickPosition = 0;
    let scrollPosition = 0;

    const resetScrollable = function () {
        isClicked = false;
        clickPosition = 0;
        scrollPosition = 0;
        $storiesWrapper.removeClass(CLASSES.ON_SCROLL);
    };

    Insider.eventManager.off('mousedown', SELECTORS.AB_STORIES).on('mousedown', SELECTORS.AB_STORIES, (event) => {
        if (event.target.contentEditable === 'true') {
            return;
        }

        isClicked = true;
        clickPosition = event.pageX;
        scrollPosition = $storiesWrapper.nodes[0].scrollLeft;
    });

    Insider.eventManager.off('mousemove', SELECTORS.AB_STORIES).on('mousemove', SELECTORS.AB_STORIES, (event) => {
        if (isClicked) {
            $storiesWrapper.nodes[0].scrollLeft = (scrollPosition + clickPosition) - event.pageX;
            $storiesWrapper.addClass(CLASSES.ON_SCROLL);
        }
    });

    Insider.eventManager.off('mouseup', SELECTORS.AB_STORIES).on('mouseup', SELECTORS.AB_STORIES, resetScrollable);
    Insider.eventManager.off('mouseup', document).on('mouseup', document, resetScrollable);

    setScrollAlignment($storyGroupScroll);
};

/**
 * @param {HTMLElement} $storyGroupScroll
 * @returns {void}
 */
const setScrollAlignment = ($storyGroupScroll) => {
    if ($storyGroupScroll.clientWidth < $storyGroupScroll.scrollWidth) {
        $storyGroupScroll.style.justifyContent = 'flex-start';
    } else {
        $storyGroupScroll.style.justifyContent = '#{{Alignment}}';
    }
};

const fetchProductsForAB = async () => {
    if (Object.keys(feedSettings).length < 1) {
        return;
    }

    const productRequests = [];
    const storyGroups = [];

    for (let counter = 0; counter < storyCount; counter += 1) {
        const $storyGroup = Insider.dom(container + ' .ins-wrap-full-story-product:eq(' + counter + ')');
        const storyName = $storyGroup
            .parents('div[data-element-name]:not(.ins-full-story)')
            .attr('data-element-name') || '';
        const storyOrder = Number(storyName.replace(/[^0-9]/g, '') || 1) - 1;
        const urlForAB = generateRecommendationUrl(storyOrder, 'ab');
        const urlForAPI = generateRecommendationUrl(storyOrder, 'api');

        $storyGroup.attr('data-recommendation-url', urlForAPI);

        productRequests.push(fetchProductsByCaching(urlForAB));
        storyGroups.push({ $storyGroup, storyOrder });
    }

    const products = await Promise.all(productRequests);

    storyGroups.forEach((config, i) => {
        const product = products[i];

        if (!product) {
            resetProductName(config.$storyGroup);

            return;
        }

        updateProductInAB(config.$storyGroup, config.storyOrder, product[0]);
    });
};

/**
 * @param {number} storyOrder
 * @param {'ab'|'api'} type
 */
const generateRecommendationUrl = (storyOrder, type) => {
    const feedSource = feedSettings.feedSource || [];
    const serviceUrl = feedSettings.endpoints.serviceUrl;
    const selectedCategories = feedSettings.selectedCategories || [];
    const algorithm = feedSource[storyOrder] || 'mostViewed';
    const storySelectedCategory = (selectedCategories[storyOrder] || '').replace(' ~ ', '", "');
    let recommendationUrl = feedSettings.endpoints[algorithm]
        .replace('{userId}', userId)
        .replace('{categoryList}', encodeURIComponent(storySelectedCategory))
        .replace('{partnerId}', feedSettings.pId);

    if (algorithm === 'manualMerchandising') {
        recommendationUrl = recommendationUrl
            .replace('{productId}', feedSettings.manualProducts[storyOrder].join(','));
    }

    if (feedSettings.filters && feedSettings.filters[storyOrder]) {
        feedSettings.filters[storyOrder].forEach((filter) => {
            let filterValue = filter.operator.operator === '||' ? filter.value.replace(/,/g, '||') : filter.value;

            // TODO Below "in_stock related code block" is temporary and will be deleted after removing
            //  the in_stock attribute filter from the Recommendation filters.
            if (filter.attribute.attributeType === 'Boolean' && filter.attribute.attributeName === 'in_stock') {
                filterValue = Number(filterValue);
            }

            recommendationUrl += '&filter=' +
            '[' + filter.attribute.attributeName + ']' +
            '[' + (filter.operator.operator === '||' ? '=' : filter.operator.operator) + ']' +
            '[' + encodeURIComponent(filterValue) + ']';
        });
    }

    recommendationUrl = serviceUrl + recommendationUrl;

    if (type === 'api') {
        return recommendationUrl.replace('{size}', feedSettings.feedSize[storyOrder] || 5);
    }

    if (algorithm === 'locationBased') {
        recommendationUrl = recommendationUrl
            .replace('{country}', 'TRY')
            .replace('{city}', 'Istanbul');
    }

    return recommendationUrl
        .replace('{language}', locale)
        .replace(/{currency}/g, currency)
        .replace('{size}', storyCount);
};

/**
 * @param {string} url
 * @returns {Promise<false|ProductResponse[]>}
 */
const fetchProductsByCaching = async (url) => {
    Insider.__external.cachedStories = Insider.__external.cachedStories || {};

    if (hasStoryDataInCache(url)) {
        return Insider.__external.cachedStories[url];
    }

    Insider.__external.cachedStories = Insider.__external.cachedStories || {};

    const response = await request.get({ url, parse: true });

    if (response.success && response.data.length > 0) {
        Insider.__external.cachedStories[url] = response.data;

        return response.data;
    }

    return false;
};

/**
 * @param {string} url
 * @returns {boolean}
 */
const hasStoryDataInCache = (url) => Insider.__external.cachedStories && Insider.__external.cachedStories[url];

/**
 * @param {DOM} $storyGroup
 * @param {number} storyOrder
 * @param {ProductResponse} product
 */
const updateProductInAB = ($storyGroup, storyOrder, product) => {
    const $name = $storyGroup.find(container + ' .ins-wrap-full-story-product-name div');
    const $originalPrice = $storyGroup.find(container + ' .ins-wrap-full-story-product-price div');
    const $discountedPrice = $storyGroup.find(container + ' .ins-wrap-full-story-product-discount-price');
    const $img = $storyGroup.find(container + ' .ins-full-story-product-image');
    const productPrice = (product.original_price || {})[currency] || 0;
    const productDiscountPrice = (product.price || {})[currency] || 0;

    $img.css('background-image', 'url("' + (product.image_url || '') + '")');
    $name.text(product.name || '');
    $originalPrice.text(formatPrice({ price: productPrice }));
    $discountedPrice.find('div').text(formatPrice({ price: productDiscountPrice }));

    if (productPrice === 0) {
        $originalPrice.hide();
    }

    if (productDiscountPrice === 0) {
        $discountedPrice.find('div').hide();
    } else {
        $discountedPrice.show();
    }
};

/**
 * @param {DOM} $storyGroup
 */
const resetProductName = ($storyGroup) => {
    $storyGroup.find(container + ' .ins-wrap-full-story-product-name div').text('MONDAIN WATCH');
};

const setEvents = () => {
    /* OPT-184719 START */
    const { addToCartButton, storyCloseButton, sliderCloseButton } = SELECTORS;

    Insider.eventManager.on(`click.add:to:cart:${ camp.id }`, addToCartButton, (event) => {
        const productId = Insider.dom(event.currentTarget).attr('data-product-id');

        Insider.systemRules.call('spAddToCart').addToBasket(productId, '', { product: productId });

        event.preventDefault();
    });

    Insider.eventManager.on('click.close', storyCloseButton, () => {
        Insider.dom(sliderCloseButton).click();
    });
    /* OPT-184719 END */
};

initialize();
Insider.eventManager.on('framelessInited' + camp.id, initialize);