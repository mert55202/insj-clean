setTimeout(function () {
    var url = window.location.href;
    /* OPT-74115 Start */
    var urlArray = [
        {
            id: 916682,
            url: 1162634
        },
        {
            id: 1134368,
            url: 1165749
        },
        {
            id: 1007220,
            url: 1165749
        },
        {
            id: 1006380,
            url: 1155158
        },
        {
            id: 1006415,
            url: 1155158
        },
        {
            id: 1006359,
            url: 1155158
        },
        {
            id: 31007,
            url: 1147745
        },
        {
            id: 742123,
            url: 1147745
        },
        {
            id: 1067777,
            url: 1161850
        },
        {
            id: 1028437,
            url: 1140696
        },
        {
            id: 1107075,
            url: 1162865
        },
        {
            id: 892665,
            url: 1158175
        },
        {
            id: 24533,
            url: 1158175
        },
        {
            id: 25221,
            url: 1158035
        },
        {
            id: 464195,
            url: 1152036
        },
        {
            id: 593198,
            url: 1135019
        },
        {
            id: 1119535,
            url: 1122125
        },
        {
            id: 1119542,
            url: 1122125
        },
        {
            id: 1114474,
            url: 1122125
        },
        {
            id: 1114509,
            url: 1122118
        },
        {
            id: 1114439,
            url: 1122118
        },
        {
            id: 1154913,
            url: 1154955
        },
        {
            id: 1154927,
            url: 1154955
        },
        {
            id: 1154941,
            url: 1154955
        },
        {
            id: 1154899,
            url: 1154948
        },
        {
            id: 1154920,
            url: 1154948
        },
        {
            id: 1154934,
            url: 1154948
        },
        {
            id: 1100278,
            url: 1145120
        },
        {
            id: 1104744,
            url: 1145120
        },
        {
            id: 1100299,
            url: 1145120
        },
        {
            id: 1100285,
            url: 1145120
        },
        {
            id: 14848,
            url: 1163257
        },
        {
            id: 800797,
            url: 1162011
        },
        {
            id: 380979,
            url: 1162004
        },
        {
            id: 36364,
            url: 1134536
        },
        {
            id: 989412,
            url: 1162032
        },
        {
            id: 1067518,
            url: 1161927
        },
        {
            id: 25409,
            url: 1164307
        },
        {
            id: 1084612,
            url: 1157923
        },
        {
            id: 10528,
            url: 1134571
        },
        {
            id: 29993,
            url: 1134578
        },
        {
            id: 1109140,
            url: 1146912
        },
        {
            id: 13926,
            url: 1134942
        },
        {
            id: 33033,
            url: 1162298
        },
        {
            id: 1132786,
            url: 1161934
        },
        {
            id: 412178,
            url: 1162340
        },
        {
            id: 638439,
            url: 1162354
        },
        {
            id: 1070283,
            url: 1162704
        },
        {
            id: 698828,
            url: 1128705
        },
        {
            id: 999002,
            url: 1128705
        },
        {
            id: 970540,
            url: 1162536
        },
        {
            id: 831114,
            url: 1161920
        },
        {
            id: 926034,
            url: 1152967
        },
        {
            id: 1119878,
            url: 1145078
        },
        {
            id: 1098073,
            url: 1145057
        },
        {
            id: 1051138,
            url: 1142180
        },
        {
            id: 516877,
            url: 1165658
        },
        {
            id: 13514,
            url: 1154157
        },
        {
            id: 664549,
            url: 1150097
        },
        {
            id: 1087986,
            url: 1150097
        },
        {
            id: 839276,
            url: 1095504
        },
        {
            id: 970953,
            url: 1095504
        },
        {
            id: 386117,
            url: 1168647
        },
        {
            id: 1141515,
            url: 1168647
        },
        {
            id: 1111100,
            url: 1168647
        },
        {
            id: 916689,
            url: 1162634
        },
        {
            id: 1151217,
            url: 1174109
        },
    ];
    /* OPT-74115 End */
    var builderId = 817; /* OPT-102595 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var selectorName = 'sp-custom-' + variationId;

    Insider.dom('.' + selectorName).remove();

    urlArray.some(function (item) {
        if (window.location.href.includes(item.id)) {
            Insider.dom('.e2-cta__container').before(
                '<div class="' + selectorName + '" style="color: #FFF;height: 37px !important;background-color: #F2F2F2;' +
                'padding: 20px 0px 0px 6px;font-size: 16px;font-family: Arial;margin: 15px 0;width: auto;">' +
                '   <a style="text-decoration: none; margin-top:20px !important;" href="https://www.iciparisxl.nl/p/BP_' + item.url + '">' +
                '       <span class="custom-label-c187"; style="color: #7c7c7c; background-color: #F2F2F2;">OOK BESCHIKBAAR ALS SET<img src="https://image.useinsider.com/iciparisxlnl/defaultImageLibrary/arrow-1635777560.png" style="float:right;margin-right: 10px;"></span>' +
                '</a>' +
                '</div>'
            );

            return true;
        }
    });
}, 250);