// fonction pour valider votre formulaire
function valider(){
    const nom=document.getElementById('nom');
    const email=document.getElementById("email");
    const resultat=document.getElementById('resultat');
    if(nom.value==="" || email.value ===""){
     resultat.textContent="Veuillez remplir tous les champs";
     resultat.style.color="red";  
    }else{
     resultat.textContent="Formulaire valide !";
     resultat.style.color="green";
    }
    
}