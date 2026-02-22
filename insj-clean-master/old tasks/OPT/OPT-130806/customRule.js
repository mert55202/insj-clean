/* OPT-130806 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 11502 : 11503;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var displayedItemNumber = isDesktop ? 5 : 2;

    var classes = {
        recommenderWrapper: 'ins-preview-wrapper-' + variationId,
        container: 'ins-skeleton-container-' + variationId,
        row: 'ins-skeleton-row-' + variationId,
        column: 'ins-skeleton-column-' + variationId,
        itemWrapper: 'ins-item-wrapper-' + variationId,
        innerBox: 'ins-inner-box-' + variationId,
        content: 'ins-content-' + variationId,
        image: 'ins-item-image-' + variationId,
        info: 'ins-item-info-' + variationId,
        infoElement: 'ins-info-element-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        visibleWrapper: isDesktop ? '.ins-web-smart-recommender-main-wrapper:not(.ins-display-none)'
            : '.ins-mobile-web-smart-recommender-main-wrapper:not(.ins-display-none)'
    });

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)
            && !Insider.dom(selectors.recommenderWrapper).exists()) {
            self.removeSkeleton();
            self.reset();
            self.setCss();
            self.buildHtml();
        }
    };

    self.removeSkeleton = function () {
        Insider.fns.onElementLoaded(selectors.recommenderWrapper + ' ' + selectors.visibleWrapper, function () {
            self.reset();
        }).listen();
    };

    self.reset = function () {
        Insider.dom(selectors.container + ', ' + selectors.style).remove();
    };

    self.setCss = function () {
        var style =
        selectors.container + '{' +
            'width: 100%;' +
            'margin: 0px auto;' +
            'position: relative;' +
            'z-index: 1;' +
        '}' +
        selectors.row + '{' +
            'display: flex;' +
            'flex-direction: row;' +
            'gap: 36px;' +
        '}' +
        selectors.column + '{' +
            'position: relative;' +
            'height: 300px;' +
            'width: 100%;' +
        '}' +
        selectors.itemWrapper + '{' +
            'z-index: 100;' +
            'background: #fff;' +
            'width: 100%;' +
            'height: 100%;' +
            'display: flex;' +
            'position: absolute;' +
            'top: 0;' +
            'left: 0;' +
            'justify-content: center;' +
            'align-items: center;' +
            'flex-direction: column;' +
        '}' +
        selectors.innerBox + '{' +
            'z-index: 100;' +
            'width: 100%;' +
            'height: 100%;' +
            'overflow: hidden;' +
        '}' +
        selectors.content + '{' +
            'background: linear-gradient(-90deg, #ddd, #f5f5f5 50%, #ddd);' +
            'animation: loading 1.2s linear infinite;' +
            'background-size: 400% 400%;' +
            'position: relative;' +
            'width: 100%;' +
            'height: 100%;' +
            'display: flex;' +
            'flex-direction: row;' +
        '}' +
        selectors.image + ', ' + selectors.info + '{' +
            'background: transparent;' +
            'position: absolute;' +
            'left: 0;' +
            'width: 100%' +
        '}' +
        selectors.image + '{' +
            'top: 0;' +
            'height: 60%' +
        '}' +
        selectors.info + '{' +
            'top: 60%;' +
            'height: 40%;' +
            'border-top: 15px solid #fff;' +
        '}' +
        selectors.info + ':after {' +
            'content: "";' +
            'position: absolute;' +
            'background: #fff;' +
            'bottom: -75px;' +
            'left: 0;' +
            'right: 0;' +
            'width: 100%;' +
            'height: 100%;' +
        '}' +
        selectors.infoElement + '{' +
            'width: 100%;' +
            'height: 15px;' +
            'background: #fff;' +
            'margin-top: 15px;' +
            'position: relative;' +
        '}' +
        selectors.infoElement + ':after {' +
            'content: " ";' +
            'position: absolute;' +
            'top: -100%;' +
            'right: 0;' +
            'background: #fff;' +
            'z-index: 1;' +
            'height: 100%;' +
        '}' +
        selectors.infoElement + ':first-child:after {' +
            'width: 50%;' +
        '}' +
        selectors.infoElement + ':nth-child(2):after {' +
            'width: 25%;' +
        '}' +
        '@media only screen and (max-width:768px) {' +
            selectors.innerBox + '{' +
                'padding: 0;' +
            '}' +
            selectors.info + ':after {' +
                'bottom: -50px;' +
            '}' +
            selectors.infoElement + '{' +
                'height: 10px;' +
                'margin-top: 10px;' +
            '}' +
        '}' +
        '@-webkit-keyframes loading {' +
            '0% {' +
                'background-position: 0 0;' +
            '}' +
            'to {' +
                'background-position: -135% 0;' +
            '}' +
        '}' +
        '@keyframes loading {' +
            '0% {' +
                'background-position: 0 0;' +
            '}' +
            'to {' +
                'background-position: -135% 0;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var html =
        '<div class="' + classes.container + '">' +
            '<div class="' + classes.row + '">' +
                self.buildInnerHtml() +
            '</div>' +
        '</div>';

        self.appendCampaign(html);
    };

    self.buildInnerHtml = function () {
        var innerHtml = '';

        for (var itemNumber = 0; itemNumber < displayedItemNumber; itemNumber++) {
            innerHtml +=
            '<div class="'  + classes.column + '">' +
                '<div class="' + classes.itemWrapper + '">' +
                    '<div class="' + classes.innerBox + '">' +
                        '<div class="' + classes.content + '">' +
                            '<div class="' + classes.image + '"></div>' +
                            '<div class="' + classes.info + '">' +
                                '<div class="' + classes.infoElement + '"></div>' +
                                '<div class="' + classes.infoElement + '"></div>' +
                                '<div class="' + classes.infoElement + '"></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }

        return innerHtml;
    };

    self.appendCampaign = function (html) {
        var camp = (Insider.campaign.get(variationId) || {});
        var ps = camp.pageSettings || camp.ps || {};
        var locationConfig = ps.locationConfig || {};
        var appendLocation = locationConfig.selectedElement || '';

        var appendOption = {
            'after': 'after',
            'before': 'before',
            'insert-end': 'append',
            'insert-before': 'prepend'
        }[locationConfig.insertAction || ''] || '';

        Insider.dom(appendLocation)[appendOption](html);
    };

    self.init();
})({});

true;
/* OPT-130806 END */