const toggleButton=document.querySelector(".dropdown-toggle");
const menu=document.querySelector(".dropdown-menu");
toggleButton.addEventListener("click",() =>{
    menu.classList.toggle("open");
});