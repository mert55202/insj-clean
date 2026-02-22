(function (self) {
    var variationId = 'c39';
    var mainWrapperClass = 'ins-top-comment-wrapper-' + variationId;

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom('.' + mainWrapperClass).remove();
    };

    self.buildHTML = function () {
        var firstCommentInfo = self.getFirstCommentInfo();

        Insider.dom('#prodimg1[index="0"], #prodimg0[index="0"]').addClass('ins-relative'); /* OPT-99170 */

        Insider.dom('#prodimg1[index="0"], #prodimg0[index="0"]')
            .append('<div class="' + mainWrapperClass + '">' +
                '<div class="ins-top-header">' +
                '<div class="ins-comment-close sp-custom-' + variationId + '-1">✖</div>' +
                '<h1><div>' + firstCommentInfo.author + '<hr></div></h1>' +
                '<h2>' + firstCommentInfo.location + '</h2>' +
                '<div class="ins-rating">' +
                '<span></span><span></span><span></span><span></span><span></span>' +
                '</div>' +
                '</div>' +
                '<div class="ins-top-content">' +
                '<span>' + firstCommentInfo.title + '</span>' +
                '<p>' + (firstCommentInfo.comment !== '' ? firstCommentInfo.comment.substr(0, 223) +
                    '...' : firstCommentInfo.comment.substr(0, 244)) + ' </p>' +
                '</div>' +
                '<div class="ins-top-content ins-top-more">' +
                '<span>ΔΕΙΤΕ ΠΕΡΙΣΣΟΤΕΡΑ ⌄</span>' + /* OPT-100223 */
                '</div>' +
                '</div>');

        self.autoCloseCommentBanner();
    };

    self.getFirstCommentInfo = function () {
        return {
            title: self.getTrimmedText('span.pr-rd-review-headline:first'),
            location: self.getTrimmedText('p.pr-rd-author-location span span:visible:first'),
            author: self.getTrimmedText('p.pr-rd-author-nickname span span:visible:first'),
            comment: self.getTrimmedText('p.pr-rd-description-text:first')
        };
    };

    self.getTrimmedText = function (selector) {
        return Insider.dom(selector).text().trim();
    };

    self.autoCloseCommentBanner = function () {
        setTimeout(function () {
            Insider.dom('.ins-comment-close').trigger('click');
        }, (100 * 1000));
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.ins' + variationId, '.ins-comment-close', function () {
            Insider.dom('.' + mainWrapperClass).fadeOut();

            setTimeout(function () {
                self.reset();
            }, 500);
        });

        /* OPT-1002223 START */
        Insider.eventManager.once('click.ins:top:comment:more', '.ins-top-more',
            function () {
                if (typeof $ === 'function') {
                    $('html, body').stop().animate({
                        scrollTop: ((Insider.dom('span.pr-rd-review-headline:first').parents('.pr-review')
                            .offset() || {}).top || 0) - 150
                    }, 500, 'swing');
                }
            });
        /* OPT-100223 END */
    };

    self.init();
})({});