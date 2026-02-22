/* OPT-189545 START */
((self) => {
    'use strict';

    const builderId = 127;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        emojiContainer: `ins-emoji-container-${ variationId }`,
        emojiList: `ins-emoji-list-${ variationId }`,
        emojiText: `ins-emoji-text-${ variationId }`,
        close: `ins-close-${ variationId }`,
        emojiImage: `ins-emoji-image-${ variationId }`,
        emojiInput: `ins-emoji-input-${ variationId }`,
        selectedEmoji: `ins-selected-emoji-${ variationId }`,
        textareaContainer: `ins-textarea-container-${ variationId }`,
        emojiInputTextarea: `ins-emoji-input-textarea-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        submitContainer: `ins-submit-container-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        pageContainer: `ins-page-container-${ variationId }`,
        thankYouPage: `ins-thank-you-page-${ variationId }`,
        thankYouIcon: `ins-thank-you-icon-${ variationId }`,
        thankYouText: `ins-thank-you-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: 'body'
    });

    const config = {
        emojiimages: [
            'https://inone.useinsider.com/assets/svg/emoji-sets/smiley/very-sad.svg',
            'https://inone.useinsider.com/assets/svg/emoji-sets/smiley/sad.svg',
            'https://inone.useinsider.com/assets/svg/emoji-sets/smiley/notr.svg',
            'https://inone.useinsider.com/assets/svg/emoji-sets/smiley/happy.svg',
            'https://inone.useinsider.com/assets/svg/emoji-sets/smiley/very-happy.svg',
        ],
        emojiText: 'Rate your experience',
        closeButton: 'X',
        thankYouText: 'Thank you for your feedback!',
        closeGoalID: 18,
        submitGoalID: 19,
        exportCampaignID: 141,
    };

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) &&
                !Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ config.closeGoalID }`)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, emojiList, close, emojiText, emojiImage, emojiInput, selectedEmoji, textareaContainer,
            emojiInputTextarea, hide, submitContainer, submitButton, thankYouIcon, thankYouText } = selectors;

        const customStyle =
        `${ wrapper }  {
            width: 450px;
            padding: 30px 0;
            background-color: #ffffff;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 9;
            box-shadow: 0px 32px 64px 0px rgba(44, 53, 70, 0.15) !important;
            border-radius: 16px;
            align-items: center;
            font-family: "Proxima Nova Regular" !important;
        }
        ${ emojiList } {
           display: flex;
            align-items: flex-start;
            justify-content: space-around;
            margin: 24px 32px 32px 32px;
            gap: 16px;
        }
        ${ emojiText } {
            font-size: 24px;
            justify-content: center;
            display: flex;
            align-items: center;
        }
        ${ close } {
            position: absolute;
            top: 10px;
            right: 10px;
            cursor: pointer;
        }
        ${ emojiImage } {
            width: 48px;
            height: 48px;
        }
        ${ selectedEmoji } {
            transform: scale(1.75) !important;
        }
        ${ textareaContainer } {
            display: flex;
            justify-content: center;
        }
        ${ emojiInput } {
            display: none;
        }
        ${ emojiInputTextarea } {
            width: 80%;
            padding: 12px 16px;
            border-radius: 8px;
            border: none;
            outline: none !important;
            box-sizing: border-box;
            resize: none;
            font-family:  "Proxima Nova Regular" !important;
            background: rgb(240, 242, 246);
        }
        ${ emojiInputTextarea }::placeholder {
            font-family: "Proxima Nova Regular" !important;
        }
        ${ hide } {
            display: none !important;
        }
        ${ submitContainer } {
            display: flex;
            justify-content: center;
        }
        ${ thankYouIcon }, ${ thankYouText } {
            display: flex;
            justify-content: center;
            align-items: center;
            margin-bottom: 20px;
        }
        ${ submitButton } {
            width: 80%;
            background: #62bbb7;
            padding: 20px;
            color: white;
            font-weight: 600;
            font-family: 'Proxima Nova Regular';
            line-height: 1.2;
            letter-spacing: 1.2px;
            margin-top: 20px;
            border-radius: 10px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { emojiContainer, wrapper, goal, close, emojiList, emojiText, textareaContainer, emojiInputTextarea,
            hide, submitContainer, submitButton, pageContainer, thankYouPage, thankYouText, thankYouIcon } = classes;
        const { closeButton, thankYouText: thankYouTextConfig, thankYouIcon: thankYouIconConfig } = config;

        const outerHTML =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ close }">${ closeButton }</div>
            <div class="${ pageContainer } ">
                <div class="${ emojiContainer }">
                    <div class="${ emojiText }">${ thankYouTextConfig }</div>
                    <ul class="${ emojiList }">
                        ${ self.createEmojiList() }
                    </ul>
                </div>
                <div class="${ textareaContainer } ${ hide }">
                    <textarea class="${ emojiInputTextarea }" placeholder="Tell us more.."></textarea>
                </div>
                <div class="${ submitContainer } ${ hide }">
                    <button class="${ submitButton }">Submit</button>
                </div>
            </div>
            <div class="${ thankYouPage } ${ hide }">
                <div class="${ thankYouIcon }">
                    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M19 0C8.50659 0 0 8.50659 0 19C0 29.4934 8.50659 38 19 38C29.4934 38 38 29.4934 38 19C38 8.50659 29.4934 0 19 0ZM15.4306 24.739L11.1471 20.4348C10.3585 19.6424 10.3585 18.3576 11.1471 17.5652C11.9357 16.7728 13.2142 16.7728 14.0027 17.5652C15.5776 19.1478 18.1391 19.1478 19.714 17.5652L23.9975 13.261C24.7861 12.4686 26.0646 12.4686 26.8531 13.261C27.6417 14.0534 27.6417 15.3381 26.8531 16.1305L18.2862 24.739C17.4976 25.5314 16.2191 25.5314 15.4306 24.739Z" fill="#1EA952"></path>
                    </svg>
                </div>
                <div class="${ thankYouText }">${ thankYouTextConfig }</div>
            </div>
	    </div>`;

        Insider.dom(selectors.appendTo).before(outerHTML);
    };

    self.createEmojiList = () => {
        const { emojiInput, emojiImage } = classes;

        return config.emojiimages.map((image, index) =>
            `<li>
                <label>
                    <input class="${ emojiInput }" type="radio" name="emoji" value="${ index + 1 }">
                    <img class="${ emojiImage }" src="${ image }">
                </label>
            </li>`).join('');
    };

    self.setEvents = () => {
        const { selectedEmoji, hide, submitButton: submitButtonClass, emojiInput: emojiInputClass } = classes;
        const { submitGoalID, closeGoalID, exportCampaignID } = config;
        const { emojiImage, textareaContainer, submitButton, pageContainer, thankYouPage, submitContainer,
            emojiInput, emojiInputTextarea, close } = selectors;

        Insider.eventManager.once(`click.emoji:${ variationId }`, `${ emojiInput }, ${ submitButton }, ${ close }`,
            (event) => {
                let goalId = 0;
                const $currentTarget = Insider.dom(event.currentTarget);

                if ($currentTarget.hasClass(emojiInputClass)) {
                    Insider.dom(emojiImage).removeClass(selectedEmoji);
                    $currentTarget.addClass(selectedEmoji);
                    Insider.dom(`${ textareaContainer }, ${ submitContainer }`).removeClass(hide);
                } else if ($currentTarget.hasClass(submitButtonClass)) {
                    const payload = {
                        is_frameless: true,
                        form_data: [
                            {
                                type: 'feedback',
                                id: '1530628373021',
                                text: '',
                                options: [
                                    {
                                        id: '1530628373024',
                                        text: Insider.dom(`${ emojiInput }:checked`).val(),
                                        type: 'radio',
                                    }
                                ],
                                required_question: 'true'
                            },
                            {
                                type: 'feedback',
                                id: '1530628275926',
                                text: '',
                                options: [
                                    {
                                        id: '1530628299021',
                                        text: Insider.dom(emojiInputTextarea).val(),
                                        type: 'textarea',
                                    }
                                ],
                                questionId: 1530628275926,
                                required_question: 'true'
                            },
                        ],
                        uid: Insider.getUserId(),
                        campaign_id: exportCampaignID,
                        source: window.location.href,
                        coupon_action: {
                            type: 'none',
                            email: '',
                            coupon_code: ''
                        },
                        partner_doie: false,
                        personalization_idoie: false,
                        platform: Insider.browser.getPlatform(),
                    };

                    Insider.request.post({
                        url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
                        headers: {
                            'Content-Type': 'application/json',
                            'partner': Insider.partner.name,
                        },
                        parse: true,
                        data: Insider.fns.stringify(payload),
                        error: (xhr) => {
                            Insider.logger.log(xhr.response);
                        }
                    });

                    Insider.dom(pageContainer).addClass(hide);
                    Insider.dom(thankYouPage).removeClass(hide);

                    goalId = submitGoalID;

                    setTimeout(() => {
                        self.reset();
                        self.sendGoal(closeGoalID);
                    }, 15000);
                } else {
                    goalId = closeGoalID;
                    self.reset();
                }

                self.sendGoal(goalId);
            });
    };

    self.sendGoal = (goalId) => {
        Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
    };

    return self.init();
})({});
/* OPT-189545 END */