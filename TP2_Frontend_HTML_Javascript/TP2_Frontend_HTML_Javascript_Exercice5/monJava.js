let resultat=document.getElementById('resultat');
let current="";
let operator="";
let previous="";
function afficherValeur(value){
    current += value;
    resultat.value=current;
}
function suprimer(){
    current=current.slice(0,-1);
    resultat.value=current;
}
function suprimerAll(){
    resultat.value="";
    current="";
    previous="";
}
function calculer(){
    let temp;
    let numbre1=parseFloat(previous);
    let numbre2=parseFloat(current);
    switch(operator){
        case'+':
        temp=numbre1+numbre2;
        break;
        case'-':
        temp=numbre1-numbre2;
        break;
        case'*':
        temp=numbre1*numbre2;
        break;
        case'/':
        if(numbre2===0){
            resultat.value="erreur";
        }
        temp=numbre1/numbre2;
        break;
        default:
            resultat.value="erreur";
        
    }
    resultat.value=temp;
    current=temp.toString();
    previous="";
    operator="";
}
document.querySelectorAll('button').forEach(button =>{
    button.addEventListener('click',function(){
        if(['+','-','*','/'].includes(this.textContent)){
            if(current!==''){
                operator=this.textContent;
                previous=current;
                current="";
            }
        }
    });
});
