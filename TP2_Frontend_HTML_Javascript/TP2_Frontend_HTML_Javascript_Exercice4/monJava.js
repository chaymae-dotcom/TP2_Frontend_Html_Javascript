// une fonction pour calculer la somme,le produit,la division des deux nombres
function calculate(operation){
    var nombre1=parseFloat(document.getElementById('Nombre1').value);
    var nombre2=parseFloat(document.getElementById('Nombre2').value);
    const resultat=document.getElementById('resultat');
    if(isNaN(nombre1)|| isNaN(nombre2)){
        resultat.textContent="Veuillez entrer des nombres valides";
        return;
    }
    var temp;
    switch(operation){
        case'+':
        temp=nombre1+nombre2;
        break;
        case'-':
        temp=nombre1-nombre2;
        break;
        case'*':
        temp=nombre1*nombre2;
        break;
        case'/':
        if(nombre2===0){
            resultat.textContent="Division par zéro impossible";
            return;
        }
        temp=nombre1/nombre2;
        break;
        default:
            resultat.textContent="Opération inconnue";
    }
    resultat.value=temp;
}