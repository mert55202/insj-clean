const config = {
    flagSrc: 'https://image.useinsider.com/maisonvn/defaultImageLibrary/image%20%2811%29-1696003484.png',
    title1Text: 'Welcome to',
    title2Text: 'Maison Online',
    detailsText: 'Đăng kí và nhận ngay ưu đãi 5% cho đơn hàng đầu tiên',
    emailLabelText: 'EMAIL',
    emailPlaceholderText: 'Email',
    phoneLabelText: 'MOBILE NUMBER',
    phonePlaceholderText: '98 876 54 32',
    countryCodeText: '+84',
    gdprTextText: 'Tôi đồng ý điều khoản và điều kiện của MSO',
    sendButtonText: 'đăng kí ngay',
    emptyEmail: 'Vui lòng điền Email',
    invalidEmail: 'Email không hợp lệ',
    emptyPhone: 'Vui lòng điền Số điện thoại',
    invalidPhone: 'Số điện thoại không hợp lệ',
    thankYouDetailText: 'Chúc mừng bạn đã nhận được ưu đãi 5% cho đơn hàng đầu tiên. Nhập ngay <b>MSOSUBSCRIBE</b>'
};

const classes = {
    coloredSquare: 'ins-colored-square',
    title1: 'ins-title1',
    title2: 'ins-title2',
    details: 'ins-details',
};

const squareHtml =
`<div class="${ classes.coloredSquare }">
    <div class="${ classes.title1 }">${ config.title1Text }</div>
    <div class="${ classes.title2 }">${ config.title2Text }</div>
    <div class="${ classes.details }">${ config.detailsText }</div>
</div>`;

Insider.dom('#ins-layout-block-wrapper-168904980283500').append(squareHtml);