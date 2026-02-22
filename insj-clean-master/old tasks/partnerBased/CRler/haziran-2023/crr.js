/* OPT-121509 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isMobile() ? 456 : 455;
    const multiplier = 5; /* Change this to change multiplier */
    const variationId = Insider.campaign.userSegment.segments[builderId];

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        socialProof: `ins-custom-social-proof-${ variationId }`,
        progressBar: `ins-custom-progress-bar-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        variationId && self.getStats();
    };

    self.getStats = () => {
        const productId = Insider.systemRules.call('getCurrentProduct').id;
        const getPurchaseStatsBody = {
            partner: 'mitra10',
            daily: true,
            uniqueId: productId,
        };

        const encodedPurchaseBody = btoa(Insider.fns.stringify(getPurchaseStatsBody));

        fetch('https://abacus.api.useinsider.com/get-purchase-stats', {
            body: encodedPurchaseBody,
            method: 'POST',
        }).then((response) => response.json()).then((data) => {
            const socialProofValue = data.dailyPurchase;
            let displayedNumber = socialProofValue * multiplier;

            if (socialProofValue > 1) {
                if (displayedNumber > 100) {
                    displayedNumber = 100;
                }

                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.buildHtml(displayedNumber);
                }

                Insider.campaign.custom.show(variationId);
            }
        }).catch((error) => {
            Insider.logger.log(`Error occured while getting dailyPurchase: ${ error }`);
        });
    };

    self.reset = () => {
        const { style, socialProof } = selectors;

        Insider.dom(`${ style }, ${ socialProof }`).remove();
    };

    self.buildCSS = () => {
        const { socialProof } = selectors;

        const style =
        `${ socialProof } {
            width: 305px;
            position: relative;
            margin-top: 10px;
        }
        progress {
            border: 0;
            height: 40px;
            border-radius: 20px;
            width: 100%;
        }
        progress:before {
            position:absolute;
            font-size: 1.2em;
            font-weight: bold;
            top: -2px;
            left: 88px;
            vertical-align: 0;
            content: attr(data-label);
            color: white;
        }
        progress::-webkit-progress-bar {
            border: 0;
            height: 30px;
            border-radius: 20px;
            background-color:  #d8d9f3;
        }
        progress::-webkit-progress-value {
            border: 0;
            height: 30px;
            border-radius: 20px;
            background-color: #2d3091;
        }
        progress::-moz-progress-bar {
            border: 0;
            height: 30px;
            border-radius: 20px;
            background-color: #2d3091;
        }
        @media screen and (max-width:768px) {
            ${ socialProof } {
                width: 90vw;
            }
            progress:before {
                left: calc(30%);
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = (dailyPurchase) => {
        const { socialProof, progressBar } = classes;
        let partnerSelector;

        const html =
        `<div class="${ socialProof }" >
            <progress class="${ progressBar }" max="100" data-label = "${ dailyPurchase } TERJUAL"
            value="${ dailyPurchase }"></progress>
        </div>`;

        Insider.dom('.priceShowDisccount').exists() ? partnerSelector = '.priceShowDisccount' :
            partnerSelector = '.price__final';

        Insider.dom(partnerSelector).after(html);
    };

    self.init();
})({});

false;
/* OPT-121509 END */