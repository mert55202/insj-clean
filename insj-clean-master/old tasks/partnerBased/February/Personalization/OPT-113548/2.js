// Helpers - start
function getElementSelector(alias, prefix) {
    if (!enums) {
        return;
    }

    var prefixes = { class: '.', id: '#' };

    return (prefixes[prefix] || '') + enums[alias];
}
function getFormTranslation() {
    var isOnApi = camp.id !== 0;
    var defaultConfig = {
        language: 'en_US',
        translation: {
            form1: { day: 'Day', hour: 'Hour', minute: 'Minute', second: 'Second' },
            form2: { day: 'Days', hour: 'Hours', minute: 'Minutes', second: 'Seconds' }
        }
    };
    var language = isOnApi
        ? Insider.campaign.get(camp.id).lang[0]
        : ((window.ActionBuilder && ActionBuilder.settings.campaignLang) || '').split(',')[0];

    if (Insider.fns.isUndefined(getFormTranslation.language)) {
        getFormTranslation.language = Insider.systemRules.call('getLang');
    }

    if (typeof Insider.utils.pluralForm[language] === 'undefined') {
        language = getFormTranslation.language;
    }

    return {
        language: language || defaultConfig.language,
        translation: Insider.utils.pluralForm.translations[language] || defaultConfig.translation,
    };
}
function getNumberTranslation(type, number) {
    var formTranslation = getFormTranslation();
    var campLang = formTranslation.language;
    var dateTrans = formTranslation.translation;

    return Insider.utils.pluralForm.getFormText(
        campLang,
        number,
        [
            dateTrans.form1[type],
            (dateTrans.form2 || [])[type],
            (dateTrans.form3 || [])[type],
            (dateTrans.form4 || [])[type],
        ]
    );
}
function instoryInitCountdown(storyIDs) {
    /**
     * @param {DOM} $figure
     * @param {string} value
     */
    var animateFigure = function ($figure, value) {
        var $topPart = $figure.find('.top');
        var $bottomPart = $figure.find('.bottom');
        var $backTopPart = $figure.find('.top-back');
        var $backBottomPart = $figure.find('.bottom-back');

        $backTopPart.find('span').html(value);
        $backBottomPart.find('span').html(value);

        window.InsAnimation.Animate.to($topPart, 0.8, {
            rotationX: '-180deg',
            transformPerspective: 300,
            ease: window.InsAnimation.Quart.easeOut,
            onComplete: function() {
                $topPart.html(value);
                $bottomPart.html(value);

                window.InsAnimation.Animate.set($topPart, { rotationX: 0 });
            }
        });

        window.InsAnimation.Animate.to($backTopPart, 0.8, {
            rotationX: 0,
            transformPerspective: 300,
            ease: window.InsAnimation.Quart.easeOut
        });
    };

    /**
     * @param {string} value
     * @param {DOM} $figureOne
     * @param {DOM} $figureTwo
     */
    var checkTime = function (value, $figureOne, $figureTwo) {
        var newFirstDigit = value.toString().charAt(0);
        var newSecondDigit = value.toString().charAt(1);
        var $figureOneDigit = $figureOne.find('.top').html();
        var $figureTwoDigit = $figureTwo.find('.top').html();

        if (value >= 10) {
            if ($figureOneDigit !== newFirstDigit) {
                animateFigure($figureOne, newFirstDigit);
            }

            if ($figureTwoDigit !== newSecondDigit) {
                animateFigure($figureTwo, newSecondDigit);
            }
        } else {
            if ($figureOneDigit !== '0') {
                animateFigure($figureOne, 0);
            }

            if ($figureTwoDigit !== newFirstDigit) {
                animateFigure($figureTwo, newFirstDigit);
            }
        }
    };

    var countdownWrappersSelector;

    if (storyIDs && storyIDs.detail) {
        var selectors = [];

        storyIDs.detail.forEach(function (storyID) {
            selectors.push(
                '#instory-modal .story-viewer[data-story-id="story-' + storyID + '"]',
                'body > .instory-v2-modal .ins-preview-wrapper-' + camp.id + ' div[data-story-id="' + storyID + '"]',
                'body > .instory-v2-modal-slider .ins-preview-wrapper-' + camp.id + ' div[data-story-id="' + storyID
                    + '"]'
            );
        });

        countdownWrappersSelector = selectors.join(',');
    }

    Insider.dom(countdownWrappersSelector).each(function (_, story) {
        var $countdownWrapper = Insider.dom(story).find(getElementSelector('COUNTDOWN_WRAPPER', 'class'));
        var $countdownConfigElement = Insider.dom(story).find(getElementSelector('COUNTDOWN_CONFIG_ELEMENT', 'class'));
        var days = $countdownConfigElement.find(getElementSelector('COUNTDOWN_DAYS', 'class'));
        var hours = $countdownConfigElement.find(getElementSelector('COUNTDOWN_HOURS', 'class'));
        var minutes = $countdownConfigElement.find(getElementSelector('COUNTDOWN_MINUTES', 'class'));
        var seconds = $countdownConfigElement.find(getElementSelector('COUNTDOWN_SECONDS', 'class'));
        var $afterFinishText = $countdownWrapper.find('.ins-full-story-countdown-text');
        var $dayFigureOne = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), days).eq(0);
        var $dayFigureTwo = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), days).eq(1);
        var $hourFigureOne = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), hours).eq(0);
        var $hourFigureTwo = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), hours).eq(1);
        var $minuteFigureOne = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), minutes).eq(0);
        var $minuteFigureTwo = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), minutes).eq(1);
        var $secondFigureOne = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), seconds).eq(0);
        var $secondFigureTwo = Insider.dom(getElementSelector('COUNTDOWN_FIGURE', 'class'), seconds).eq(1);

        new insCountdown(
            {
                campID: camp.id,
                type: $countdownConfigElement.attr('data-countdown-type'),
                timerEndHour: $countdownConfigElement.attr('data-countdown-hour'),
                timerEndMinute: $countdownConfigElement.attr('data-countdown-minute'),
                recurringStartHour: $countdownConfigElement.attr('data-countdown-recurring-start-hour'),
                recurringEndHour: $countdownConfigElement.attr('data-countdown-recurring-end-hour'),
                endDate: $countdownConfigElement.attr('data-countdown-end-date'),
                endHour: $countdownConfigElement.attr('data-countdown-end-hour'),
                closeOnClick: $countdownConfigElement.attr('data-countdown-close') || 'off',
                countdownSecond: $countdownConfigElement.attr('data-countdown-second') || 'off',
                countdownHideDays: $countdownConfigElement.attr('data-countdown-hide-days') || 'off',
                afterFinishText: $countdownConfigElement.attr('data-countdown-after-finish-text'),
                elements: {
                    days: days,
                    hours: hours,
                    minutes: minutes,
                    seconds: seconds,
                    finishTextElement: $afterFinishText
                }
            },
            function (values) {
                Insider.dom(getElementSelector('COUNTDOWN_TITLE', 'class'), days)
                    .html(getNumberTranslation('day', values.days) || 'Days');
                Insider.dom(getElementSelector('COUNTDOWN_TITLE', 'class'), hours)
                    .html(getNumberTranslation('hour', values.hours) || 'Hours');
                Insider.dom(getElementSelector('COUNTDOWN_TITLE', 'class'), minutes)
                    .html(getNumberTranslation('minute', values.minutes) || 'Minutes');
                Insider.dom(getElementSelector('COUNTDOWN_TITLE', 'class'), seconds)
                    .html(getNumberTranslation('second', values.seconds) || 'Seconds');

                checkTime(values.days, $dayFigureOne, $dayFigureTwo);
                checkTime(values.hours, $hourFigureOne, $hourFigureTwo);
                checkTime(values.minutes, $minuteFigureOne, $minuteFigureTwo);
                checkTime(values.seconds, $secondFigureOne, $secondFigureTwo);
            }
        );
    });
}
function instoryCreateLibraryElementItems($story) {
    var $sticker = $story.find('.ins-sticker-wrapper');
    var $text = $story.find('.ins-wrap-full-story-element-library-text');
    var $countdown = $story.find('.ins-full-story-countdown-wrapper');
    var $poll = $story.find('.wrap-poll');
    var $emoji = $story.find('.wrap-emoji');
    var items = {};

    if ($sticker.length > 0) {
        $sticker.each(function (index) {
            items['fullStoryStickerConfig' + index] = getElementConfig(Insider.dom(this));
        });
    }

    if ($text.length > 0) {
        $text.each(function (index) {
            items['fullStoryLibraryTextConfig' + index] = getElementConfig(Insider.dom(this));
        });
    }

    // countdown is unique to each story
    if ($countdown.length > 0) {
        items.fullStoryLibraryCountdownConfig = getElementConfig($countdown);
    }

    if ($poll.length > 0) {
        $poll.each(function (index) {
            items['fullStoryLibraryPollConfig' + index] = getElementConfig(Insider.dom(this));
        });
    }

    if ($emoji.length > 0) {
        $emoji.each(function (index) {
            items['fullStoryLibraryEmojiConfig' + index] = getElementConfig(Insider.dom(this));
        });
    }

    return items;
}
function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;
}
function setWrapperDirToRTL () {
    var wrapperSelector = '.ins-preview-wrapper-' + camp.id;

    Insider.dom(wrapperSelector).attr('dir', 'rtl');
}
// Helpers - end
'use strict';

