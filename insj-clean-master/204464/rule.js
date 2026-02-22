/* OPT-204464 START */
((self) => {
    'use strict';

    const builderId = 2055;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        customSelect: `ins-custom-select-${ variationId }`,
        displayNone: `ins-display-none-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        preeviewWrapper: `ins-preview-wrapper-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        fisrtSelectId: '#ins-dynamic-input-17491071264390',
        secondSelectId: '#ins-dynamic-input-1749107172657010',
    });

    const config = {
        firstSelectOptions: [
            'Tỉnh Tuyên Quang',
            'Tỉnh Lào Cai',
            'Tỉnh Thái Nguyên',
            'Tỉnh Phú Thọ',
            'Tỉnh Bắc Ninh',
            'Tỉnh Hưng Yên',
            'Thành phố Hải Phòng',
            'Tỉnh Ninh Bình',
            'Tỉnh Quảng Trị',
            'Thành phố Đà Nẵng',
            'Tỉnh Quảng Ngãi',
            'Tỉnh Gia Lai',
            'Tỉnh Khánh Hoà',
            'Tỉnh Lâm Đồng',
            'Tỉnh Đắk Lắk',
            'Thành phố Hồ Chí Minh',
            'Tỉnh Đồng Nai',
            'Tỉnh Tây Ninh',
            'Thành phố Cần Thơ',
            'Tỉnh Vĩnh Long',
            'Tỉnh Đồng Tháp',
            'Tỉnh Cà Mau',
            'Tỉnh An Giang',
            'Thành phố Hà Nội',
            'Thành phố Huế',
            'Tỉnh Lai Châu',
            'Tỉnh Điện Biên',
            'Tỉnh Sơn La',
            'Tỉnh Lạng Sơn',
            'Tỉnh Quảng Ninh',
            'Tỉnh Thanh Hoá',
            'Tỉnh Nghệ An',
            'Tỉnh Hà Tĩnh',
            'Tỉnh Cao Bằng',
        ],
        secondSelectOptions: [
            'Nam',
            'Nữ',
        ],
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId ?? 0)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                Insider.fns.onElementLoaded(selectors.preeviewWrapper, () => {
                    self.reset();
                    self.buildCSS();
                    self.createSelect();
                    self.setEvents();
                }).listen();
            }

            return true;
        }
    };

    self.reset = () => {
        const { customSelect, style, displayNone } = selectors;

        Insider.dom(`${ customSelect }, ${ style }`).remove();
        Insider.dom(displayNone).removeClass(classes.displayNone);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.customSelect } {
            width: 100%;
            height: 34px;
            background-color: #F9F9F9 !important;
            border-color: #E4E4E7 !important;
            border-width: 1px !important;
            border-radius: 4px !important;
            justify-content: center;
            display: flex;
            font-family: "Insider-Open Sans", sans-serif;
            padding-top: 6px;
        }
        ${ selectors.displayNone } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.createSelect = () => {
        const $firstInput = Insider.dom(selectors.fisrtSelectId);

        $firstInput.addClass(classes.displayNone);

        const firstCustomSelect = Insider.dom('<select>').addClass(classes.customSelect);
        const firstPlaceholderOption = Insider.dom('<option>')
            .text($firstInput.attr('placeholder'))
            .val('');

        firstCustomSelect.append(firstPlaceholderOption);

        if (config.firstSelectOptions.length) {
            config.firstSelectOptions.forEach((option) => {
                firstCustomSelect.append(Insider.dom('<option>').text(option).val(option));
            });
        }
        $firstInput.after(firstCustomSelect);

        const $secondInput = Insider.dom(selectors.secondSelectId);

        $secondInput.addClass(classes.displayNone);

        const secondCustomSelect = Insider.dom('<select>').addClass(classes.customSelect);
        const secondPlaceholderOption = Insider.dom('<option>')
            .text($secondInput.attr('placeholder'))
            .val('');

        secondCustomSelect.append(secondPlaceholderOption);

        if (config.secondSelectOptions.length) {
            config.secondSelectOptions.forEach((option) => {
                secondCustomSelect.append(Insider.dom('<option>').text(option).val(option));
            });
        }
        $secondInput.after(secondCustomSelect);
    };

    self.setEvents = () => {
        const { customSelect } = selectors;

        Insider.eventManager.once(`input.change:select:${ variationId }`, customSelect, ({ currentTarget }) => {
            const $select = Insider.dom(currentTarget);debugger;
            const selectedValue = $select.val();

            $select.parent().find('input').val(selectedValue);
        });
    };

    return self.init();
})({});
/* OPT-204464 END */