/*1페이지 */
$(".box").mouseover(function(){
 $(this).find("video").get(0).play();
})
$(".box").mouseout(function(){
 $(this).find("video").get(0).pause();
})

/*2페이지 */
$(".box1").click(function(){
 $(".page1").addClass("active")
 $(".page1").find("video").get(0).play();
})
$(".box2").click(function(){
 $(".page2").addClass("active")
 $(".page2").find("video").get(0).play();
})
$(".box3").click(function(){
 $(".page3").addClass("active")
 $(".page3").find("video").get(0).play();
})
$(".box4").click(function(){
 $(".page4").addClass("active")
 $(".page4").find("video").get(0).play();
})


$(".close").click(function(){
 $(".page").removeClass("active")
 $(".page").find("video").get(0).pause();
})
