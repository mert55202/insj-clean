// Helpers - start
function buildInStoryThumbnail(storyCount) {
    var container = '.ins-content-wrapper-' + camp.id;
    var elements = {
        INS_STORIES: container + ' .ins-stories',
        INS_WRAP_STORY: container + ' .ins-wrap-story',
        INS_ON_SCROLL: container + ' ins-on-scroll',
        FIRST_STORY: container + ' .ins-wrap-story:first',
        AB_STORY_WRAP: '.ins-instory .ins-story',
        AB_STORY_TITLE_WRAPPER: '.ins-wrap-story .ins-story .ins-story-text',
        STORY_BOX: '.ins-preview-wrapper-' + camp.id + ' .ins-instory .ins-story',
        STORY_TITLE_WRAPPER: '.ins-preview-wrapper-' + camp.id + ' .ins-instory .ins-story-text',
    };

    var initialize = function () {
        setScrollable();

        Insider.dom(elements.INS_STORIES).show();
        Insider.dom(elements.INS_WRAP_STORY + ':lt(' + storyCount + ')').show();
        Insider.dom(elements.INS_WRAP_STORY).not(':visible').remove();

        if (camp.id === 0) {
            instoryThumbnailSize(elements.AB_STORY_WRAP, elements.AB_STORY_TITLE_WRAPPER);
        } else {
            instoryThumbnailSize(elements.STORY_BOX, elements.STORY_TITLE_WRAPPER);
        }
    };

    var setScrollable = function () {
        var $storiesWrapper = Insider.dom(elements.INS_STORIES);
        var isClicked = false;
        var clickPosition = 0;
        var scrollPosition = 0;

        var resetScrollable = function () {
            isClicked = false;
            clickPosition = 0;
            scrollPosition = 0;
            $storiesWrapper.removeClass(elements.INS_ON_SCROLL);
        };

        /**
         * @param {event|string} [event]
         */
        var setAlignment = function (event) {
            var currentStoryCount = Insider.dom(elements.INS_STORIES + ' ' + elements.INS_WRAP_STORY).length;
            var storyWidth = Insider.dom(elements.FIRST_STORY).width();
            var storyWrapperWidth = $storiesWrapper.width();
            var storyMargin = parseFloat(Insider.dom(elements.FIRST_STORY).css('margin-left')) || 0;
            var allStoryWidth = (storyWidth * currentStoryCount) + (storyMargin * currentStoryCount);
            var selectedAlignment = '#{{Alignment}}';
            var firstStoryCount = Insider.dom(elements.FIRST_STORY).length;
            var isWrapperOverflow = $storiesWrapper.getNode(0).scrollWidth < (storyWidth * firstStoryCount);

            if (event && event.type === 'resize' && !isWrapperOverflow) {
                $storiesWrapper.getNode(0).style.justifyContent = selectedAlignment;
            } else if (isWrapperOverflow) {
                $storiesWrapper.getNode(0).style.justifyContent = 'flex-start';
            } else if (allStoryWidth > storyWrapperWidth) {
                $storiesWrapper.getNode(0).style.justifyContent = 'left';
            }
        };

        setTimeout(function () {
            setAlignment('');
        }, 250);

        Insider.eventManager.on('mousedown', $storiesWrapper, function (event) {
            isClicked = true;
            clickPosition = event.pageX;
            scrollPosition = $storiesWrapper.getNode(0).scrollLeft;
        });

        Insider.eventManager.on('mousemove', $storiesWrapper, function (event) {
            if (isClicked) {
                setAlignment();

                $storiesWrapper.getNode(0).scrollLeft = scrollPosition + clickPosition - event.pageX;
                $storiesWrapper.addClass('ins-on-scroll');
            }
        });

        Insider.eventManager.on('resize', window, setAlignment);

        Insider.eventManager.on('mouseup', $storiesWrapper, resetScrollable);

        Insider.eventManager.on('mouseup', resetScrollable);
    };

    initialize();

    Insider.eventManager.on('framelessInited' + camp.id, initialize);
}
function instoryThumbnailSize(storySelector, storyTitleSelector) {
        var storyElement;
        var newStoryConfig;
        var style;
        var container = '.ins-content-wrapper-' + camp.id;
        var enums = {
            STORY_WRAPPER: container + ' .ins-instory',
            TEMPLATE_ID: 'data-template-id',
            CIRCLE: '.ins-story-img.ins-story-circle',
            THUMBNAIL_SIZE: '#{{Thumbnail Size}}',
            CAROUSEL_STORY: '.ins-preview-wrapper-' + camp.id + ' #ins-api-stories.stories.carousel .story',
            HEAD: 'head',
            TITLE_SIZE: storyTitleSelector,
            STYLE_WRAPPER: 'ins-thumbnail-size-style',
            STORY_INDICATOR: '.ins-story-indicator',
            IMAGE_WRAPPER: '.ins-wrap-image',
            IMAGE: '.ins-story-image',
            RECOMMENDATION_TEMPLATE_IDS: ['93', '147', '149'],
            WEB_TEMPLATE_ID: '89',
            WEB_MULTI_STORY_ID: '150',
            THUMBNAIL_TEMPLATE_ID: '108',
            THUMBNAIL_MOBILE_TEMPLATE_ID: '107',
            THUMBNAIL_CAROUSEL: container + ' .ins-preview-wrapper-' + camp.id + ' #ins-api-stories .story',
            ANIMATION_TIMEOUT: 500,
            NOTIFICATION_CONTENT: '.ins-notification-content-' + camp.id,
            INS_STORIES: '.ins-stories',
            DEFAULTS: {WIDTH: 60, SIZE: 12, IMAGE_WRAP_WIDTH: 58, IMAGE_WIDTH: 56, TITLE_HEIGHT: 14},
        };

        var thumbnailSizeList = {
            small: 1,
            medium: 1.25,
            large: 1.5,
            xlarge: 2
        };
        var thumbnailSize = thumbnailSizeList[enums.THUMBNAIL_SIZE];
        var storyId = Insider.dom(enums.STORY_WRAPPER).attr(enums.TEMPLATE_ID);

        if (storyId === enums.WEB_MULTI_STORY_ID) {
            enums.DEFAULTS.TITLE_HEIGHT = 30;
        }

        /**
         * @returns {void}
         */
        var applySkeletonDefaultConfig = function () {
            newStoryConfig = {
                width: enums.DEFAULTS.WIDTH * thumbnailSize,
                height: enums.DEFAULTS.WIDTH * thumbnailSize,
                indicatorHeight: enums.DEFAULTS.WIDTH * thumbnailSize,
                indicatorBorder: 2,
                imageWrapHeight: enums.DEFAULTS.IMAGE_WRAP_WIDTH * thumbnailSize,
                imageHeight: enums.DEFAULTS.IMAGE_WIDTH * thumbnailSize,
                imageBorder: 3 * thumbnailSize,
                titleSize: enums.DEFAULTS.SIZE * thumbnailSize,
                titleHeight: enums.DEFAULTS.TITLE_HEIGHT * thumbnailSize,
            };
        };

        /**
         * @returns {void}
         */
        var structureIncludingIndicator = function () {
            storyElement = {
                wrap: Insider.dom(storySelector),
                title: Insider.dom(storyTitleSelector),
                storyIndicator: Insider.dom(storySelector + ' .ins-story-indicator'),
                imageWrap: Insider.dom(storySelector + ' .ins-wrap-image'),
                image: Insider.dom(storySelector + ' .ins-wrap-image .ins-story-image')
            };
            newStoryConfig = {
                width: parseFloat(storyElement.wrap.css('width')) * thumbnailSize,
                indicatorHeight: parseFloat(storyElement.storyIndicator.css('height')) * thumbnailSize,
                indicatorBorder: parseFloat(storyElement.storyIndicator.css('border') || 2),
                imageWrapHeight: parseFloat(storyElement.imageWrap.css('height')) * thumbnailSize,
                imageHeight: parseFloat(storyElement.image.css('height')) * thumbnailSize,
                imageBorder: parseFloat(storyElement.image.css('border') || 3) * thumbnailSize,
                titleSize: parseFloat(storyElement.title.css('font-size')) * thumbnailSize,
                titleHeight: parseFloat(storyElement.title.css('height')) * thumbnailSize
            };

            applySkeletonDefaultConfig();

            if (thumbnailSize === 1) {
                newStoryConfig.indicatorBorder = 0;
                newStoryConfig.imageBorder = 0;
            } else if (thumbnailSize !== 2) {
                newStoryConfig.indicatorBorder *= thumbnailSize;
            }

            if (enums.THUMBNAIL_TEMPLATE_ID.includes(storyId)) {
                newStoryConfig.imageWrapHeight += newStoryConfig.imageBorder;
            }

            style = '<style id="' + enums.STYLE_WRAPPER + '">' + storySelector +
                ' {width: ' + newStoryConfig.width + 'px !important;}' +
                storySelector + ' ' + enums.STORY_INDICATOR +
                '{width: ' + (newStoryConfig.indicatorHeight + newStoryConfig.indicatorBorder) + 'px !important; ' +
                'height: ' + (newStoryConfig.indicatorHeight + newStoryConfig.indicatorBorder) + 'px !important;}' +
                enums.IMAGE_WRAPPER + ' {width: ' + newStoryConfig.imageWrapHeight + 'px !important;' +
                'height: ' + newStoryConfig.imageWrapHeight + 'px !important;}' +
                enums.IMAGE_WRAPPER + ' ' + enums.IMAGE +
                ' {width: ' + (newStoryConfig.imageHeight + newStoryConfig.imageBorder) + 'px !important;' +
                ' height: ' + (newStoryConfig.imageHeight + newStoryConfig.imageBorder) + 'px !important;}' +
                storyTitleSelector + ' {font-size: ' + newStoryConfig.titleSize + 'px !important;' +
                'height: ' + newStoryConfig.titleHeight + 'px !important; max-height: 100% !important; padding: 0;}' +
                '</style>';

            Insider.dom(enums.HEAD).append(style);
        };

        /**
         * @returns {void}
         */
        var setWrapperAnimation = function () {
            setTimeout(function () {
                Insider.dom(enums.NOTIFICATION_CONTENT).css('animation', 'none');
            }, enums.ANIMATION_TIMEOUT);
        };

        Insider.dom('#' + enums.STYLE_WRAPPER).remove();

        if (camp.id === 0) {
            storyElement = {
                wrap: Insider.dom(storySelector),
                title: Insider.dom(storyTitleSelector)
            };
            newStoryConfig = {
                width: storyElement.wrap.width() * thumbnailSize,
                height: storyElement.wrap.height() * thumbnailSize,
                titleSize: parseFloat(storyElement.title.css('font-size')) * thumbnailSize
            };

            if (enums.RECOMMENDATION_TEMPLATE_IDS.indexOf(storyId) > -1 || Insider.dom(enums.INS_STORIES).width() > 480) {
                structureIncludingIndicator();
            } else {
                applySkeletonDefaultConfig();

                style = '<style id="' + enums.STYLE_WRAPPER + '">' + storySelector +
                    ' {width: ' + newStoryConfig.width + 'px !important;' +
                    ' height: ' + newStoryConfig.height + 'px !important;} ' +
                    storyTitleSelector + ' {font-size: ' + newStoryConfig.titleSize + 'px !important;}</style>';

                Insider.dom(enums.HEAD).append(style);

                Insider.dom(storySelector).css('width', newStoryConfig.width + 'px', '!important');
                Insider.dom(storySelector).css('height', newStoryConfig.height + 'px', '!important');
                Insider.dom(storyTitleSelector).css('font-size', newStoryConfig.titleSize + 'px', '!important');
            }
        } else {
            if ([enums.THUMBNAIL_MOBILE_TEMPLATE_ID, enums.THUMBNAIL_TEMPLATE_ID].indexOf(storyId) > -1) {
                storyElement = {
                    wrap: Insider.dom(storySelector),
                    title: Insider.dom(storyTitleSelector),
                    titleSize: Insider.dom(storyTitleSelector),
                    circle: Insider.dom(storySelector),
                    carousel: Insider.dom(enums.THUMBNAIL_CAROUSEL)
                };
            } else {
                storyElement = {
                    wrap: Insider.dom(storySelector),
                    title: Insider.dom(storyTitleSelector),
                    titleSize: Insider.dom(enums.TITLE_SIZE),
                    circle: Insider.dom(storySelector + ' ' + enums.CIRCLE),
                    carousel: Insider.dom(enums.CAROUSEL_STORY)
                };
            }

            var getMaxHeight = function ($element) {
                var maxHeight = 0;
                var fontSize = 0;

                $element.nodes.forEach(function (domElement) {
                    fontSize = parseFloat(Insider.dom(domElement).children('strong').css('font-size'));

                    if (fontSize > maxHeight) {
                        maxHeight = fontSize;
                    }
                });

                return maxHeight;
            };

            var ieCss = '';
            var heightCss = '';
            var storyContainerWidth = storyElement.wrap.width() * thumbnailSize;
            newStoryConfig = {
                width: storyContainerWidth,
                height: storyContainerWidth,
                titleHeight: getMaxHeight(storyElement.title) * thumbnailSize,
                titleSize: parseFloat(storyElement.titleSize.css('font-size')) * thumbnailSize,
                carouselMargin: parseFloat(storyElement.carousel.css('margin-right')) * thumbnailSize
            };

            if (thumbnailSize === 2) {
                ieCss = '@media all and (-ms-high-contrast:none){' + enums.CAROUSEL_STORY +
                    ' {padding-right: ' + storyElement.wrap.width() + 'px !important;}}';
            } else if (thumbnailSize !== 1) {
                ieCss = '@media all and (-ms-high-contrast:none){' + enums.CAROUSEL_STORY +
                    ' {padding-right: ' + (newStoryConfig.carouselMargin * 2) + 'px !important;}}';
            }

            if (enums.WEB_TEMPLATE_ID !== storyId && enums.WEB_MULTI_STORY_ID !== storyId) {
                heightCss = 'height: ' + newStoryConfig.width + 'px !important;';
            }

            style = '<style  id="' + enums.STYLE_WRAPPER + '">' +
                storySelector + ' {width: ' + newStoryConfig.width + 'px !important; ' +
                heightCss + '}' +
                storySelector + ' ' + enums.CIRCLE +
                ' {height: ' + newStoryConfig.height + 'px !important; max-height: 100% !important;' +
                ' width: ' + newStoryConfig.width + 'px !important;}' +
                storySelector + ' ' + enums.CIRCLE + ' svg {height: auto !important}' +
                storyTitleSelector +
                ' {height: ' + newStoryConfig.titleHeight + 'px !important; line-height: 1.25 !important;' +
                ' font-size: ' + newStoryConfig.titleSize + 'px !important;}' +
                storyTitleSelector + ' strong {font-size: ' + newStoryConfig.titleSize + 'px !important;}' +
                enums.CAROUSEL_STORY + ' {width: auto !important; max-width: 100% !important; margin: 0 ' +
                newStoryConfig.carouselMargin + 'px !important;}' +
                ieCss + '</style>';

            Insider.dom(enums.HEAD).append(style);

            setWrapperAnimation();
        }
    }
// Helpers - end
var storyCount = #{{Story Count}};

buildInStoryThumbnail(storyCount);













