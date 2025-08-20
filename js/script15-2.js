 $(document).ready(function () {
      // 메뉴 클릭 시 부드러운 스크롤
      $('#gnb ul li a').click(function (e) {
        e.preventDefault();
        const target = $(this.hash);

        if (target.length) {
          $.aniOk = 1; // 클릭 시도 중 잠금
          $('html, body').animate({
            scrollTop: target.offset().top - $('#gnb').outerHeight()
          }, 800, function () {
            $.aniOk = 0; // 스크롤 완료 후 다시 풀기
          });
        }
      });

      // 휠 이동
      (function ($) {
        $.aniPage = function (e) {
          if (e.originalEvent.wheelDelta > 0 || e.originalEvent.detail < 0) {
            $('html, body').animate({
              scrollTop: $(window).scrollTop() - $(window).height()
            }, 800, function () {
              $.aniOk = 0;
            });
          } else {
            $('html, body').animate({
              scrollTop: $(window).scrollTop() + $(window).height()
            }, 800, function () {
              $.aniOk = 0;
            });
          }
        };
      })(jQuery);

      $('#container section').height($(window).height());
      $.aniOk = 0;
      $(window).scrollTop(0);

      $(document).on('mousewheel DOMMouseScroll', function (e) {
        if ($.aniOk === 0) {
          $.aniPage(e);
          $.aniOk = 1;
        }
      });
    });