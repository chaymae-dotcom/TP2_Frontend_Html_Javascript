let est=true;
// la fonction pour changer la couleur du div
function changer(){
    const div=document.getElementById("monDiv");
    if(est){
        div.style.backgroundColor="#FE6F5E";
    }else{
        div.style.backgroundColor="#660000";
    }
    est=!est;
}