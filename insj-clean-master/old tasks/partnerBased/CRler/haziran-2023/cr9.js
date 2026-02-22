/* OPT-114791 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var isTablet = Insider.browser.isTablet();
    var isEnLang = Insider.systemRules.call('getLang') === 'en_US';
    var browserType = Insider.browser.getPlatform();
    var builderIdsByBrowserIds = {
        web: isEnLang ? 2244 : 2245,
        mobile: isEnLang ? 2249 : 2246,
        tablet: isEnLang ? 2248 : 2247
    };

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderIdsByBrowserIds[browserType]);
    var storageName = 'ins-flight-reason-opt114791';

    var classes = {
        wrapper: 'ins-custom-wrapper-' + variationId,
        header: 'ins-dropdown-header-' + variationId,
        selected: 'ins-selected-option-' + variationId,
        rotatedSelected: 'ins-rotated-arrow-' + variationId,
        optionText: 'ins-option-text-' + variationId,
        content: 'ins-dropdown-content-' + variationId,
        style: 'ins-custom-style-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, classesObjectKey) {
        accumulator[classesObjectKey] = '.' + classes[classesObjectKey];

        return accumulator;
    }, {
        appendLocation: '.contact_data'
    });

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            if (Insider.fns.parseURL().pathname.indexOf('/detail') > -1) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            } else {
                self.sendFlightDataToLead();
            }
        }
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.wrapper + ' {' +
            /* OPT-116143 START */
            'display: flex;' +
            (isDesktop ? 'flex-direction: row;' : 'flex-direction: column;') +
            /* OPT-116143 END */
            'padding-bottom: 2%;' +
            'margin: 0.9375rem 0 1.875rem;' +
            'position: relative;' +
            'background-color: #fff;' +
            'border-radius: 0.9375rem;' +
            'padding: ' + (isDesktop ? '2.1875rem 0 1.5625rem 2.1875rem' : '.9375rem') + ';' +
            'box-shadow: 0 0 7px 0 rgb(142 142 147 / 34%);' +
            (isTablet ? 'max-width: 100% !important;' : '') +
            (!isEnLang && isDesktop ? 'padding-right: 2.1875rem' : '') +
        '}' +
        selectors.selected + '{' +
            'font-size: 1rem;' +
            'display: block;' +
            'width: ' + (isDesktop ? '16' : '100') + '%;' +
            'height: 2.6875rem;' +
            'font-family: "FlyadealFontFamily",sans-serif;' +
            'color: #5f5f5f;' +
            'text-align: ' + (!isEnLang ? 'right' : 'left') + ';' +
            'line-height: 1.2;' +
            'padding: 0.3125rem 0.0625rem;' +
            'border-width: 0 0 1px 0;' +
            'border-style: solid;' +
            'border-color: #522d6d;' +
            'border-radius: 0;' +
            'background-color: #fff;' +
            'padding-left: 1%;' +
            'box-sizing: border-box;' +
            'transition: ease-out 0.5s;' +
            'color: #522d6d;' +
        '}' +

        /* OPT-116143 START */
        selectors.content + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'padding-bottom: 1%;' +
        '}' +

        selectors.content + ' input:not(:first-child) {' +
            (!isEnLang ? 'margin-right: 30px;' : 'margin-left: 30px;') +
        '}' +

        selectors.content + ' label {' +
            'margin: 3px 0 0 3px;' +
        '}' +
        /* OPT-116143 END */

        selectors.wrapper + ' span:hover {' +
          'color: #522d6d;' +
          'background: rgba(82,45,109,0.25);' +
        '}' +

        selectors.rotatedSelected + ' {' +
            'display: inline-block;' +
            'font-family: "flyadeal-icons";' +
            'font-weight: normal;' +
            'line-height: 1;' +
            'color: #522d6d;' +
            'padding: 1% 2% !important;' +
            'float: ' + (!isEnLang ? 'left' : 'right') + ';' +
        '}' +

        selectors.header + ' {' +
            'font-size: 1.125rem;' +
            'color: #522d6d;' +
            'font-weight: 400;' +
            'padding-bottom: 1%;' +
            'word-break: break-word;' +
            '-ms-hyphens: auto;' +
            '-webkit-hyphens: auto;' +
            'hyphens: auto;' +
            'font-size: 1.375rem;' +
            'font-weight: 700;' +
            'position: relative;' +
            (!isEnLang ? 'margin-left: 30px;' : 'margin-right: 30px;') + /* OPT-116143 */
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        var dropdownConfig = {
            header: isEnLang ? 'Please tell us the reason for travel:' : 'من فضلك ما هو سبب السفر',
            business: isEnLang ? 'Business' : 'أعمال',
            leisure: isEnLang ? 'Leisure' : 'سياحة',
            umrah: isEnLang ? 'Umrah' : 'عمره',
        };

        var dropdownHtml =
        '<div class="' + classes.wrapper + '">' +
            '<h3 class="' + classes.header + '">' + dropdownConfig.header + '</h3>' +
        /* OPT-116143 START */
            /* '<button class="' + classes.selected + '">' +
                '<span class="' + classes.optionText + '">' + dropdownConfig.business + '</span>' +
                '<span class="' + classes.rotatedSelected + '"></span>' +
            '</button>' + */
            '<div id="myDropdown" class="' + classes.content + '">' +
                '<input type="radio" name="options" value="' + dropdownConfig.business + '">' +
                '<label>' + dropdownConfig.business + '</label>' +
                '<input type="radio" name="options" value="' + dropdownConfig.leisure + '">' +
                '<label>' + dropdownConfig.leisure + '</label>' +
                '<input type="radio" name="options" value="' + dropdownConfig.umrah + '">' +
                '<label>' + dropdownConfig.umrah + '</label>' +
            '</div>' +
        /* OPT-116143 END */
        '</div>';

        Insider.fns.onElementLoaded(selectors.appendLocation, function () {
            Insider.dom(selectors.appendLocation).after(dropdownHtml);
        }).listen();
    };

    self.setEvents = function () {
        /* OPT-116143 START */
        /* var isDropdownClosed = true; 

        self.setSelectedOptionsToStorage();

        /* Insider.eventManager.once('click.open:dropdown:' + variationId, selectors.selected, function () {
            if (isDropdownClosed) {
                isDropdownClosed = false;

                Insider.dom(selectors.rotatedSelected).css('transform', 'rotate(180deg)');
                Insider.dom(selectors.content).show();
            } else {
                isDropdownClosed = true;

                Insider.dom(selectors.rotatedSelected).css('transform', 'unset');
                Insider.dom(selectors.content).hide();

                self.setSelectedOptionsToStorage();
            }
        }); 

        Insider.eventManager.once('click.select:options:' + variationId, selectors.content + ' span', function (event) {
            Insider.dom(selectors.optionText).text(Insider.dom(event.target).closest('span').text());

            isDropdownClosed = true;

            Insider.dom(selectors.rotatedSelected).css('transform', 'unset');
            Insider.dom(selectors.content).hide();

            self.setSelectedOptionsToStorage();
        }); */

        Insider.eventManager.once('click.go:next:page:' + variationId,
            '.page_buttons button:last, .summary_total_list .button',
            function () {
                self.setSelectedOptionsToStorage();
            });
        /* OPT-116143 END */
    };

    self.setSelectedOptionsToStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: Insider.dom(selectors.content + ' input:checked').val(), /* OPT-116143 */
            expires: 365
        });
    };

    self.sendFlightDataToLead = function () {
        Insider.campaign.custom.storeJoinLog(variationId);
        Insider.campaign.custom.updateCampaignCookie({
            joined: true
        }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

        var data = {
            is_frameless: true,
            form_data: [{
                type: 'text',
                id: 'ins-dynamic-input-1676876703304',
                options: [{
                    id: 'answer',
                    text: Insider.storage.localStorage.get(storageName) || '',
                    type: 'text'
                }],
                text: 'Flight Resason Option',
                required_question: 'false',
            }],
            uid: Insider.getUserId(),
            campaign_id: 2265,
            source: location.href,
            coupon_action: {
                type: 'none',
                coupon_code: ''
            }
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v1/form/save-questionnaire/' + Insider.partner.name,
            method: 'POST',
            timeout: 0,
            headers: {
                'Accept': '*/*',
                'Accept-Language': 'tr-TR,tr;q=0.8,en-US;q=0.5,en;q=0.3',
                'Content-Type': 'application/json',
                'Pragma': 'no-cache',
                'Cache-Control': 'no-cache'
            },
            data: JSON.stringify(data)
        });
    };

    self.init();
})({});

true;
/* OPT-114791 END */