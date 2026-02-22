/* OPT-131420 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 481,
        tablet: 483,
        mobile: 482,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const dayThreshold = 0;

    const classes = {
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        innerWrapper: `ins-inner-wrapper-${ variationId }`,
        textImage: `ins-text-image-${ variationId }`,
        imageAndTexts: `ins-image-and-texts-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        bannerTexts: `ins-banner-texts-${ variationId }`,
        text: `ins-text-${ variationId }`,
        overlay: `ins-overlay-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        textfirst: `ins-text-first-${ variationId }`,
        goToProductButton: `ins-go-to-product-button-${ variationId }`,
        style: `ins-custom-button-style-${ variationId }`,
        purpleText: `ins-purple-text-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'main.e2-main'
    });

    const productIdList = [
        826, 1095, 9327, 9328, 9329, 9374, 9381, 9382, 9385, 9502, 9503, 11274, 11340, 11343, 11346, 11347, 27592,
        27596, 27609, 27618, 27619, 27620, 29472, 40449, 43085, 44135, 44136, 44137, 44139, 44142, 44143, 44146,
        44147, 44179, 44180, 44182, 44186, 61756, 62080, 64083, 64085, 64089, 67407, 67756, 68081, 68082, 75910,
        76735, 76790, 80838, 86002, 86006, 86684, 86685, 86686, 86687, 86688, 86888, 87647, 89709, 91989, 92427,
        92428, 92886, 95071, 95869, 96941, 97428, 97429, 97430, 97431, 97432, 97433, 97467, 98269, 98270, 98354,
        99363, 99364, 99367, 100837, 100864, 101171, 101172, 102127, 102206, 102312, 102768, 102842, 102844, 102852,
        102858, 102859, 102861, 102862, 102866, 103115, 103467, 103469, 106729, 107281, 107282, 107350, 107354,
        107504, 107662, 108284, 108566, 108976, 109522, 109524, 109571, 109572, 109573, 109574, 109641, 110075,
        110742, 111014, 111917, 111923, 111924, 111925, 111926, 111927, 112068, 112225, 112226, 112932, 112967,
        113032, 113034, 113035, 113092, 113754, 113757, 113764, 113767, 113927, 113939, 113941, 114194, 114201,
        114202, 114232, 114961, 114962, 115689, 115692, 115869, 115870, 115872, 115873, 116125, 116293, 116936,
        116938, 117395, 117841, 117960, 117988, 118015, 118017, 118078, 118080, 118081, 118668, 118669, 118670,
        118687, 118688, 118690, 118691, 118692, 118696, 119172, 119272, 119273, 119274, 120248, 120296, 120462,
        120463, 121006, 121087, 121291, 121400, 121419, 121890, 122455, 122567, 122585, 122587, 122588, 122933,
        122934, 122937, 122943, 123122, 123128, 123129, 123407, 123408, 123499, 123641, 123849, 123857, 123859,
        123862, 123867, 123870, 123995, 124098, 124099, 124100, 124101, 124109, 124686, 124687, 124962, 125299,
        125377, 125378, 125380, 125381, 125449, 126083, 126085, 126510, 127666, 127740, 127744, 127848, 127892,
        127893, 127894, 127895, 127896, 128353, 128787, 129137, 129684, 129686, 129696, 129743, 129868, 129870,
        129871, 129872, 130005, 130008, 130010, 130043, 130278, 130284, 130288, 130292, 130318, 130354, 130357,
        130389, 130676, 131083, 131084, 131086, 131232, 131459, 131662, 131663, 131664, 131814, 131815, 132096,
        132254, 132255, 132256, 132513, 132514, 132515, 132516, 132519, 132521, 132684, 132685, 132686, 132687,
        133326, 133378, 133639, 134247, 134254, 134619, 134620, 134621, 134622, 134623, 134625, 134681, 134682,
        135134, 135321, 135380, 135580, 135583, 135584, 135585, 135588, 135655, 135656, 135657, 135658, 135659,
        135661, 135662, 135663, 135810, 135871, 135872, 136053, 136054, 136055, 136056, 136057, 136058, 136259,
        136272, 136275, 136277, 136441, 136442, 136443, 136498, 136821, 136822, 136946, 136947, 136987, 136988,
        137012, 137028, 137029, 137278, 137279, 137347, 137348, 137816, 137932, 137933, 137934, 137936, 137969,
        137971, 138038, 138039, 138074, 138319, 138320, 138321, 138324, 138327, 138328, 138572, 138573, 138574,
        138589, 138590, 138602, 138617, 138623, 138624, 138716, 138944, 138945, 138947, 139088, 139089, 139299,
        139301, 139483, 139584, 139586, 139587, 139588, 139591, 139593, 139692, 139830, 139833, 139905, 140053,
        140054, 140055, 140056, 140057, 140058, 140059, 140060, 140061, 140062, 140063, 140064, 140065, 140066,
        140067, 140138, 140139, 140144, 140147, 140149, 140307, 140330, 140331, 140438, 140443, 140446, 140449,
        140473, 140474, 140477, 140478, 140479, 140529, 140530, 140962, 140963, 140964, 140965, 141141, 141295,
        141368, 141370, 141410, 141411, 141413, 141426, 141453, 141455, 141456, 141458, 141468, 141469, 141470,
        141551, 141575, 141576, 141645, 141964, 141965, 142290, 142309, 142395, 142396, 142397, 142399, 142400,
        142401, 142489, 142770, 142779, 142784, 142788, 142797, 142803, 143530, 143531, 143593, 143594, 143870,
        143897, 144168, 144409, 144824, 144892, 144893, 144906, 145031, 145032, 145033, 145073, 145076, 145171,
        145297, 145298, 145299, 145302, 145303, 145304, 145307, 145308, 145309, 145311, 145312, 145314, 145317,
        145318, 145319, 145321, 145346, 145438, 145439, 145441, 145442, 145444, 145606, 145608, 145609, 145959,
        145961, 145963, 146054, 146055, 146057, 146083, 146084, 146127, 146129, 200167, 200174, 200356, 200363,
        200370, 200377, 200384, 200391, 200398, 200405, 200797, 200804, 201539, 201602, 201609, 201616, 201623,
        201637, 201644, 201679, 201840, 202659, 205774, 206194, 208455, 208462, 208518, 208525, 208532, 208588,
        209225, 209232, 209743, 209918, 209932, 222511, 222518, 222525, 222763, 226053, 226060, 226501, 226508,
        226543, 226767, 226816, 226830, 226837, 226844, 226858, 226879, 226886, 226893, 226900, 226907, 226914,
        226928, 226942, 226949, 227187, 229126, 229133, 229140, 229147, 229168, 231163, 231170, 231177, 231233,
        231240, 231247, 232290, 232297, 232304, 232311, 232332, 232339, 232346, 233186, 233207, 233319, 233326,
        233655, 233662, 233669, 233676, 233683, 233690, 233697, 233704, 233718, 233725, 233732, 233739, 233760,
        233767, 233774, 233781, 233788, 233809, 233816, 233823, 233844, 233851, 234173, 234180, 234187, 234194,
        234201, 234208, 234215, 234222, 234236, 234243, 234250, 234264, 234271, 234278, 234285, 234292, 234299,
        234320, 234327, 234341, 234348, 236049, 237337, 237344, 237365, 237372, 237386, 237393, 237400, 237407,
        237414, 237421, 237449, 237456, 237484, 237498, 237505, 237512, 237771, 237785, 238275, 238513, 238520,
        238548, 238555, 240249, 240256, 240277, 240291, 240298, 241033, 241222, 241229, 241250, 241264, 243119,
        243126, 243133, 243140, 243154, 243161, 243168, 247361, 247375, 248495, 248502, 248509, 248621, 248628,
        248635, 248642, 248649, 249118, 249125, 249370, 249594, 250252, 250259, 250266, 250826, 250833, 250847,
        250854, 254165, 254172, 254179, 254193, 254207, 256797, 256804, 257770, 257959, 257966, 257973, 257980,
        257987, 257994, 258008, 258015, 258029, 259058, 259072, 259079, 259086, 259100, 259107, 259114, 259121,
        259135, 259142, 259149, 259156, 259163, 259170, 259478, 261109, 262082, 262103, 262474, 262726, 262740,
        262747, 262754, 267276, 267416, 267430, 267500, 269103, 269131, 269187, 269201, 271567, 271574, 271693,
        271700, 271707, 271714, 271728, 271819, 271826, 271833, 273093, 273261, 273268, 275487, 275494, 276656,
        276663, 276677, 276873, 277083, 277223, 279064, 279071, 280548, 280555, 280562, 280569, 280590, 280597,
        280646, 280653, 280660, 280667, 280674, 280681, 280688, 280695, 280709, 280716, 280723, 280730, 280744,
        280751, 280758, 280765, 280772, 280779, 280786, 280793, 280800, 280807, 280814, 280821, 280828, 280835,
        280842, 280849, 280856, 280863, 280870, 280877, 280891, 280898, 280905, 280912, 280926, 282403, 282410,
        282445, 282487, 282543, 282550, 282557, 282564, 282676, 282683, 282837, 283551, 283663, 283670, 283677,
        283684, 283698, 283705, 283712, 283726, 283733, 283740, 283747, 283754, 283761, 283768, 284972, 286057,
        286064, 286071, 286078, 286085, 286099, 286421, 286435, 286547, 287058, 288444, 289473, 289557, 289564,
        289634, 289641, 290614, 290621, 290628, 290635, 294079, 294184, 294191, 294198, 294730, 294737, 294891,
        294898, 294926, 294940, 294947, 294954, 294961, 296207, 297873, 297894, 297901, 297908, 297915, 297922,
        297929, 297936, 297943, 297950, 297957, 298762, 298797, 298804, 298811, 298825, 298832, 298874, 298881,
        298888, 298916, 298965, 301891, 303249, 303956, 303963, 303970, 303977, 303984
    ];

    self.init = () => {
        if (variationId && !(Insider.campaign.getCampaignStorage(variationId) || {}).joined || false) { /* QH-133091 */
            self.reset();
            self.filterPurchasedProducts();
            self.setEvents();
        }
    };

    self.reset = () => {
        const { customWrapper, style, overlay } = selectors;

        Insider.dom(`${ customWrapper }, ${ overlay } , ${ style }`).remove();
    };

    self.filterPurchasedProducts = () => {
        const purchasedProducts = Insider.storageAccessor.userPurchased();
        const campaignProduct = purchasedProducts.find((product) => productIdList.includes(Number(product.id || '')) &&
            Insider.dateHelper.daysPastUntilNow(product.time || 0) >= dayThreshold);

        campaignProduct && self.showCampaign(campaignProduct);
    };

    self.showCampaign = (campaignProduct) => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            const config = {
                /* OPT-139190 START */
                firstText: `Sembra che ${ decodeURIComponent(campaignProduct.name || '').toUpperCase() } stia esaurendo sul nostro shop online!`,
                secondText: `Fai <span class="${ classes.purpleText }">rifornimento</span> ora!`, /* ZEN-133390 */
                buttonText: 'ACQUISTA ORA',
                /* OPT-139190 END */
                imageSource: campaignProduct.img || '',
                productLink: campaignProduct.url || ''
            };

            self.buildCss();
            self.buildHtml(config);
        }

        Insider.campaign.custom.show(variationId);
    };

    self.buildCss = () => {
        const { customWrapper, innerWrapper, imageAndTexts, productImage, bannerTexts, text,
            goToProductButton, textImage, textfirst, closeButton, overlay, purpleText } = selectors;
        const style =
        `${ customWrapper } {
            display: flex;
            width: 450px;
            height: 450px;
            margin: 0 auto;
            position: fixed;
            top: 25%;
            z-index: 999;
            background-color: white;
            left: 37%;
        }
        ${ innerWrapper } {
            border: 8px solid #8960E8;
            margin: 20px;
            padding: 20px;
        }
        ${ imageAndTexts } {
            display: flex;
            align-items: center;
        }
        ${ productImage } {
            width: 67px;
            margin-top: 20px;
        }
        ${ bannerTexts } {
            text-align: center;
        }
        ${ textImage } {
            /*display: flex;*/
        }
        ${ textfirst } {
            margin-top: 60px;
            font-size: 25px !important;
        }
        ${ text } {
            color: #000000;
            font-size: 18px;
        }
        ${ purpleText } {
            color: #8960E8;
        }
        ${ overlay } {
            width: 1920px;
            height: 1080px;
            opacity: 0.6;
            position: fixed;
            top: 0;
            background-color: black;
            z-index: 99;
        }
        ${ closeButton } {
            font-size: 15px;
            position: relative;
            right: -437px;
            top: 0px;
            height: 15px;
            width: 15px;
            cursor: pointer;
        }
        ${ goToProductButton } {
            background-color: #8960E8;
            color: #ffffff;
            padding: 10px 15px;
            /* text-decoration: none !important; */
            font-size: 27px;
            font-weight: 600;
            white-space: nowrap;
            margin-left: 5px;
            position: relative;
            bottom: -96px;
            left: 15%;
        }
        @media screen and (max-width: 768px) {
            ${ customWrapper } {
                width: 300px;
                height: 300px;
                position: fixed;
                top: 30%;
                left: 8%;
            }
            ${ textfirst } {
                margin-top: 10px;
                font-size: 20px !important;
            }
            ${ innerWrapper } {
                border: 8px solid #8960E8;
                margin: 15px;
                padding: 2px;
                position: relative;
                left: -4px;
            }
            ${ productImage } {
                width: 50px;
                margin-top: 20px;
            }
            ${ goToProductButton } {
                bottom: -13px;
                left: 15%;
                font-size: 18px;
            }
            ${ closeButton } {
                right: -286px;
            }
        } 
        @media screen and (min-width: 600px) {
            ${ customWrapper } {
                width: 300px;
                height: 300px;
                position: fixed;
                top: 30%;
                left: 8%;
            }
            ${ textfirst } {
                margin-top: 10px;
                font-size: 20px !important;
            }
            ${ innerWrapper } {
                border: 8px solid #8960E8;
                margin: 15px;
                padding: 2px;
                position: relative;
                left: -4px;
            }
            ${ productImage } {
                width: 50px;
                margin-top: 20px;
            }
            ${ goToProductButton } {
                bottom: -13px;
                left: 15%;
                font-size: 18px;
            }
            ${ closeButton } {
                right: -286px;
            }
        }
        @media screen and (max-width: 900px) {
            ${ customWrapper } {
                top: 25% !important;
                left: 25% !important;
            }
        }
        @media screen and (max-width: 1024px) {
            ${ customWrapper } {
                top: 13% !important;
                left: 37% !important;
            }
        }
        @media screen and (min-width: 1025px) {
            ${ customWrapper } {
                left: 37% !important;
            }
        }
        @media screen and (max-width: 900px) {
            ${ customWrapper } {
                top: 25% !important;
                left: 14% !important;
            }
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = (config) => {
        const { customWrapper, innerWrapper, imageAndTexts, productImage, bannerTexts,
            text, goToProductButton, textImage, join, textfirst, closeButton, overlay } = classes;
        const { firstText, secondText, buttonText, imageSource, productLink } = config;
        const html =
        `<div class="${ customWrapper }">
            <div class="${ closeButton }">X</div>
            <div class="${ innerWrapper }">
                <div class="${ imageAndTexts }">
                    <div class="${ bannerTexts }">
                        <div class="${ textImage }">
                            <div class="${ text }">${ firstText }</div>
                            <div><img class="${ productImage }" src="${ imageSource }"></div>
                        </div>
                        <div class="${ textfirst } ${ text }">${ secondText }</div>
                    </div>
                </div>
                <a class="${ goToProductButton } ${ join }" href="${ productLink }">${ buttonText }</a>

            </div>
        </div>
        <div class="${ overlay }"></div>
        `;

        Insider.dom(selectors.appendLocation).append(html);
    };

    self.setEvents = () => {
        const { closeButton, overlay } = selectors;

        Insider.eventManager.once(`${ platform === 'web' ? 'click' : 'touchend' }.ins:close:button${ variationId }`,
            `${ closeButton }, ${ overlay }`, () => {
                self.reset();
            });
    };

    self.init();
})({});

false;
/* OPT-131420 END */