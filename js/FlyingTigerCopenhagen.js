$(document).ready(function(){
 panelControl();   
 popupControl();
 tickerSlider();
 navControl();
 //globalCheckboxControl();

 bagCountControl();
 wishToggle();
 //listHover();
 //detailCheckboxControl();
 //detailTabUI();
 //movePager();
})
function tickerSlider(){
    $(".tickerSlider").bxSlider({
        ticker: true,
        speed: 50000
    });
}
function panelControl(){
    var currentPanel = null;
    $("[data-panel]").click(function(){
        currentPanel = "#" + $(this).attr("data-panel");
        $(currentPanel).removeClass("closed");
        $(currentPanel).addClass("active");
    });
    $(".btnClose").click(function(){
        $(currentPanel).addClass("closed");
        $(currentPanel).removeClass("active");
        //$(currentPanel).removeClass("closed");
    });
}
function popupControl(){
    var currentPopup = null;
    $("[data-popup]").click(function(){
        currentPopup = "#" + $(this).attr("data-popup");
        $(currentPopup).addClass("active");
    });
    $(".btnClose").click(function(){
        $(currentPopup).removeClass("active");
    });
}
function navControl(){
    var nav1Depth = "nav ul li button"; // 1depth 버튼
    var headerNav = "header"; // header
    $(nav1Depth).click(function(){ // 1depth 버튼을 누르면
        $(nav1Depth).removeClass("active"); // 셋팅 초기화(다른 button 눌렀을 때 이전 active reset)
        $(this).addClass("active"); // ? 눌린 버튼 class에 active > 왜 toggleClass가 안먹히는지 여쭤보기
        $(headerNav).addClass("active"); // 동시에 header event 발동
        // active 적용된 버튼이나
        // ! header 외 다른 곳을 클릭하면 (아래에서 진행 완료)
        // active 지워져야함
    });
    $(document).on('click', function(e){ // 화면에서 클릭하면
    //$(document).click(function(){
        if(!$(e.target).closest('nav').length) {
            //e.target > 클릭 대상자의
            //.closest('nav') > 부모에 nav가 있냐 없냐 = 클릭 공간이 nav 내부였냐 외부였냐
            //length > 판별 여부에 따라 1 혹은 0
            //if(!$) > 1일 경우 실행 안함, 0일 경우 실행 함 (내부였다면 1임)
          $(nav1Depth).removeClass("active"); // active 제거
          $(headerNav).removeClass("active"); // active 제거
        }
      });
}

//function globalCheckboxControl(){
//    $('label[for^="reccContentsWish"]').click(function(){
//        $(this).toggleClass("active");
//      });
//}
function listHover(){
    // cardSlot hover event
}
function detailCheckboxControl(){
    var statusCkd = document.getElementsById('for^="reccContentsBag"');
    $('label[for^="reccContentsBag"]').click(function(){ // label을 누르면
        $(statusCkd).removeAttr("checked");

      });
}
function detailTabUI(){
    // product info TAB UI
}
function wishToggle(){
    $(".btnToggle").click(function(){
        $(this).toggleClass("active");
      });
}
function bagCountControl(){
    // !미완성 - minus 이벤트랑, 선택 대상 다시 잡아야 함
    var countValue = Number(document.querySelector('.totalCountBag').value); // 여기로 value값 뽑아오고
    var pCount = ".plusCount"; // 얘를 누르면 +1
    var mCount = ".minusCount"; // 얘를 누르면 -1 (value가 1이면 비활성화 되어야함)
    var totalCount = ".totalCountBag"; // 얘에 담아서 출력
    
    $(pCount).click(function(){ //플러스버튼 누르면
        //var countValue = document.querySelector('.totalCountBag').value;
        ++countValue; //하나씩 더해질거야
        totalCount = $(totalCount).val(countValue); //여기에 담아
        //console.log(typeof(countValue)); // number 확인용
        console.log(countValue); // 계산 확인용
    });

    $(mCount).click(function(){
        if(totalCount <= 1){ //1이거나 음수일 경우
            totalCount == 1 ; // 변동없음
        }else{ //1 이상이면
            mCount.css({
                "opacity" : "1",
                "cursor" : "pointer"
            });//버튼 활성화
            --countValue;//진행
            totalCount = $(totalCount).val(countValue); //담아
            console.log(countValue); // 계산 확인용
        }
    });
}
function movePager(){
    // !미완성
    var pageList = ".pager ol li"; //페이지 리스트
    var viewPage = 10; //보여야하는 페이지 갯수

    var nowPage = pageList.find('a.active').parent().index(); //지금 페이지가 몇페이지 인지 뽑기

    if(nowPage <=0 || nowPage >=6){ //1~6일 경우 1~10

    }else if(nowPage ==7){ //7일 경우 2~12

    }else{ //8~13일 경우 3~13
        
    }
    
}