const isPreviewScreen = camp.id === 0 && typeof window.ActionBuilder === 'undefined';
const rtl = '#{{Scroll Right to Left}}' === 'true' || isArabic();
const container = '.ins-content-wrapper-' + camp.id;

const SELECTORS = {
    AB_FULL_STORY_HEADER: '.ins-full-story-header',
    AB_STORIES: container + ' .ins-stories',
    AB_STORY: container + ' .ins-story',
    AB_STORY_WRAP: container + ' .ins-instory',
    API_STORY_GROUP_ITEM: container + ' .instory-v2-group__item',
    ELEMENT_EDITABLE: '.ins-element-editable',
    EMOJI_POPUP: '.ins-emoji-average-answer-popup',
    FULL_STORY_COUNTDOWN_WRAPPER: container + ' .ins-full-story-countdown-time-wrapper',
    STORY_IMAGE: '.ins-story-image',
    STORY_OVERLAY: container + ' .ins-instory-overlay',
    STORY_THUMBNAIL_TEXT: container + ' .ins-story-text .ins-element-content',
    STORY_TITLE: '.ins-story-text > div',
    STORY_WRAP: container + ' .ins-wrap-story',
    WRAP_FULL_STORY: '.ins-wrap-full-story',
    WRAP_STORY: '.ins-wrap-story',
};
const ATTRS = {
    SELECTED_ID: 'data-selected-element-id',
    STORY_GROUP_ID: 'data-story-group-id',
    STORY_ID: 'data-story-id',
    START_HOUR: 'data-story-group-start-hour',
    END_HOUR: 'data-story-group-end-hour',
    START_DATE: 'data-story-group-start-date',
    END_DATE: 'data-story-group-end-date',
    SCHEDULE_STATUS: 'data-story-group-schedule-status',
};
const CLASSES = {
    INVISIBLE_ELEMENT: 'ins-visible-element',
    ON_SCROLL: 'ins-on-scroll',
    SELECTED_ELEMENT: 'ins-selected-element',
};

