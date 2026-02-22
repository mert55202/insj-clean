/* eslint-disable strict */

var setArticleTitles = function () {
    var articlesElements = Insider.dom('.pure-g .m08a.pure-u-1-1.pure-u-md-1-2 a');
    var textElements = Insider.dom(helloBar.textElement);
    var linkElements = Insider.dom(helloBar.linkElement);
    var count = 0;

    articlesElements.accessNodes(function (element) {
        var url = element.href;
        var title = Insider.dom(element).find('.artTitle').text();

        textElements.nodes[count].textContent = title;
        linkElements.nodes[count].href = url;
        count++;
    });

};
