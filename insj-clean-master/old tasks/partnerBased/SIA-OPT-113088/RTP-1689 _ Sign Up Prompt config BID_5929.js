/* OPT-73086 START */
var builderId = 5929;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

var textlanguage = Insider.systemRules.call('getLang');

var textTranslations = {
    'en_US': {
        header: 'Log-in Now',
        description: 'Sign up now to enjoy a more personalised experience'
    },
    'en_UK': {
        header: 'Log-in Now',
        description: 'Sign up now to enjoy a more personalised experience'
    },
    'id_ID': {
        header: 'Log-in Now',
        description: 'Daftar sekarang untuk menikmati pengalaman yang lebih personal'
    },
    'nl_NL': {
        header: 'Log-in Now',
        description: 'Meld u nu aan voor een meer gepersonaliseerde ervaring'
    },
    'fr_FR': {
        header: 'Log-in Now',
        description: 'Inscrivez-vous maintenant pour une expérience davantage personnalisée'
    },
    'de_DE': {
        header: 'Log-in Now',
        description: 'Melden Sie sich jetzt an, um ein noch persönlicheres Erlebnis zu genießen'
    },
    'it_IT': {
        header: 'Log-in Now',
        description: 'Iscrivietevi ora per approfittare di un\'esperienza più personalizzata'
    },
    'ja_JP': {
        header: 'Log-in Now',
        description: '今すぐ入会して、よりパーソナライズされた体験をお楽しみください'
    },
    'ko_KR': {
        header: 'Log-in Now',
        description: '지금 가입하고 더욱 맞춤화된 혜택을 알아보세요'
    },
    'pt_BR': {
        header: 'Log-in Now',
        description: 'Inscreva-se agora para desfrutar de uma experiência mais personalizada'
    },
    'ru_RU': {
        header: 'Log-in Now',
        description: 'Зарегистрируйтесь и получите персональные скидки и предложения'
    },
    'zh-cn': {
        header: 'Log-in Now',
        description: '立即注册，享受更个性化的体验'
    },
    'es_ES': {
        header: 'Log-in Now',
        description: 'Regístrese ahora para disfrutar de una experiencia más personalizada'
    },
    'th_TH': {
        header: 'Log-in Now',
        description: 'เข้าร่วมตอนนี้เพื่อเพลิดเพลินไปกับประสบการณ์เฉพาะสำหรับคุณที่มากขึ้น '
    },
    'zh_tw': {
        header: 'Log-in Now',
        description: '立即註冊，享受更個人化的體驗'
    },
    'vi_VN': {
        header: 'Log-in Now',
        description: 'Đăng ký ngay để tận hưởng những trải nghiệm được cá nhân hóa'
    }
};

if (!Insider.campaign.isControlGroup(variationId) &&
    Insider.fns.isFunction(Insider.__external.createMiniPopupRTP1689)) {
    Insider.__external.createMiniPopupRTP1689({
        builderId: builderId,
        variationId: variationId,
        header: (textTranslations[textlanguage].header || textTranslations['en_US'].header),
        description: (textTranslations[textlanguage].description || textTranslations['en_US'].description),
        icon: '/saar5/images/svg/icon-members.svg'
    });
}

if ((Insider.storage.localStorage.get('sp-camp-' + variationId) || {}).closed) {
    false;
} else {
    true;
}
/* OPT-73086 END */