const enums = {
    AB: 'actionbuilder',
    COUNTDOWN_CONFIG_ELEMENT: 'ins-full-story-countdown-time',
    COUNTDOWN_DAYS: 'ins-days',
    COUNTDOWN_FIGURE: 'ins-figure',
    COUNTDOWN_HOURS: 'ins-hours',
    COUNTDOWN_MINUTES: 'ins-minutes',
    COUNTDOWN_SECONDS: 'ins-seconds',
    COUNTDOWN_TITLE: 'count-title',
    COUNTDOWN_WRAPPER: 'ins-full-story-countdown-wrapper',
    EITRI_URL: 'https://eitri.api.useinsider.com/static/',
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
 * @returns {Promise<void>}
 */
const initScripts = async () => {
    const hasCountdown = Insider.dom(SELECTORS.FULL_STORY_COUNTDOWN_WRAPPER).exists();
    const requests = [];

    if (hasCountdown) {
        if (!Insider.dom('#ins-countdown-script').exists()) {
            requests.push(callScript({
                id: 'ins-countdown-script',
                url: enums.EITRI_URL + 'ins-countdown.js',
            }));
        }

        if (!Insider.dom('#ins-animation-script').exists()) {
            requests.push(callScript({
                id: 'ins-animation-script',
                url: enums.EITRI_URL + 'ins-animation.js',
            }));
        }
    }

    if (!Insider.dom('#ins-story-core-script').exists()) {
        requests.push(callScript({
            id: 'ins-story-core-script',
            url: enums.EITRI_URL + 'ins-story.js',
        }));
    }

    await Promise.all(requests);
};

/**
 * @returns {Promise<void>}
 */
const initialize = async () => {
    if (isPreviewScreen || camp.id !== 0) {
        await initScripts();

        if (Insider.__external.inStoryCoreInstance) {
            Insider.__external.inStoryCoreInstance.destroy();
        }

        const core = initInStoryCore();

        Insider.__external.inStoryCoreInstance = core;

        setLastSelectionInPreviewScreen(core);

        return;
    }

    initActionBuilder();

    if (rtl) {
        setWrapperDirToRTL();
    }
};

/**
 * @returns {InStoryCore}
 */
const initInStoryCore = () => {
    Insider.dom(SELECTORS.STORY_OVERLAY).hide();

    /**
     * @type {StoryOptions}
     */
    const multiStoryConfig = {
        campId: camp.id,
        globalDuration: Number('#{{Story Duration}}'),
        isCloseButton: true,
        isEditorMode: isPreviewScreen,
        isFullScreen: false,
        isMobile: camp.platform === 'mobile' || Insider.campaign.get(camp.id).pl === 'mobile',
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
 * @param {InsStorage} core
 * @returns {void}
 */
const setLastSelectionInPreviewScreen = (core) => {
    if (isPreviewScreen && window.top.activeDomain === enums.AB) {
        const lastSelectedElementId = '#' + Insider.dom(SELECTORS.AB_STORY_WRAP).attr(ATTRS.SELECTED_ID);
        const storyId = Insider.dom(lastSelectedElementId).closest(SELECTORS.WRAP_FULL_STORY).attr(ATTRS.STORY_ID);

        if (typeof storyId !== 'undefined') {
            core.showForEditorMode(Number(storyId));
        } else {
            const selectedStoryGroupIndex = Insider.dom(lastSelectedElementId).closest(SELECTORS.WRAP_STORY).index();
            const $targetStoryGroup = Insider.dom(SELECTORS.API_STORY_GROUP_ITEM)
                .eq(selectedStoryGroupIndex - 1)
                .getNode(0);

            if ($targetStoryGroup) {
                $targetStoryGroup.scrollIntoView({ block: 'nearest', inline: 'start' });
            }
        }
    }
};

/**
 * @returns {void}
 */
const normalizeFullStoryHTML = () => {
    const $storyWrappers = Insider.dom(SELECTORS.STORY_WRAP);
    const unusedAttributes = [
        'contenteditable',
        'tabindex',
        'spellcheck',
        'aria-label',
        'aria-describedby',
        'role',
        'title',
        'ondragstart',
        'ondrop',
    ];

    $storyWrappers.find(SELECTORS.ELEMENT_EDITABLE).removeAttr(unusedAttributes.join(' '));
    $storyWrappers.find(`.${CLASSES.SELECTED_ELEMENT}`).removeClass(CLASSES.SELECTED_ELEMENT);
};

/**
 * @returns {StoryGroup[]}
 */
const getStoryConfig = () => {
    /** @type {StoryGroup[]} */
    const storyList = [];

    normalizeFullStoryHTML();

    Insider.dom(SELECTORS.STORY_WRAP).each(function (index, storyGroup) {
        const $storyGroup = Insider.dom(storyGroup);
        const $storyData = $storyGroup.find(SELECTORS.AB_STORY);
        const storyGroupId = Number($storyGroup.attr(ATTRS.STORY_GROUP_ID));
        const $text = $storyGroup.find(SELECTORS.STORY_THUMBNAIL_TEXT);
        const $img = $storyGroup.find(SELECTORS.STORY_IMAGE);
        const scheduling = getScheduling($storyData);

        storyList.push({
            id: storyGroupId,
            items: $storyGroup.find(SELECTORS.WRAP_FULL_STORY).nodes.map(createStoryItem),
            name: $storyGroup.find(SELECTORS.STORY_TITLE).prop('outerHTML'),
            photo: getImageUrl($img),
            photoBackgroundColor: $img.css('backgroundColor'),
            photoBackgroundSize: $img.css('backgroundSize'),
            scheduling,
            style: {
                fontSize: $text.css('fontSize'),
                color: $text.css('color'),
                fontWeight: $text.css('fontWeight'),
            },
        });
    });

    return storyList;
};

/**
 * @param {DOM} $storyGroupWrap
 * @returns {StoryGroup['scheduling']}
 */
const getScheduling = ($storyGroupWrap) => {
    const start = {
        date: $storyGroupWrap.attr(ATTRS.START_DATE),
        hour: $storyGroupWrap.attr(ATTRS.START_HOUR),
    };
    const end = {
        date: $storyGroupWrap.attr(ATTRS.END_DATE),
        hour: $storyGroupWrap.attr(ATTRS.END_HOUR),
    };

    if ($storyGroupWrap.attr(ATTRS.SCHEDULE_STATUS) !== 'true') {
        return false;
    }

    if (!start.date || !start.hour || !end.date || !end.hour) {
        return false;
    }

    return {
        startDate: getTimestamp(start),
        endDate: getTimestamp(end),
    };
};

/**
 * @param {{ date: string, hour: string }}
 * @returns {number}
 */
const getTimestamp = (data) => {
    return new Date(data.date.replace(/(\d+[/])(\d+[/])/, '$2$1')).setHours(...data.hour.split(':'));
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

/**
 * @param {HTMLElement} story
 * @returns {{ id: number, type: string, contentHtml: string, style: CSSStyleDeclaration }}
 */
const createStoryItem = function (story) {
    const $story = Insider.dom(story.outerHTML);

    $story.find(SELECTORS.AB_FULL_STORY_HEADER).remove();
    $story.css('display', 'block');
    $story.find(SELECTORS.EMOJI_POPUP).removeClass(CLASSES.INVISIBLE_ELEMENT);

    return {
        id: Number(story.getAttribute(ATTRS.STORY_ID)),
        type: 'html',
        contentHtml: $story.prop('outerHTML'),
        style: {},
    };
};

/* Action Builder Methods BEGIN */
const initActionBuilder = function () {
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
/* Action Builder Methods END */

initialize();

// eslint-disable-next-line no-undef
Insider.eventManager.on('instory:countdown:init' + camp.id, instoryInitCountdown);
Insider.eventManager.on('framelessInited' + camp.id, initialize);






