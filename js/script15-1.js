$(document).ready(function (){
  //메뉴이동
  $('#gnb ul li a').click(function (e) {
    $.scrollTo(this.hash || 0, 1500); // 해시(#1,#2 ...)가 있는 위치, 즉, 클릭한 링크의 해시값을 갖는 섹션으로 스크롤
    e.preventDefault(); // 원래 가지고 있던 링크 기능 끄기
  });


  //마우스 휠 이동
  (function($){
        $.aniPage=function(e,type){
            if(e.originalEvent.wheelDelta > 0 || e.originalEvent.detail < 0){
                $("body, html").animate({
                    scrollTop:$(window).scrollTop()-$(window).height()
                },800,function(){
                        $.aniOk = 0;
                });
            }else{
                $("body, html").animate({
                    scrollTop:$(window).scrollTop()+$(window).height()
                },800,function(){
                        $.aniOk = 0;
                });
            }
        };''
    })(jQuery);
    $(function(){
        $('#container section').height($(window).height()); // 선택자 수정
        $.aniOk=0;
        $(window).scrollTop(0);
    });
    $(document).on("mousewheel DOMMouseScroll",function(e){
        if($.aniOk == 0){
            $.aniPage(e,e.type);
            $.aniOk = 1;
        }
    });
  });