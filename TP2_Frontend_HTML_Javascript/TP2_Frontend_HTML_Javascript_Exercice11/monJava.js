function chercher(){
    const text=document.getElementById("text").value.toLowerCase();
    const liste=document.getElementById("liste").getElementsByTagName("li");
    for(let i=0;i<liste.length;i++){
        const txt=liste[i].textContent.toLocaleLowerCase();
        liste[i].style.display=txt.includes(text)?"":"none";
    }

}