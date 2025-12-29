let secondes=0;
function mettreAJourChrono(){
    secondes++;
    document.getElementById('timer').textContent=secondes;
}
setInterval(mettreAJourChrono,1000);