/* OPT-103459 START */
(function (self) {
    'use strict';
  
    var builderId = Insider.browser.isMobile() ? 437 : 436; /* ZEN-90441 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
  
    var classes = {
      style: 'ins-custom-style-',
      displayNone: 'ins-display-none-',
      wrapper: 'ins-comment-wrapper-',
      contentTitle: 'ins-content-title-',
      contentContainer: 'ins-content-container-',
      starsContainer: 'ins-review-stars-container-',
      starIcon: 'ins-star-icon-',
      commentTextContainer: 'ins-comment-text-container-',
      nameText: 'ins-text-name-',
      collapsedTextContainer: 'ins-collapsed-text-container-',
      collapsedText: 'ins-collapsed-text-',
      expandedTextContainer: 'ins-expanded-text-container-',
      expandedTitle: 'ins-expanded-title-',
      expandedText: 'ins-expanded-text-',
      buttonContainer: 'ins-button-container-',
      button: 'ins-button-',
      buttonSVG: 'ins-button-svg-',
      backgroundLayer: 'ins-background-layer',
      collapsed: 'ins-collapsed-',
      moreReviews: 'ins-more-reviews-',
      goal: 'sp-custom-' + variationId + '-1'
    };
  
    Object.keys(classes).forEach(function (key) {
      if (key !== 'goal') {
        classes[key] = classes[key] + variationId;
      }
    });
  
    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
      createdSelector[key] = '.' + classes[key];
  
      return createdSelector;
    }, {
      appendElement: '.product-description.rte', /* OPT-119979 */
      partnerMoreReviews: '.yotpo-reviews-filters',
      partnerReviewElement: '.single-best-sentence',
      partnerElementToHide: '.yotpo-shoppers-say'
    });
  
    self.shouldCampaignShown = function () {
      return Insider.dom(selectors.partnerElementToHide).exists();
    };
  
    self.init = function () {
      if (!Insider.campaign.isControlGroup(variationId)) {
        self.reset();
  
        Insider.fns.onElementLoaded(selectors.partnerReviewElement, function () {
          self.setCSS();
          self.buildHTML();
          self.setEvents();
        }).listen();
      }
  
      return true;
    };
  
    self.reset = function () {
      Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
  
      Insider.dom(selectors.partnerElementToHide).removeClass(classes.displayNone);
    };
  
    self.setCSS = function () {
      const { contentTitle, starsContainer, starIcon, commentTextContainer, nameText } = selectors; /* OPT-119979 */
  
      var customStyle =
        selectors.wrapper + ' {' +
        'margin: 20px 0px;' +
        'background-color: #c4dddc;' +
        'padding: 20px;' +
        '}' +
        selectors.wrapper + ' p,' +
        selectors.wrapper + ' div {' +
        'font-family: "Gotham Book";' +
        '}' +
        selectors.wrapper + ' p {' +
        'margin: 3px;' +
        'font-size: 18px' + 
        '}' +
        selectors.contentContainer + ',' +
        selectors.backgroundLayer + ' {' +
        'padding: 5px;' +
        'display: flex;' +
        'flex-direction: column;' +
        'justify-content: center;' +
        'align-items: center;'+
        '}' +
        selectors.contentContainer + ':not(' + selectors.contentContainer + ':last-of-type)' + ' {' +
        'border-bottom: 1px solid #e3e3e3;' +
        '}' +
        /* OPT-119979 START */
        `${ contentTitle } {
          text-align: center;
          margin: 5px 0px;
          color: #333333;
          font-weight: 400;
          font-size: 16px;
          font-family: Gotham,Arial,sans-serif;
          text-transform: uppercase;
        }
        ${ starsContainer } {
          display: flex;
          margin-bottom: 15px;
        }
        ${ starIcon } {
          height: 18px;
          width: 18px;
          filter: invert(32%) sepia(100%) saturate(7500%) hue-rotate(128deg) brightness(74%) contrast(103%);
        }
        ${ commentTextContainer } > div {
          text-align: center;
          color: #051146;
        }
        ${ nameText } {
          color: #333333;
          font-size: 14px !important;
          margin: 8px 0px 20px 0px;
          font-weight: 500;
          font-family: "Open Sans" !important;
        }` + 
        /* OPT-119979 END */
        selectors.button + ' {' +
        'background-color: transparent;' +
        'border: none;' +
        'cursor: pointer;' +
        '}' +
        selectors.buttonSVG + ' {' +
        'height: 17px;' +
        'filter: invert(27%) sepia(31%) saturate(5464%) hue-rotate(189deg) brightness(100%) contrast(101%);' +
        '}' +
        selectors.collapsed + ' ' + selectors.expandedTextContainer + ',' +
        selectors.collapsed + ' ' + selectors.moreReviews + ' {' +
        'display: none;' +
        '}' +
        selectors.contentContainer + ':not(' + selectors.collapsed + ')' + ' ' + selectors.collapsedTextContainer + ' {' +
        'display: none;' +
        '}' +
        selectors.contentContainer + ':not(' + selectors.collapsed + ')' + ' ' + selectors.backgroundLayer + ' {' +
        'background-color: #c4dddc;' +
        '}' +
        selectors.contentContainer + ':not(' + selectors.collapsed + ')' + ' ' + selectors.button + ' {' +
        'transform: translateY(5px) rotate(-180deg);' +
        '}' +
        selectors.contentContainer + ':not(' + selectors.collapsed + ')' + ' ' + selectors.moreReviews + ' {' +
        'font-size: 13px;' +
        'font-weight: 700;' +
        '}' +
        selectors.expandedTitle + ' {' +
        'font-size: 14px;' +
        'font-weight: 700;' +
        '}' +
        selectors.expandedText + ' {' +
        'font-size: 14px;' +
        '}' +
        selectors.displayNone + ' {' +
        'display: none;' +
        '}';
  
      Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };
  
    self.buildHTML = function () {
      var getCommentContent = function () {
        var reviewInformation = [];
  
        Insider.dom(selectors.partnerReviewElement).nodes.forEach(function (element) {
          var $currentReview = Insider.dom(element);
  
          var commentInfo = {
            name: $currentReview.find('div.sentence-collapsed .display-name').text(),
            collapsedText: $currentReview.find('div.sentence-collapsed p.sentence').text(),
            expandedTitle: $currentReview.find('div.sentence-expanded .review-title').text(),
            expandedText: $currentReview.find('div.sentence-expanded .full-review').text()
          };
  
          reviewInformation.push(commentInfo);
        });
  
        return reviewInformation;
      };
  
      var generateStarIcon = function () {
        var starHTML =
          '<div class="' + classes.starIcon + '">' +
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">' +
          '<path d="M490.102,188.328c-1.323-3.84-4.693-6.613-8.704-7.147l-154.496-20.48L254.88,16.317c-3.584-7.232-15.509-7.232-19.093,0' +
          'l-72.021,144.384L9.27,181.181c-4.011,0.533-7.403,3.307-8.704,7.147c-1.301,3.84-0.32,8.085,2.56,10.965l113.301,113.301' +
          'L85.558,466.984c-0.789,4.011,0.747,8.085,3.989,10.581c3.243,2.475,7.637,2.88,11.243,1.067l144.555-72.277l144.555,72.277' +
          'c1.515,0.747,3.136,1.131,4.779,1.131c2.283,0,4.587-0.747,6.485-2.197c3.221-2.475,4.779-6.571,3.989-10.581l-30.869-154.389' +
          'l113.301-113.301C490.4,196.434,491.382,192.189,490.102,188.328z"/>' +
          '</svg>' +
          '</div>';
  
        return starHTML;
      };
  
      var generateExpandIcon = function () {
        var expandIconHTML =
          '<button class="' + classes.button + ' ' + classes.goal + '">' +
          '<svg class= "' + classes.buttonSVG + '" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">' +
          '<path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 ' +
          '0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/>' +
          '</svg>' +
          '</button>';
  
        return expandIconHTML;
      };
  
      var generateCommentHTML = function () {
        var currentProductReviews = getCommentContent();
        var outerCommentsHTML = '';
  
        var htmlString =
          '<div class="' + classes.contentContainer + ' ' + classes.collapsed + '" review-index = "' + 0 + '">' +
          '<div class="' + classes.backgroundLayer + '">' +
          '<div class="' + classes.starsContainer + '">' +
          generateStarIcon().repeat(5) +
          '</div>' +
          '<div class="' + classes.commentTextContainer + '">' +
          '<div class="' + classes.collapsedTextContainer + '">' +
          '<p class="' + classes.collapsedText + '">' + currentProductReviews[0].collapsedText + '</p>' +
          '</div>' +
          '<div class="' + classes.expandedTextContainer + '">' +
          '<p class="' + classes.expandedTitle + '">' + currentProductReviews[0].expandedTitle + '</p>' +
          '<p class="' + classes.expandedText + '">' + currentProductReviews[0].expandedText + '</p>' +
          '</div>' +
          '</div>' +
          '<p class="' + classes.nameText + '">' + currentProductReviews[0].name + '</p>' +
          '<div class=" ' + classes.moreReviews + ' ">' +
          '<a href="#' + Insider.dom(selectors.partnerMoreReviews).attr('id') + '" class="more-reviews">MORE REVIEWS</a>' +
          '</div>' +
          '</div>' +
          '<div class="' + classes.buttonContainer + '">' +
          generateExpandIcon() +
          '</div>' +
          '</div>';
        /*currentProductReviews.forEach(function (review, index) {
            var htmlString =
            '<div class="' + classes.contentContainer + ' ' + classes.collapsed + '" review-index = "' + index + '">' +
                '<div class="' + classes.backgroundLayer + '">' +
                    '<div class="' + classes.starsContainer + '">' +
                        generateStarIcon().repeat(5) +
                    '</div>' +
                    '<div class="' + classes.commentTextContainer + '">' +
                        '<div class="' + classes.collapsedTextContainer + '">' +
                            '<p class="' + classes.collapsedText + '">' + review.collapsedText + '</p>' +
                        '</div>' +
                        '<div class="' + classes.expandedTextContainer + '">' +
                            '<p class="' + classes.expandedTitle + '">' + review.expandedTitle + '</p>' +
                            '<p class="' + classes.expandedText + '">' + review.expandedText + '</p>' +
                        '</div>' +
                    '</div>' +
                    '<p class="' + classes.nameText + '">' + review.name + '</p>' +
                    '<div class=" ' + classes.moreReviews + ' ">' +
                        '<a href="#' + Insider.dom(selectors.partnerMoreReviews).attr('id') + '" class="more-reviews">MORE REVIEWS</a>' +
                    '</div>' +
                '</div>' +
                '<div class="' + classes.buttonContainer + '">' +
                    generateExpandIcon() +
                '</div>' +
            '</div>';
  
            outerCommentsHTML += htmlString;
        });*/
  
        return outerCommentsHTML += htmlString;
      };
  
      var outerHTML =
        '<div class="' + classes.wrapper + '">' +
        '<h3 class="' + classes.contentTitle + '">review highlight</h3>' +
        generateCommentHTML() +
        '</div>';
  
      Insider.dom(selectors.appendElement).before(outerHTML); /* OPT-119979 */
  
      Insider.dom(selectors.partnerElementToHide).addClass(classes.displayNone);
    };
  
    self.setEvents = function () {
      Insider.eventManager.once('click.button:' + variationId, selectors.button, function (event) {
        var $targetElement = Insider.dom(event.target);
  
        $targetElement.parents(selectors.contentContainer).toggleClass(classes.collapsed);
      });
    };
  
    return self.shouldCampaignShown() && self.init();
  })({});
  /* OPT-103459 END */