/* OPT-149885 START */
const href = 'https://www.samsungebiz.com/welfare/familymall/galaxybook4_review?cid=allbanner';
const image = 'https://image.useinsider.com/samsungebizcom/defaultImageLibrary/%ED%94%8C%EB%A1%9C%ED%8C%85%20PC_all-1706512985.png';
const imageText = 'Galaxy Book4 구매하신 고객님! 추가 선물을 드려요 지금 바로 확인하기';

const html =
`<div class="ins-banner-c281">
    <a class="sp-custom-c281-1" href="${ href }" data-omni-type="microsite_insider" >
        <img src="${ image }" alt="${ imageText }">
    </a>
    <div class="ins-close-button-c281">&#10005;</div>
 </div>`;

Insider.dom('.order-process.circle-steps').append(html);
/* OPT-149885 END */

/* QH-149847 START */
.ins-banner-c281 {
    position: fixed;
    top: 40%;
    right: 0px;
    z-index: 3;
}
/* QH-149847 END */
/* QH-149885 START */

.ins-close-button-c281 {
    position: absolute;
    top: 30px;
    border-radius: 30px;
    background: gray;
    color: #ffffff;
    padding: 5px;
}
/* QH-149885 END */