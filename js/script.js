// jQuery("#js-drawer-icon").click(function(e) {
//    e.preventDefault();
//    $("#js-drawer-icon").toggleClass("is-checked");
//    $("#js-drawer-content").toggleClass("is-checked");

// });

// javaのver
document.getElementById("js-drawer-icon").addEventListener("click", function() {
   document.getElementById("js-drawer-icon").classList.toggle("is-checked");
   document.getElementById("js-drawer-content").classList.toggle("is-checked");
});
// 上のgetELementByIdはidを取得するメソッドだけど、querySelectorでも取得できる

// アコーディオン
jQuery(".js-accordion").on("click",function(e){
   e.preventDefault();

   if($(this).parent().hasClass("is-open")) {
      $(this).parent().removeClass("is-open");
      $(this).next().slideUp();
   }else {
      $(this).parent().addClass("is-open");
      $(this).next().slideDown();
   }
});


// swiper
const swiper = new Swiper('#js-gallery-swiper', {
   spaceBetween: 82,
   // Optional parameters
   // direction: 'vertical',これだと縦並びになるので削除
   loop: true,
 
   // If we need pagination
   pagination: {
     el: '#js-gallery-pagination',
   },
 
   // Navigation arrows
   navigation: {
     nextEl: '#js-gallery-prev',
     prevEl: '#js-gallery-next',
   },
});


// modal

jQuery(".js-open-modal").on("click",function(e){
   e.preventDefault();

   $("#js-about-modal")[0].showModal(); 
})
jQuery(".js-modal-close").on("click",function(e){
   e.preventDefault();

   $("#js-about-modal")[0].close();
})

// const modalOpenItems = document.querySelectorAll(".js-open-modal");
// const modalCloseItems = document.querySelectorAll(".js-modal-close");
// const aboutModal = document.querySelector("#js-about-modal");

// modalOpenItems.forEach(function(modalOpenItem){
//    modalOpenItem.addEventListener("click",function(e){
//       e.preventDefault();

//       if(aboutModal) { //aboutModalがあればという意味
//          aboutModal.showModal();
//       }
//    })
   
// });
// modalCloseItems.forEach(function(modalCloseItem){
//    modalCloseItem.addEventListener("click",function(e){
//       e.preventDefault();

//       if(aboutModal) {
//          aboutModal.close();
//       }
//    })
// });


//スムーススクロール
jQuery('a[href^="#"]').on("click",function(e){
   const speed = 1000;
   const id = $(this).attr("href");//クリックしたhrefの中を取得する
   const target = $("#"  == id ? "html" : id); //取得したhrefが#の場合(topへ戻るボタン)は
                                                 //targetをhtmlとすることで一番上へ行く様にしてる、それ以外はhrefの内容つまりidとする
   const position = $(target).offset().top;  //クリックされたtargetの上からの位置を取得


   jQuery("html,body").animate(
      {
         scrollTop:position, //positionまでスクロール
      },
      speed,
      "swing" // swing中央で最高速 or linear 同じ速度
   )
})

  //スマホの時にdrawerが開いたままスクロールしてしまうのでこれを修正
  jQuery('#js-drawer-content a[href^="#"]').on("click",function(e){  //js-drawer-contentのaタグをクリックしたときに変更
   $("#js-drawer-icon").removeClass("is-checked"); //is-checkedを外す
   $("#js-drawer-content").removeClass("is-checked");

  });


//フローティングアイテム？
jQuery(window).on("scroll",function(){
   if(100 < $(window).scrollTop()){ //100pxスクロールすると、
      $("#js-pagetop").addClass("is-show");
   }else {
      $("#js-pagetop").removeClass("is-show");
   }
})

  //javascript ver.
//   const pagetop = document.querySelector("#js-pagetop");
//   window.addEventListener("scroll",function(){
//    if(100 < this.window.scrollY) {
//       pagetop .classList.add("is-show");
//    }else {
//       pagetop .classList.remove("is-show");
//    }
//   })


//フワッと表示
  //表示領域に入ったらどうなるかを指定
const intersectionObserver = new IntersectionObserver(function(entries){ //変数名はなんでもいい。後ろが大切。
   entries.forEach(function(entry){  //IntersectionObserverに引数として指定したentriesから一つずつ取り出す
      if(entry.isIntersecting) {  //"entryが表示領域に入ったら"という意味
         entry.target.classList.add("is-in-view"); //entry.targetで操作できる様になる。表示領域に入った要素に対して、クラスを追加する
      } else {
         entry.target.classList.remove("is-in-view") //でたらクラスを外す。ただし、一度領域に入ったらそのままでいいならこの記述はいらない
      }

   })

})
  //表示領域に入ったかどうかを監視
const inViewItems = document.querySelectorAll(".js-in-view");

inViewItems.forEach(function(inViewItem) { //allで全てのやつを所得したのでforEachで一つずつに処理を入れてく
   intersectionObserver.observe(inViewItem); //上の処理に対してobserveで全ての.js-in-viewを監視できる様になる
});
