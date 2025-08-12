// let btn = document.querySelector("button");
// let body = document.body;
// let bodydark =prompt(false);
// function darkmode(){
//     if (!bodydark) {
//         body.setAttribute("class","darkmode")
//         bodydark=true; 
//            }
//         else{
//               body.setAttribute("class","whitemod")
//               bodydark=false;
 
//     }
   
// }

// btn.addEventListener("click",darkmode);

// function darkbtn(){
//     btn.style.color='red';
// }
// btn.addEventListener("click",darkbtn);


let btn = document.getElementById("dark");
let body= document.body;
let cards= document.querySelectorAll(".card");
let btns=document.querySelectorAll(".btn");


let theames = false;
function change(){
if (!theames) {
    btn.style.color='white';
btn.style.background='#333';
body.style.background='black';
for (let i = 0; i < cards.length; i++) {
 cards[i].style.background='#8a8686ff';

    
}
for (let i = 0; i < btns.length; i++) {
    btns[i].style.background='white';
    btns[i].style.color='black';
  
}
  theames=true;

}else{
btn.style.color='black';
btn.style.background='white';
body.style.background='white';
for (let i = 0; i < cards.length; i++) {
 cards[i].style.background='white';

    
}
for (let i = 0; i < btns.length; i++) {
    btns[i].style.background='black';
    btns[i].style.color='white';
 
}
   theames=false;
}

     
    
}

btn.addEventListener('click',change);


