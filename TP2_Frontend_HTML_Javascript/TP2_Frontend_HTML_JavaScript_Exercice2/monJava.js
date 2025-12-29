let est=true;
// une fonction pour afficher et marsquer une phrase
function afficherEtMasquer(){
    const resultat=document.getElementById("resultat");
if(est){
    resultat.textContent="Bury what we cannot take";
    resultat.style.color="green";
    resultat.style.fontSize="30px";
}else{
    resultat.textContent="";
}
est=!est;
}
