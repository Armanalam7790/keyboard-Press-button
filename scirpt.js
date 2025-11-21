// mousemove
// dblclick
// mouseenter
// mouseenter , leave


//  var main = document.querySelector(".main")
// var cr = document.querySelector(".cursor")
// console.log(cr);

//  main.addEventListener("mousemove", function (elem) {
    
//     console.log(elem.x, elem.y);
    
//     cr.style.left = elem.x + 'px'
//      cr.style.top = elem.y + 'px'
//  })


 var body = document.querySelector("body")
var h1 = document.querySelector("h1")
 body.addEventListener("keydown", function (fets) {
    console.log(fets.code);
    h1.innerHTML = fets.code
    
 })