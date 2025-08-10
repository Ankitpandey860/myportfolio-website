const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});
var timeout;
function firstpageanim(){
  let tl=gsap.timeline();
  tl.from("#nav",{
    y:'-10',
    opacity: 0,
    duration: 1.6,
    ease: "expo.inOut"
  })
  .to(".blem",{
    y: 0,
    delay: -1,
    ease: "expo.inOut",
    duration : 2,
    stagger  : .2
  })
 

 .from("#herofooter", {
  y: -10,
  opacity: 0,
  delay:-1,
  duration: 1.7,
  ease: "expo.inOut"
  })
  .set("#herofooter", { opacity: 1 });
}
firstpageanim();

function mousechapta(){
    //scale declare
    let xscale=1;
    let yscale=1;

    var xprev=0;
    var yprev =0;
  window.addEventListener("mousemove",function(det){
    clearTimeout(timeout);
    xscale=gsap.utils.clamp(1,1.6,det.clientX -xprev);
    yscale=gsap.utils.clamp(1,1.6,det.clientY -yprev);
    xprev=det.clientX;
    yprev=det.clientY;
    mouseroler(xscale,yscale);
    timeout=setTimeout(function(){
      document.querySelector("#minicircle").style.transform=`translate(${det.clientX}px , ${det.clientY}px)  scale(1,1)`;
    },100)
  });

}
mousechapta();
function mouseroler(xscale,yscale){
  window.addEventListener("mousemove",function(details){
  document.querySelector("#minicircle").style.transform=`translate(${details.clientX}px , ${details.clientY}px)  scale(${xscale},${yscale})`;
  });
  }


 /* document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
    });
  });

  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().top;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });
});*/
  
 document.querySelectorAll(".elem").forEach(function(elem){

  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: "power3.out",
      duration: 0.5,
    });
  });



    elem.addEventListener("mousemove",function(dets){
      var diff = dets.clientY - elem.getBoundingClientRect().top;
      diffrot = dets.clientX - rotate;
      rotate = dets.clientX;
      gsap.to(elem.querySelector("img"),{
        opacity:1,
        ease: "power3.out",
        top: diff,
        left: dets.clientX,
        rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),

        //ease: Power1.easeOut,
      })
    })
  });