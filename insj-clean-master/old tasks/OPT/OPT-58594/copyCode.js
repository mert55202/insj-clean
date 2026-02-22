/* OPT-58594 START */
Insider.eventManager.once('click.ins:copy:text', previewWrapper + ' ' + helloBar.buttonSelector + ':eq(0)', function () {
    console.log('click test');
    Insider.dom('body').append('<input class="ins-copy-input-' + camp.id + '">');
    var $insCopyInput = Insider.dom('.ins-copy-input-' + camp.id);
    var copyText = (Insider.dom(previewWrapper + ' ' + helloBar.textSelector).first().text().split(/[「」]/) || [])[1];

    $insCopyInput.val(copyText);
    ($insCopyInput.getNode(0) || {}).select();
    document.execCommand('copy');
    $insCopyInput.remove();
});
/* OPT-58594 END */

// self.copyToClipboard = function (elementId) {
//     var tempElement = document.createElement('input');
//     tempElement.setAttribute('value', document.getElementById(elementId).innerHTML);
//     document.body.appendChild(tempElement);
//     tempElement.select();
//     document.execCommand('copy');
//     document.body.removeChild(tempElement);
// };