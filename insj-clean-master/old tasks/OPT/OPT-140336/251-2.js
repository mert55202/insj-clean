/* OPT-128410 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 252 : 251;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const exitIntentEventNamespace = `mouseout.exit:intent:${ variationId }`;
    const dummyLeadCollectionBuilderId = 654;
    let dialCodePrefix = '+55';

    const { classes, selectors, style } = Insider.__external.customLeadConfig128410;

    self.exitIntended = () => {
        if (!isMobile) {
            Insider.eventManager.once(exitIntentEventNamespace, window, (event) => {
                if (!event.toElement && !event.relatedTarget && event.clientY <= 0) {
                    if (Insider.fns.isNull(Insider.storage.localStorage.get(`sp-camp-${ variationId }`))) {
                        self.init();
                    }
                }
            });
            Insider.eventManager.off(exitIntentEventNamespace);

        } else {
            const onFastScroll = () => {
                let previousScrollTop = 0;
                const scrollThreshold = 100;

                document.body.addEventListener('scroll', () => {
                    const currentScrollTop = document.documentElement.scrollTop || document.body.scrollTop;

                    if (currentScrollTop < previousScrollTop &&
                        (previousScrollTop - currentScrollTop) > scrollThreshold) {
                        self.init();
                    }

                    previousScrollTop = currentScrollTop;
                });
            };

            if (Insider.fns.isNull(Insider.storage.localStorage.get(`sp-camp-${ variationId }`))) {
                onFastScroll(() => {
                    self.init();
                });
            }
        }
    };

    self.init = () => {
        if (!isControlGroup && variationId &&
            Insider.fns.isObject(Insider.__external.customLeadConfig128410) &&
            Insider.__external.customLeadConfig128410.classes &&
            Insider.__external.customLeadConfig128410.style &&
            Insider.__external.customLeadConfig128410.selectors) {
            self.reset();
            self.setCss();
            self.buildHtml();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { styleSelector, wrapper } = selectors;

        Insider.dom(`${ styleSelector }, ${ wrapper }`).remove();
    };

    self.setCss = () => {
        Insider.dom('<style>').addClass(classes.styleSelector).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, closeButton, mainTitle, formField, countryList,
            countryPreferred, divider, selectedFlag, flag, phoneInput,
            container, checkboxField, highlight, flagContainer, flagBox,
            countryName, dialCode, flagWrapper,
            arrow, overlay
        } = classes;

        const formConfig = {
            mainTitle: 'E-book Gratuito</strong> - Saiba como turbinar sua carreira apostando em um dos perfis profissionais mais valorizados do mercado!',
            name: 'Nome completo*',
            email: 'E-mail*',
            phone: 'WhatsApp*',
            phonePlaceholder: 'Ex: 11981846227',
            interestHeader: 'Qual área você tem interesse?',
            select: 'Selecione',
            interestFirst: 'Ainda não sei',
            interestSecond: 'Saúde',
            interestThird: 'Gestão e Negócios',
            interestFourth: 'Marketing e Comunicação',
            interestFifth: 'Arte e Design',
            interestSixth: 'Empreendedorismo e Inovação',
            interestSeventh: 'Tecnologia',
            interestEighth: 'Alimentos e Bebidas',
            interestNinth: 'Desenvolvimento Pessoal',
            interestTenth: 'Contabilidade',
            interestEleventh: 'Recursos Humanos',
            interestTwelfth: 'Beleza e Estética',
            interestThirteenth: 'Educação',
            interestFourteenth: 'Serviços e Manutenção',
            checkBoxOptin: 'Aceito receber informações via WhatsApp e E-mail',
            submitText: 'Receber E-book',
            brazilFlag: 'https://cdn.jsdelivr.net/npm/svg-country-flags@1.2.10/svg/br.svg',
            brCode: 'br',
            usCode: 'us',
            gbCode: 'gb',
            gbPrefix: '+44',
            usPrefix: '+1',
            usCountry: 'United States',
            gbCountry: 'United Kingdom'
        };

        const countries = [{
            name: 'Afghanistan',
            cca2: 'af',
            dialCode: '93'
        }, {
            name: 'Aland Islands',
            cca2: 'ax',
            dialCode: '358'
        }, {
            name: 'Albania',
            cca2: 'al',
            dialCode: '355'
        }, {
            name: 'Algeria',
            cca2: 'dz',
            dialCode: '213'
        }, {
            name: 'American Samoa',
            cca2: 'as',
            dialCode: '1',
        }, {
            name: 'Andorra',
            cca2: 'ad',
            dialCode: '376'
        }, {
            name: 'Angola',
            cca2: 'ao',
            dialCode: '244'
        }, {
            name: 'Anguilla',
            cca2: 'ai',
            dialCode: '1',
        }, {
            name: 'Antigua and Barbuda',
            cca2: 'ag',
            dialCode: '1',
        }, {
            name: 'Argentina',
            cca2: 'ar',
            dialCode: '54'
        }, {
            name: 'Armenia',
            cca2: 'am',
            dialCode: '374'
        }, {
            name: 'Aruba',
            cca2: 'aw',
            dialCode: '297'
        }, {
            name: 'Ascension Island',
            cca2: 'ac',
            dialCode: '247'
        }, {
            name: 'Australia',
            cca2: 'au',
            dialCode: '61'
        }, {
            name: 'Austria',
            cca2: 'at',
            dialCode: '43'
        }, {
            name: 'Azerbaijan',
            cca2: 'az',
            dialCode: '994'
        }, {
            name: 'Bahamas',
            cca2: 'bs',
            dialCode: '1',
        }, {
            name: 'Bahrain',
            cca2: 'bh',
            dialCode: '973'
        }, {
            name: 'Bangladesh',
            cca2: 'bd',
            dialCode: '880'
        }, {
            name: 'Barbados',
            cca2: 'bb',
            dialCode: '1',
        }, {
            name: 'Belarus',
            cca2: 'by',
            dialCode: '375'
        }, {
            name: 'Belgium',
            cca2: 'be',
            dialCode: '32'
        }, {
            name: 'Belize',
            cca2: 'bz',
            dialCode: '501'
        }, {
            name: 'Benin',
            cca2: 'bj',
            dialCode: '229'
        }, {
            name: 'Bermuda',
            cca2: 'bm',
            dialCode: '1',
        }, {
            name: 'Bhutan',
            cca2: 'bt',
            dialCode: '975'
        }, {
            name: 'Bolivia',
            cca2: 'bo',
            dialCode: '591'
        }, {
            name: 'Bosnia and Herzegovina',
            cca2: 'ba',
            dialCode: '387'
        }, {
            name: 'Botswana',
            cca2: 'bw',
            dialCode: '267'
        }, {
            name: 'Brazil',
            cca2: 'br',
            dialCode: '55'
        }, {
            name: 'British Indian Ocean Territory',
            cca2: 'io',
            dialCode: '246'
        }, {
            name: 'Brunei Darussalam',
            cca2: 'bn',
            dialCode: '673'
        }, {
            name: 'Bulgaria',
            cca2: 'bg',
            dialCode: '359'
        }, {
            name: 'Burkina Faso',
            cca2: 'bf',
            dialCode: '226'
        }, {
            name: 'Burundi',
            cca2: 'bi',
            dialCode: '257'
        }, {
            name: 'Cambodia',
            cca2: 'kh',
            dialCode: '855'
        }, {
            name: 'Cameroon',
            cca2: 'cm',
            dialCode: '237'
        }, {
            name: 'Canada',
            cca2: 'ca',
            dialCode: '1',
        }, {
            name: 'Cape Verde',
            cca2: 'cv',
            dialCode: '238'
        }, {
            name: 'Caribbean Netherlands',
            cca2: 'bq',
            dialCode: '599'
        }, {
            name: 'Cayman Islands',
            cca2: 'ky',
            dialCode: '1',
        }, {
            name: 'Central African Republic',
            cca2: 'cf',
            dialCode: '236'
        }, {
            name: 'Chad',
            cca2: 'td',
            dialCode: '235'
        }, {
            name: 'Chile',
            cca2: 'cl',
            dialCode: '56'
        }, {
            name: 'China',
            cca2: 'cn',
            dialCode: '86'
        }, {
            name: 'Christmas Island',
            cca2: 'cx',
            dialCode: '61'
        }, {
            name: 'Cocos (Keeling) Islands',
            cca2: 'cc',
            dialCode: '61'
        }, {
            name: 'Colombia',
            cca2: 'co',
            dialCode: '57'
        }, {
            name: 'Comoros',
            cca2: 'km',
            dialCode: '269'
        }, {
            name: 'Congo (DRC)',
            cca2: 'cd',
            dialCode: '243'
        }, {
            name: 'Congo (Republic)',
            cca2: 'cg',
            dialCode: '242'
        }, {
            name: 'Cook Islands',
            cca2: 'ck',
            dialCode: '682'
        }, {
            name: 'Costa Rica',
            cca2: 'cr',
            dialCode: '506'
        }, {
            name: 'Côte d\'Ivoire',
            cca2: 'ci',
            dialCode: '225'
        }, {
            name: 'Croatia',
            cca2: 'hr',
            dialCode: '385'
        }, {
            name: 'Cuba',
            cca2: 'cu',
            dialCode: '53'
        }, {
            name: 'Curaçao',
            cca2: 'cw',
            dialCode: '599'
        }, {
            name: 'Cyprus',
            cca2: 'cy',
            dialCode: '357'
        }, {
            name: 'Czech Republic',
            cca2: 'cz',
            dialCode: '420'
        }, {
            name: 'Denmark',
            cca2: 'dk',
            dialCode: '45'
        }, {
            name: 'Djibouti',
            cca2: 'dj',
            dialCode: '253'
        }, {
            name: 'Dominica',
            cca2: 'dm',
            dialCode: '1',
        }, {
            name: 'Dominican Republic',
            cca2: 'do',
            dialCode: '1',
        }, {
            name: 'Ecuador',
            cca2: 'ec',
            dialCode: '593'
        }, {
            name: 'Egypt',
            cca2: 'eg',
            dialCode: '20'
        }, {
            name: 'El Salvador',
            cca2: 'sv',
            dialCode: '503'
        }, {
            name: 'Equatorial Guinea',
            cca2: 'gq',
            dialCode: '240'
        }, {
            name: 'Eritrea',
            cca2: 'er',
            dialCode: '291'
        }, {
            name: 'Estonia',
            cca2: 'ee',
            dialCode: '372'
        }, {
            name: 'Ethiopia',
            cca2: 'et',
            dialCode: '251'
        }, {
            name: 'Falkland Islands (Islas Malvinas)',
            cca2: 'fk',
            dialCode: '500'
        }, {
            name: 'Faroe Islands',
            cca2: 'fo',
            dialCode: '298'
        }, {
            name: 'Fiji',
            cca2: 'fj',
            dialCode: '679'
        }, {
            name: 'Finland',
            cca2: 'fi',
            dialCode: '358'
        }, {
            name: 'France',
            cca2: 'fr',
            dialCode: '33'
        }, {
            name: 'French Guiana',
            cca2: 'gf',
            dialCode: '594',
        }, {
            name: 'French Polynesia',
            cca2: 'pf',
            dialCode: '689'
        }, {
            name: 'Gabon',
            cca2: 'ga',
            dialCode: '241'
        }, {
            name: 'Gambia',
            cca2: 'gm',
            dialCode: '220'
        }, {
            name: 'Georgia',
            cca2: 'ge',
            dialCode: '995'
        }, {
            name: 'Germany',
            cca2: 'de',
            dialCode: '49'
        }, {
            name: 'Ghana',
            cca2: 'gh',
            dialCode: '233'
        }, {
            name: 'Gibraltar',
            cca2: 'gi',
            dialCode: '350'
        }, {
            name: 'Greece',
            cca2: 'gr',
            dialCode: '30'
        }, {
            name: 'Greenland',
            cca2: 'gl',
            dialCode: '299'
        }, {
            name: 'Grenada',
            cca2: 'gd',
            dialCode: '1',
        }, {
            name: 'Guadeloupe',
            cca2: 'gp',
            dialCode: '590'
        }, {
            name: 'Saint Pierre and Miquelon',
            cca2: 'pm',
            dialCode: '508',
        }, {
            name: 'Saint Helena, Ascension and Tristan Da Cunha',
            cca2: 'sh',
            dialCode: '290'
        }, {
            name: 'Guam',
            cca2: 'gu',
            dialCode: '1',
            prefixes: [
                '671',
            ]
        }, {
            name: 'Guatemala',
            cca2: 'gt',
            dialCode: '502'
        }, {
            name: 'Guernsey',
            cca2: 'gg',
            dialCode: '44'
        }, {
            name: 'Guinea',
            cca2: 'gn',
            dialCode: '224'
        }, {
            name: 'Guinea-Bissau',
            cca2: 'gw',
            dialCode: '245'
        }, {
            name: 'Guyana',
            cca2: 'gy',
            dialCode: '592'
        }, {
            name: 'Haiti',
            cca2: 'ht',
            dialCode: '509'
        }, {
            name: 'Honduras',
            cca2: 'hn',
            dialCode: '504'
        }, {
            name: 'Hong Kong',
            cca2: 'hk',
            dialCode: '852'
        }, {
            name: 'Hungary',
            cca2: 'hu',
            dialCode: '36'
        }, {
            name: 'Iceland',
            cca2: 'is',
            dialCode: '354'
        }, {
            name: 'India',
            cca2: 'in',
            dialCode: '91'
        }, {
            name: 'Indonesia',
            cca2: 'id',
            dialCode: '62'
        }, {
            name: 'Iran',
            cca2: 'ir',
            dialCode: '98'
        }, {
            name: 'Iraq',
            cca2: 'iq',
            dialCode: '964'
        }, {
            name: 'Ireland',
            cca2: 'ie',
            dialCode: '353'
        }, {
            name: 'Isle of Man',
            cca2: 'im',
            dialCode: '44'
        }, {
            name: 'Israel',
            cca2: 'il',
            dialCode: '972'
        }, {
            name: 'Italy',
            cca2: 'it',
            dialCode: '39',
        }, {
            name: 'Jamaica',
            cca2: 'jm',
            dialCode: '1',
        }, {
            name: 'Japan',
            cca2: 'jp',
            dialCode: '81'
        }, {
            name: 'Jersey',
            cca2: 'je',
            dialCode: '44'
        }, {
            name: 'Jordan',
            cca2: 'jo',
            dialCode: '962'
        }, {
            name: 'Kazakhstan',
            cca2: 'kz',
            dialCode: '7'
        }, {
            name: 'Kenya',
            cca2: 'ke',
            dialCode: '254'
        }, {
            name: 'Kiribati',
            cca2: 'ki',
            dialCode: '686'
        }, {
            name: 'Kuwait',
            cca2: 'kw',
            dialCode: '965'
        }, {
            name: 'Kyrgyzstan',
            cca2: 'kg',
            dialCode: '996'
        }, {
            name: 'Laos',
            cca2: 'la',
            dialCode: '856'
        }, {
            name: 'Latvia',
            cca2: 'lv',
            dialCode: '371'
        }, {
            name: 'Lebanon',
            cca2: 'lb',
            dialCode: '961'
        }, {
            name: 'Lesotho',
            cca2: 'ls',
            dialCode: '266'
        }, {
            name: 'Liberia',
            cca2: 'lr',
            dialCode: '231'
        }, {
            name: 'Libya',
            cca2: 'ly',
            dialCode: '218'
        }, {
            name: 'Liechtenstein',
            cca2: 'li',
            dialCode: '423'
        }, {
            name: 'Lithuania',
            cca2: 'lt',
            dialCode: '370'
        }, {
            name: 'Luxembourg',
            cca2: 'lu',
            dialCode: '352'
        }, {
            name: 'Macao',
            cca2: 'mo',
            dialCode: '853'
        }, {
            name: 'Macedonia',
            cca2: 'mk',
            dialCode: '389'
        }, {
            name: 'Madagascar',
            cca2: 'mg',
            dialCode: '261'
        }, {
            name: 'Malawi',
            cca2: 'mw',
            dialCode: '265'
        }, {
            name: 'Malaysia',
            cca2: 'my',
            dialCode: '60'
        }, {
            name: 'Maldives',
            cca2: 'mv',
            dialCode: '960'
        }, {
            name: 'Mali',
            cca2: 'ml',
            dialCode: '223'
        }, {
            name: 'Malta',
            cca2: 'mt',
            dialCode: '356'
        }, {
            name: 'Marshall Islands',
            cca2: 'mh',
            dialCode: '692'
        }, {
            name: 'Martinique',
            cca2: 'mq',
            dialCode: '596'
        }, {
            name: 'Mauritania',
            cca2: 'mr',
            dialCode: '222'
        }, {
            name: 'Mauritius',
            cca2: 'mu',
            dialCode: '230'
        }, {
            name: 'Mayotte',
            cca2: 'yt',
            dialCode: '262'
        }, {
            name: 'Mexico',
            cca2: 'mx',
            dialCode: '52'
        }, {
            name: 'Micronesia',
            cca2: 'fm',
            dialCode: '691'
        }, {
            name: 'Moldova',
            cca2: 'md',
            dialCode: '373'
        }, {
            name: 'Monaco',
            cca2: 'mc',
            dialCode: '377'
        }, {
            name: 'Mongolia',
            cca2: 'mn',
            dialCode: '976'
        }, {
            name: 'Montenegro',
            cca2: 'me',
            dialCode: '382'
        }, {
            name: 'Montserrat',
            cca2: 'ms',
            dialCode: '1',
        }, {
            name: 'Morocco',
            cca2: 'ma',
            dialCode: '212'
        }, {
            name: 'Mozambique',
            cca2: 'mz',
            dialCode: '258'
        }, {
            name: 'Myanmar (Burma)',
            cca2: 'mm',
            dialCode: '95'
        }, {
            name: 'Namibia',
            cca2: 'na',
            dialCode: '264'
        }, {
            name: 'Nauru',
            cca2: 'nr',
            dialCode: '674'
        }, {
            name: 'Nepal',
            cca2: 'np',
            dialCode: '977'
        }, {
            name: 'Netherlands',
            cca2: 'nl',
            dialCode: '31'
        }, {
            name: 'New Caledonia',
            cca2: 'nc',
            dialCode: '687'
        }, {
            name: 'New Zealand',
            cca2: 'nz',
            dialCode: '64'
        }, {
            name: 'Nicaragua',
            cca2: 'ni',
            dialCode: '505'
        }, {
            name: 'Niger',
            cca2: 'ne',
            dialCode: '227'
        }, {
            name: 'Nigeria',
            cca2: 'ng',
            dialCode: '234'
        }, {
            name: 'Niue',
            cca2: 'NU',
            dialCode: '683'
        }, {
            name: 'Norfolk Island',
            cca2: 'NF',
            dialCode: '672'
        }, {
            name: 'North Korea',
            cca2: 'kp',
            dialCode: '850'
        }, {
            name: 'Norway',
            cca2: 'no',
            dialCode: '47'
        }, {
            name: 'Oman',
            cca2: 'om',
            dialCode: '968'
        }, {
            name: 'Pakistan',
            cca2: 'pk',
            dialCode: '92'
        }, {
            name: 'Palau',
            cca2: 'pw',
            dialCode: '680'
        }, {
            name: 'Palestinian Territory',
            cca2: 'ps',
            dialCode: '970'
        }, {
            name: 'Panama',
            cca2: 'pa',
            dialCode: '507'
        }, {
            name: 'Papua New Guinea',
            cca2: 'pg',
            dialCode: '675'
        }, {
            name: 'Paraguay',
            cca2: 'py',
            dialCode: '595'
        }, {
            name: 'Peru',
            cca2: 'pe',
            dialCode: '51'
        }, {
            name: 'Philippines',
            cca2: 'ph',
            dialCode: '63'
        }, {
            name: 'Poland',
            cca2: 'pl',
            dialCode: '48'
        }, {
            name: 'Portugal',
            cca2: 'pt',
            dialCode: '351'
        }, {
            name: 'Puerto Rico',
            cca2: 'pr',
            dialCode: '1',
        }, {
            name: 'Qatar',
            cca2: 'qa',
            dialCode: '974'
        }, {
            name: 'Réunion',
            cca2: 're',
            dialCode: '262'
        }, {
            name: 'Saint Barthelemy',
            cca2: 'bl',
            dialCode: '590',
        }, {
            name: 'Romania',
            cca2: 'ro',
            dialCode: '40'
        }, {
            name: 'Russian Federation',
            cca2: 'ru',
            dialCode: '7'
        }, {
            name: 'Rwanda',
            cca2: 'rw',
            dialCode: '250'
        }, {
            name: 'Saint Kitts and Nevis',
            cca2: 'kn',
            dialCode: '1',
        }, {
            name: 'Saint Lucia',
            cca2: 'lc',
            dialCode: '1',
        }, {
            name: 'Saint Martin (Saint-Martin',
            cca2: 'mf',
            dialCode: '590'
        }, {
            name: 'Saint Vincent and the Grenadines',
            cca2: 'vc',
            dialCode: '1',
        }, {
            name: 'Samoa',
            cca2: 'ws',
            dialCode: '685'
        }, {
            name: 'San Marino',
            cca2: 'sm',
            dialCode: '378'
        }, {
            name: 'São Tomé and Príncipe',
            cca2: 'st',
            dialCode: '239'
        }, {
            name: 'Saudi Arabia',
            cca2: 'sa',
            dialCode: '966'
        }, {
            name: 'Senegal',
            cca2: 'sn',
            dialCode: '221'
        }, {
            name: 'Serbia',
            cca2: 'rs',
            dialCode: '381'
        }, {
            name: 'Seychelles',
            cca2: 'sc',
            dialCode: '248'
        }, {
            name: 'Sierra Leone',
            cca2: 'sl',
            dialCode: '232'
        }, {
            name: 'Singapore',
            cca2: 'sg',
            dialCode: '65'
        }, {
            name: 'Slovakia',
            cca2: 'sk',
            dialCode: '421'
        }, {
            name: 'Slovenia',
            cca2: 'si',
            dialCode: '386'
        }, {
            name: 'Solomon Islands',
            cca2: 'sb',
            dialCode: '677'
        }, {
            name: 'Somalia',
            cca2: 'so',
            dialCode: '252'
        }, {
            name: 'South Africa',
            cca2: 'za',
            dialCode: '27'
        }, {
            name: 'South Korea',
            cca2: 'kr',
            dialCode: '82'
        }, {
            name: 'South Sudan',
            cca2: 'ss',
            dialCode: '211'
        }, {
            name: 'Spain',
            cca2: 'es',
            dialCode: '34'
        }, {
            name: 'Sri Lanka',
            cca2: 'lk',
            dialCode: '94'
        }, {
            name: 'Sudan',
            cca2: 'sd',
            dialCode: '249'
        }, {
            name: 'Suriname',
            cca2: 'sr',
            dialCode: '597'
        }, {
            name: 'Swaziland',
            cca2: 'sz',
            dialCode: '268'
        }, {
            name: 'Sweden',
            cca2: 'se',
            dialCode: '46'
        }, {
            name: 'Switzerland',
            cca2: 'ch',
            dialCode: '41'
        }, {
            name: 'Syrian Arab Republic',
            cca2: 'sy',
            dialCode: '963'
        }, {
            name: 'Taiwan, Province of China',
            cca2: 'tw',
            dialCode: '886'
        }, {
            name: 'Tajikistan',
            cca2: 'tj',
            dialCode: '992'
        }, {
            name: 'Tanzania',
            cca2: 'tz',
            dialCode: '255'
        }, {
            name: 'Thailand',
            cca2: 'th',
            dialCode: '66'
        }, {
            name: 'Timor-Leste',
            cca2: 'tl',
            dialCode: '670'
        }, {
            name: 'Togo',
            cca2: 'tg',
            dialCode: '228'
        }, {
            name: 'Tokelau',
            cca2: 'tk',
            dialCode: '690'
        }, {
            name: 'Tonga',
            cca2: 'to',
            dialCode: '676'
        }, {
            name: 'Trinidad and Tobago',
            cca2: 'tt',
            dialCode: '1',
            prefixes: [
                '868',
            ]
        }, {
            name: 'Tristan da Cunha',
            cca2: 'ta',
            dialCode: '290'
        }, {
            name: 'Tunisia',
            cca2: 'tn',
            dialCode: '216'
        }, {
            name: 'Turkey',
            cca2: 'tr',
            dialCode: '90'
        }, {
            name: 'Turkmenistan',
            cca2: 'tm',
            dialCode: '993'
        }, {
            name: 'Turks and Caicos Islands',
            cca2: 'tc',
            dialCode: '1',
            prefixes: [
                '649',
            ]
        }, {
            name: 'Tuvalu',
            cca2: 'tv',
            dialCode: '688'
        }, {
            name: 'Uganda',
            cca2: 'ug',
            dialCode: '256'
        }, {
            name: 'Ukraine',
            cca2: 'ua',
            dialCode: '380'
        }, {
            name: 'United Arab Emirates',
            cca2: 'ae',
            dialCode: '971'
        }, {
            name: 'United Kingdom',
            cca2: 'gb',
            dialCode: '44'
        }, {
            name: 'United States',
            cca2: 'us',
            dialCode: '1'
        }, {
            name: 'Uruguay',
            cca2: 'uy',
            dialCode: '598'
        }, {
            name: 'Uzbekistan',
            cca2: 'uz',
            dialCode: '998'
        }, {
            name: 'Vanuatu',
            cca2: 'vu',
            dialCode: '678'
        }, {
            name: 'Vatican City',
            cca2: 'va',
            dialCode: '379'
        }, {
            name: 'Venezuela',
            cca2: 've',
            dialCode: '58'
        }, {
            name: 'Viet Nam',
            cca2: 'vn',
            dialCode: '84'
        }, {
            name: 'Virgin Islands (British)',
            cca2: 'vg',
            dialCode: '1',
        }, {
            name: 'Virgin Islands (U.S.)',
            cca2: 'vi',
            dialCode: '1',
        }, {
            name: 'Wallis and Futuna',
            cca2: 'wf',
            dialCode: '681'
        }, {
            name: 'Western Sahara',
            cca2: 'eh',
            dialCode: '212'
        }, {
            name: 'Yemen',
            cca2: 'ye',
            dialCode: '967'
        }, {
            name: 'Zambia',
            cca2: 'zm',
            dialCode: '260'
        }, {
            name: 'Zimbabwe',
            cca2: 'zw',
            dialCode: '263'
        }];
        let countriesOptionsHtml = '';

        Object.values(countries).forEach((countryInfo) => {
            countriesOptionsHtml +=
            `<li class="${ countryPreferred }">
                <div class="${ flagBox }">
                    <div class="${ flag } ${ countryInfo.cca2 }"></div>
                </div>
                <span name="${ countryInfo.cca2 }" class="${ countryName }">${ countryInfo.name }</span>
                <span class="${ dialCode }">+${ countryInfo.dialCode }</span>
            </li>`;
        });

        const leadCollectionHtml =
        `<form class="${ wrapper }">
            <div class="${ container }">
                <button class="${ closeButton }">X</button>
                <h1 class="${ mainTitle }"><strong class="${ highlight }">${ formConfig.mainTitle }</h1>
                <div class="${ formField }">
                    <label for="nome">${ formConfig.name }</label>
                    <input type="text" id="nome" required>
                </div>
                <div class="${ formField }">
                    <label>${ formConfig.email }</label>
                    <input type="email" id="email" required>
                </div>
                <label for="phone">${ formConfig.phone }</label>
                <div class="${ flagWrapper }">
                    <div class="${ flagContainer }">
                        <div class="${ selectedFlag }">
                            <div class="${ flag } ${ formConfig.brCode }"></div>
                            <div class="${ arrow }"></div>
                        </div>
                    </div>
                    <ul class="${ countryList }">
                        <li class="${ countryPreferred }">
                            <div class="${ flagBox }">
                                <div class="${ flag } ${ formConfig.usCode }"></div>
                            </div>
                            <span name="${ formConfig.gbCode }" class="${ countryName }">
                                ${ formConfig.gbCountry }
                            </span>
                            <span class="${ dialCode }">${ formConfig.usPrefix }</span>
                        </li>
                        <li class="${ countryPreferred }">
                            <div class="${ flagBox }">
                                <div class="${ flag } ${ formConfig.gbCode }"></div>
                            </div>
                            <span name="${ formConfig.gbCode }" class="${ countryName }">
                                ${ formConfig.usCountry }
                            </span>
                            <span class="${ dialCode }">${ formConfig.gbPrefix }</span>
                        </li>
                        <li class="${ divider }"></li>
                        ${ countriesOptionsHtml }
                    </ul>
                    <input class="${ phoneInput }" type="tel" placeholder="${ formConfig.phonePlaceholder }"
                    maxlength="11" pattern="[0-9]*" autocomplete="off" required>
                </div>
                <div class="${ formField }">
                    <label>${ formConfig.interestHeader }</label>
                    <select required>
                        <option>${ formConfig.interestFirst }</option>
                        <option>${ formConfig.interestSecond }</option>
                        <option>${ formConfig.interestThird }</option>
                        <option>${ formConfig.interestFourth }</option>
                        <option>${ formConfig.interestFifth }</option>
                        <option>${ formConfig.interestSixth }</option>
                        <option>${ formConfig.interestSeventh }</option>
                        <option>${ formConfig.interestEighth }</option>
                        <option>${ formConfig.interestNinth }</option>
                        <option>${ formConfig.interestTenth }</option>
                        <option>${ formConfig.interestEleventh }</option>
                        <option>${ formConfig.interestTwelfth }</option>
                        <option>${ formConfig.interestThirteenth }</option>
                        <option>${ formConfig.interestFourteenth }</option>
                    </select>
                </div>
                <div class="${ checkboxField }">
                    <input type="checkbox" required>
                    <label for="marcar">${ formConfig.checkBoxOptin }</a>.</label>
                </div>
                <div class="${ formField }">
                    <input type="submit" value="${ formConfig.submitText }">
                </div>
            </div>
            ${ (!isMobile ? `<div class="${ overlay }"></div>` : '') }
        </form>`;

        Insider.dom(leadCollectionHtml).appendTo('body');
    };

    self.setEvents = () => {
        const { countriesWrapper, headerFlag, flag, countryPreferred, countryName, selectedFlag, dialCode, flagWrapper,
            flagContainer, countryList, closeButton, overlay, formField, checkboxField } = selectors;

        Insider.eventManager.once(`click.dropdown:${ variationId }`, flagContainer, () => {
            Insider.dom(countryList).addClass('active');
        });

        Insider.eventManager.once(`click.country:element:${ variationId }`, `${ countryPreferred }`,
            (event) => {
                const shortCode = Insider.dom(event.target).closest(countryPreferred).find(countryName).attr('name');

                dialCodePrefix = Insider.dom(event.target).closest(countryPreferred).find(dialCode).text();

                Insider.dom(`${ selectedFlag } > ${ flag }` ).attr('class', `${ classes.flag } ${ shortCode }`);
                Insider.dom(headerFlag).attr('src', Insider.dom(event.target)
                    .closest(countriesWrapper).find(flag).attr('src'));
                Insider.dom(countryList).removeClass('active');
            });

        Insider.eventManager.once(`click.close:dropdown:${ variationId }`, 'body', (event) => {
            if (!Insider.dom(event.target).closest(flagWrapper).exists()) {
                Insider.dom(countryList).removeClass('active');
            }
        });

        Insider.eventManager.once(`click.close:lead:${ variationId }`, `${ closeButton }, ${ overlay }`, () => {
            self.reset();

            Insider.campaign.info.storeCloseLog(variationId);
            Insider.campaign.info.updateCampaignCookie({ closed: true },
                Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });

        Insider.eventManager.once(`click.submit:lead:${ variationId }`, `${ formField } input[type="submit"]`,
            (event) => {
                event.preventDefault();
                event.stopPropagation();
                self.validateForm();
            });
    };

    self.validateForm = () => {
        const { formField, phoneInput, checkboxField } = selectors;

        const dataConfig = {
            name: (Insider.dom(`${ formField } input[type="text"]`).nodes[0] || {}).value,
            email: (Insider.dom(`${ formField } input[type="email"]`).nodes[0] || {}).value,
            phone: dialCodePrefix + (Insider.dom(phoneInput).nodes[0] || {}).value,
            emailOptin: (Insider.dom(`${ checkboxField } input[type="checkbox"]`).nodes[0] || {}).checked,
            smsOptinText: 'I would like to be contacted with the latest news, offers and information via SMS. See our Privacy Policy.',
            whatsAppOptinText: 'I would like to be contacted with the latest news, offers and information via WhatsApp. See our Privacy Policy.',
            emailOptinText: 'I would like to be contacted with the latest news, offers and information via Email.',
            optionText: Insider.dom(`${ formField } select`).val() || ''
        };

        if (dataConfig.name && dataConfig.email && dataConfig.phone && dataConfig.emailOptin) {
            /* OPT-131428 START */
            Insider.storage.localStorage.set({
                name: 'ins-curso-interesse-storage-131428',
                value: Insider.dom(`.ins-form-field-${ variationId } option:selected`).text(),
                expires: 60
            });
            /* OPT-131428 END */
            self.sendData(dataConfig);
            self.sendJoinLog();
            self.changeSuccessLead(); /* OPT-131859 */
        }

    };

    self.sendData = (dataConfig) => {
        const inputIdConfig = {
            name: isMobile ? '16890942428941' : '16890942428940',
            email: isMobile ? '15452221711091' : '15452221711090',
            phone: isMobile ? '15454057406531' : '15454057406530',
            smsOptin: isMobile ? '16890943135821' : '16890943135820',
            whatsAppOptin: isMobile ? '16890943285631' : '16890943285630',
            emailOptin: isMobile ? '16890942974791' : '16890942974790',
            option: isMobile ? '16891677943171' : '16891677943172'
        };

        const leadData = {
            form_data: [
                {
                    type: 'text',
                    id: inputIdConfig.name,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.name,
                            text: dataConfig.name,
                            type: 'text',
                            inputType: 'na'
                        }
                    ],
                    questionId: inputIdConfig.name,
                },
                {
                    type: 'text',
                    id: inputIdConfig.email,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.email,
                            text: dataConfig.email,
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: inputIdConfig.email,
                },
                {
                    type: 'text',
                    id: inputIdConfig.smsOptin,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.smsOptin,
                            text: dataConfig.smsOptinText,
                            type: 'checkbox',
                            inputType: 'sms-opt-in'
                        }
                    ],
                    questionId: inputIdConfig.smsOptin,
                },
                {
                    type: 'text',
                    id: inputIdConfig.whatsAppOptin,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.whatsAppOptin,
                            text: dataConfig.whatsAppOptinText,
                            type: 'checkbox',
                            inputType: 'whatsapp-opt-in'
                        }
                    ],
                    questionId: inputIdConfig.whatsAppOptin,
                },
                {
                    type: 'text',
                    id: inputIdConfig.emailOptin,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.emailOptin,
                            text: dataConfig.emailOptinText,
                            type: 'checkbox',
                            inputType: 'email-opt-in'
                        }
                    ],
                    questionId: inputIdConfig.emailOptin,
                },
                {
                    type: 'text',
                    id: inputIdConfig.phone,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.phone,
                            text: dataConfig.phone,
                            type: 'text',
                            inputType: 'tel'
                        }
                    ],
                    questionId: inputIdConfig.phone,
                },
                {
                    type: 'text',
                    id: inputIdConfig.option,
                    text: '',
                    options: [
                        {
                            id: inputIdConfig.option,
                            text: dataConfig.optionText,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: inputIdConfig.option,
                },
            ],
            uid: Insider.getUserId(),
            is_frameless: true,
            campaign_id: dummyLeadCollectionBuilderId,
            source: window.location.href,
            platform: isMobile ? 'mobile' : 'web',
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            partner_doie: false,
            personalization_idoie: false,

        };

        fetch(`https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`, {
            headers: {
                'partner': Insider.partner.name,
                'content-type': 'application/json',
            },
            body: Insider.fns.stringify(leadData),
            method: 'POST',
            mode: 'cors',
            credentials: 'omit'
        }).then(() => {
            Insider.eventManager.dispatch('leadCollection:userData:sent', {
                campaignId: dummyLeadCollectionBuilderId,
                formData: leadData.form_data,
            });
        });

        self.updateAttributes(dataConfig);
    };

    self.updateAttributes = (dataConfig) => {
        const payload = {
            partner: Insider.partner.name,
            source: 'web',
            users: [{
                insider_id: Insider.getUserId(),
                attributes: {
                    na: dataConfig.name,
                    em: dataConfig.email,
                    pn: dataConfig.phone,
                    so: true,
                    wbo: true,
                    eo: true
                }
            }]
        };

        fetch('https://unification.useinsider.com/api/attribute/v1/update', {
            body: JSON.stringify(payload),
            method: 'POST',
        });
    };

    self.sendJoinLog = () => {
        Insider.campaign.custom.storeJoinLog(variationId);
        Insider.campaign.custom.updateCampaignCookie({
            joined: true
        }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
    };

    /* OPT-131859 START */
    self.changeSuccessLead = () => {
        const successConfig = {
            title: 'Obrigado!',
            description: ' - Por favor, verifique seu e-mail.'
        };

        const successHtml =
            `<strong class="${ classes.highlight }">${ successConfig.title }</strong>
            ${ successConfig.description }`;

        Insider.dom(selectors.mainTitle).html(successHtml);
    };
    /* OPT-131859 END */

    self.exitIntended();
})({});

false;
/* OPT-128410 END */