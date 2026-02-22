/* OPT-208774 START */
((self) => {
    'use strict';

    self.getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };

    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const wrapper = `.ins-preview-wrapper-${ variationId }`;
    const platform = Insider.browser.getPlatform();

    const config = Insider.__external.selectConfig208774;

    const classes = {
        customSelect: `ins-custom-select-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        disabled: 'ins-disabled',
        errorBorder: `ins-error-border-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        inputSelect1: {
            web: `${ wrapper } #ins-dynamic-input-17611518559130`,
            mobile: `${ wrapper } #ins-dynamic-input-17611518559131`,
            tablet: `${ wrapper } #ins-dynamic-input-17611518559132`,
        }[platform],
        inputSelect2: {
            web: `${ wrapper } #ins-dynamic-input-17611518722890`,
            mobile: `${ wrapper } #ins-dynamic-input-17611518722891`,
            tablet: `${ wrapper } #ins-dynamic-input-17611518722892`,
        }[platform],
        inputSelect3: {
            web: `${ wrapper } #ins-dynamic-input-17611518850200`,
            mobile: `${ wrapper } #ins-dynamic-input-17611518850201`,
            tablet: `${ wrapper } #ins-dynamic-input-17611518850202`,
        }[platform],
        inputSelect4: {
            web: `${ wrapper } #ins-dynamic-input-17611518878640`,
            mobile: `${ wrapper } #ins-dynamic-input-17611518878641`,
            tablet: `${ wrapper } #ins-dynamic-input-17611518878642`,
        }[platform],
        inputSelect5: {
            web: `${ wrapper } #ins-dynamic-input-17611519055830`,
            mobile: `${ wrapper } #ins-dynamic-input-17611519055831`,
            tablet: `${ wrapper } #ins-dynamic-input-17611519055832`,
        }[platform],
        inputSelect6: {
            web: `${ wrapper } #ins-dynamic-input-17611519153360`,
            mobile: `${ wrapper } #ins-dynamic-input-17611519153361`,
            tablet: `${ wrapper } #ins-dynamic-input-17611519153362`,
        }[platform],
        labelSelect5: {
            web: `${ wrapper } #label-17611519055830`,
            mobile: `${ wrapper } #label-17611519055831`,
            tablet: `${ wrapper } #label-17611519055832`,
        }[platform],
        submitButton: {
            web: `${ wrapper } #button-16528107399650`,
            mobile: `${ wrapper } #button-16528107399651`,
            tablet: `${ wrapper } #button-16528107399652`,
        }[platform],
        linkButton: {
            web: `${ wrapper } #link-button-16528107399650`,
            mobile: `${ wrapper } #link-button-16528107399651`,
            tablet: `${ wrapper } #link-button-16528107399652`,
        }[platform],
        phoneInput: {
            web: `${ wrapper } #ins-dynamic-phone-17611523232600`,
            mobile: `${ wrapper } #ins-dynamic-phone-17611523232601`,
            tablet: `${ wrapper } #ins-dynamic-phone-17611523232602`,
        }[platform],
        emailInput: {
            web: `${ wrapper } #ins-dynamic-email-15452221711090`,
            mobile: `${ wrapper } #ins-dynamic-email-15452221711091`,
            tablet: `${ wrapper } #ins-dynamic-email-15452221711092`,
        }[platform],
        gdprInput: {
            web: `${ wrapper } #ins-option-input-17618312227940`,
            mobile: `${ wrapper } #ins-option-input-17618312227941`,
            tablet: `${ wrapper } #ins-option-input-17618312227942`,
        }[platform],
        inputError: '.ins-input-error-text',
        checkboxError: '.ins-validation-error',
        customButton: '.ins-custom-button',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId ?? 0).hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                Insider.fns.onElementLoaded(wrapper, () => {
                    self.reset();
                    self.buildCss();
                    self.buildSelects();
                    self.checkSelectsAndToggleButton();
                    self.checkGdprRequired();
                    self.setEvents();
                }).listen();
            }

            return true;
        }
    };

    self.reset = () => {
        const { customSelect, style } = selectors;

        Insider.dom(customSelect).remove();
        Insider.dom(style).remove();
    };

    self.buildCss = () => {
        const { customSelect, errorBorder, hide, style } = selectors;

        const customCss =
        `${ customSelect } {
            width: 65%;
            padding: 8px 12px;
            background-color: #ffffff;
            font-size: 14px;
            cursor: pointer;
        }
        ${ errorBorder } {
            border: 1px solid #ff0000 !important;
            border-width: 1px !important;
            border-style: solid !important;
            border-color: #ff0000 !important;
        }
        ${ hide } {
            display: none !important;
        }
        ${ style } {
            display: block !important;
        }`;

        Insider.dom('head').append(`<style class="${ selectors.style }">${ customCss }</style>`);
    };

    self.buildSelects = () => {
        const { inputSelect1, inputSelect2, inputSelect3, inputSelect4, inputSelect5, inputSelect6 } = selectors;
        const { texts, select1, select6 } = config;
        const { category, productLine, sizeCapacity, color, utility, materialPreferenceLabel, select1Id, select2Id,
            select3Id, select4Id, select5Id, select6Id } = texts;

        const selectConfigs = [
            { placeholder: category, options: select1, id: select1Id, input: inputSelect1 },
            { placeholder: productLine, options: [], id: select2Id, input: inputSelect2 },
            { placeholder: sizeCapacity, options: [], id: select3Id, input: inputSelect3 },
            { placeholder: color, options: [], id: select4Id, input: inputSelect4 },
            { placeholder: utility, options: [], id: select5Id, input: inputSelect5 },
            { placeholder: materialPreferenceLabel, options: select6, id: select6Id, input: inputSelect6 },
        ];

        selectConfigs.forEach((selectConfig) => {
            const { placeholder, options, id, input } = selectConfig;

            const selectHtml = self.createSelectHtml(placeholder, options, id);

            Insider.dom(input).addClass(classes.hide).after(selectHtml);
        });
    };

    self.createSelectHtml = (placeholder, options = [], selectId) => {
        const optionsHtml = options.map((option) => `<option value="${ option }">${ option }</option>`).join('');

        const selectHtml =
        `<select class="${ classes.customSelect }" data-select-id="${ selectId }">
            <option value="" disabled selected>${ placeholder }</option>
            ${ optionsHtml }
        </select>`;

        return selectHtml;
    };

    self.populateSelect = ($selectElement, options, placeholder = config.texts.select) => {
        const optionHtml = options.map((option) => `<option value="${ option }">${ option }</option>`).join('');

        const optionsHtml = `<option value="" disabled selected>${ placeholder }</option> ${ optionHtml }`;

        $selectElement.html(optionsHtml);
    };

    self.checkSelectsAndToggleButton = () => {
        const { customSelect, customButton } = selectors;
        const { disabled } = classes;
        const { select2Id, select3Id, select4Id, select1Id } = config.texts;

        const selectIds = [select1Id, select2Id, select3Id, select4Id];
        const [$select1, $select2, $select3, $select4] = selectIds.map((selectId) =>
            Insider.dom(`${ customSelect }[data-select-id="${ selectId }"]`)
        );

        const $customButton = Insider.dom(customButton);

        const [select1Value, select2Value, select3Value, select4Value] =
            [$select1, $select2, $select3, $select4].map(($select) => $select.val());

        if (select1Value && select2Value && select3Value && select4Value) {
            $customButton.removeClass(disabled);
        } else {
            $customButton.addClass(disabled);
        }
    };

    self.checkGdprRequired = () => {
        const { emailInput, phoneInput, gdprInput } = selectors;
        const $emailInput = Insider.dom(emailInput);
        const $phoneInput = Insider.dom(phoneInput);
        const $gdprInput = Insider.dom(gdprInput);

        const emailValue = $emailInput.val();
        const phoneValue = $phoneInput.val();

        if (emailValue || phoneValue) {
            $gdprInput.attr('required', 'true');
        } else {
            $gdprInput.removeAttr('required');
        }
    };

    self.setEvents = () => {
        const { customSelect, labelSelect5, submitButton, emailInput, phoneInput, gdprInput, inputError,
            checkboxError, customButton, linkButton } = selectors;
        const { texts, select2, select3, select4, select5 } = config;
        const { errorBorder } = classes;

        const { bedding, materialPreference, utility, productLine, sizeCapacity, color, select1Id, select2Id,
            select3Id, select4Id, select5Id } = texts;

        Insider.eventManager.once(`input.change:select:${ variationId }`, customSelect, ({ currentTarget }) => {
            const $select = Insider.dom(currentTarget);
            const selectedValue = $select.val();
            const selectId = $select.attr('data-select-id');
            const $select1 = Insider.dom(`${ customSelect }[data-select-id="${ select1Id }"]`);
            const $select2 = Insider.dom(`${ customSelect }[data-select-id="${ select2Id }"]`);
            const $select3 = Insider.dom(`${ customSelect }[data-select-id="${ select3Id }"]`);
            const $select4 = Insider.dom(`${ customSelect }[data-select-id="${ select4Id }"]`);
            const $select5 = Insider.dom(`${ customSelect }[data-select-id="${ select5Id }"]`);
            const $labelSelect5 = Insider.dom(labelSelect5);

            $select.parent().find('input').val(selectedValue);

            if (selectId === 'select1') {
                if (selectedValue === bedding) {
                    $labelSelect5.text(materialPreference);
                } else {
                    $labelSelect5.text(utility);
                }

                if (selectedValue && select2[selectedValue]) {
                    self.populateSelect($select2, select2[selectedValue], productLine);
                } else {
                    self.clearSelect($select2, productLine);
                }

                self.clearSelect($select3, sizeCapacity);
                self.clearSelect($select4, color);
                self.clearSelect($select5, selectedValue === bedding ? materialPreference : utility);

                $select3.parent().find('input').val('');
                $select4.parent().find('input').val('');
                $select5.parent().find('input').val('');
            } else if (selectId === 'select2') {
                const select1Value = $select1.val();
                const select5Placeholder = select1Value === bedding ? materialPreference : utility;

                if (selectedValue && select3[selectedValue]) {
                    self.populateSelect($select3, select3[selectedValue], sizeCapacity);
                } else {
                    self.clearSelect($select3, sizeCapacity);
                }

                if (selectedValue && select4[selectedValue]) {
                    self.populateSelect($select4, select4[selectedValue], color);
                } else {
                    self.clearSelect($select4, color);
                }

                if (selectedValue && select5[selectedValue]) {
                    self.populateSelect($select5, select5[selectedValue], select5Placeholder);
                } else {
                    self.clearSelect($select5, select5Placeholder);
                }

                $select3.parent().find('input').val('');
                $select4.parent().find('input').val('');
                $select5.parent().find('input').val('');
            }

            self.checkSelectsAndToggleButton();
        });

        Insider.eventManager.once(`input.change:email:${ variationId }`, `${ emailInput }, ${ phoneInput }`,
            ({ currentTarget }) => {
                Insider.dom(currentTarget).removeAttr('style');

                self.checkGdprRequired();
            });

        Insider.eventManager.once(`change.gdpr:${ variationId }`, gdprInput, ({ currentTarget }) => {
            Insider.dom(currentTarget).removeClass(errorBorder);
        });

        Insider.eventManager.once(`click.custom:button:${ variationId }`, customButton, () => {
            const $gdprInput = Insider.dom(gdprInput);
            const $emailInput = Insider.dom(emailInput);
            const $phoneInput = Insider.dom(phoneInput);
            const isRequired = $gdprInput.is(':required');
            const isChecked = $gdprInput.is(':checked');
            const emailValue = $emailInput.val();
            const phoneValue = $phoneInput.val();
            let hasError = false;

            if (isRequired && !isChecked) {
                $gdprInput.addClass(errorBorder);

                hasError = true;
            } else {
                $gdprInput.removeClass(errorBorder);

                if (emailValue && emailValue.trim() !== '') {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                    if (!emailPattern.test(emailValue)) {
                        $emailInput.attr('style', 'border: 1px solid #ff0000 !important');
                        hasError = true;
                    } else {
                        $emailInput.removeAttr('style');
                    }
                }

                if (phoneValue && phoneValue.trim() !== '') {
                    /* OPT-210892 START */
                    const cleanPhone = phoneValue.replace(/\D/g, '');

                    if (!(cleanPhone.length === 9 && cleanPhone.charAt(0) !== '0' &&
                        !/^(\d)\1{8}$/.test(cleanPhone))) {
                        $phoneInput.attr('style', 'border: 1px solid #ff0000 !important');
                        hasError = true;
                    } else {
                        $phoneInput.removeAttr('style');
                    }
                    /* OPT-210892 END */
                }

                if (!hasError) {
                    Insider.dom(`${ submitButton }, ${ linkButton }`).click();
                }
            }
        });

        Insider.eventManager.once(`click.submit:${ variationId }`, submitButton, () => {
            const $inputError = Insider.dom(inputError);
            const $checkboxError = Insider.dom(checkboxError);
            const redirectUrl = self.generateRedirectUrl();

            if (!$inputError.length && !$checkboxError.length) {
                setTimeout(() => {
                    window.location.href = redirectUrl;
                }, 2000);
            }
        });
    };

    self.clearSelect = ($selectElement, placeholder = config.texts.select) => {
        const optionHtml = `<option value="" disabled selected>${ placeholder }</option>`;

        $selectElement.html(optionHtml);
    };

    self.generateRedirectUrl = () => {
        const { customSelect } = selectors;
        const { redirectLinks, select5RedirectLinks, texts } = config;
        const { select2Id, select3Id, select4Id, select5Id } = texts;
        const [$select2, $select3, $select4, $select5] = [select2Id, select3Id, select4Id, select5Id]
            .map((selectId) => Insider.dom(`${ customSelect }[data-select-id="${ selectId }"]`));

        const [select2Value, select3Value, select4Value, select5Value] =
            [$select2, $select3, $select4, $select5].map(($select) => $select.val());
        const hasSpecialSelect5Link = select5Value && select5RedirectLinks[select5Value];

        let baseUrl = redirectLinks[select2Value];

        if (hasSpecialSelect5Link) {
            baseUrl = select5RedirectLinks[select5Value];
        }

        const paramParts = [];

        if (select3Value) {
            paramParts.push(`tags:(${ encodeURIComponent(select3Value) })`);
        }

        if (select4Value) {
            paramParts.push(`tags:(${ encodeURIComponent(select4Value) })`);
        }

        if (select5Value && !hasSpecialSelect5Link) {
            paramParts.push(`tags:(${ encodeURIComponent(select5Value) })`);
        }

        paramParts.push(`product_type:(${ encodeURIComponent(select2Value) })`);

        const queryString = paramParts.join(' AND ');
        const fullQuery = `${ queryString }&page=1&view=grid`;

        return `${ baseUrl }?${ fullQuery }`;
    };

    return self.init();
})({});
/* OPT-208774 END */