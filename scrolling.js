
let btn = document.querySelector("#scrollUp-btn");

window.onscroll = function(){

// console.log(window.scrollY);
if(window.scrollY >= 150){
    btn.style.display = "block";
} 
else {
    btn.style.display = "none";
}  
};



btn.onclick = function(){
    
        window.scrollTo({
            left:0,
            top:0,
            behavior:"smooth"
        })


        // console.log("scrolling");
    
};
