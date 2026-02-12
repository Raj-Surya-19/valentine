var img1=document.querySelector("#img1");
var img2=document.querySelector("#img2");
var btn=document.querySelector(".buttons");
var val=document.querySelector("#valentine");
var para=document.querySelector("#para");

function ValBtn(){
    img1.src=img2.src;
    btn.style.display="none";
    para.style.display="none";
}