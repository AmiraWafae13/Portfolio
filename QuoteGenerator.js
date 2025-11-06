let Quote= document.getElementById("Quote").innerHTML;

const list = ["Be yourself; everyone else is already taken.",
        "Design and code awaken imagination, turning dreams into living art.",
      "It is better to be hated for what you are than to be loved for what you are not.",
      "Coding = Life",
      "Be the change that you wish to see in the world ",
    " 'No one learns as much about a subject as one who is forced to teach '   Peter Drucker "];

let n;
n=0;

function New(){
  document.getElementById("Quote").innerHTML= list[n];
n++;
if(n>=list.length){
  n=0;
}

}


let menu = document.querySelector(".Mobile_menu");
function change(){
menu.classList.toggle("show");
document.querySelector(".humberger-menu-icon").setAttribute("aria-expanded",expanded);
}



const Skills = [
  '<i class="fab fa-html5"></i> HTML',
  '<i class="fab fa-css3-alt"></i> CSS',
  '<i class="fab fa-js"></i> JavaScript',
  '<i class="fab fa-figma"></i> Figma'
];

    const Mydiv= document.getElementById("MySkills");

    // Mydiv.CreateElement = "<ul> MySkills </ul>";
    Mydiv.insertAdjacentHTML("beforeend","<ul id='skillsList' > <h2> My Skills </h2> </ul>");
for (let i = 0; i < Skills.length; i++) {

        document.getElementById("skillsList").
        insertAdjacentHTML("beforeend","<li>"+Skills[i] +"</li>");
    
}

