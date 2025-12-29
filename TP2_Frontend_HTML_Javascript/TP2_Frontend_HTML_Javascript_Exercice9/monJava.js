function ajouterUneTache(){
    const input=document.getElementById('tache');
    const tache=input.value.trim();
    if(tache===""){
        return;
    }
    const li=document.createElement('li');
    li.textContent=tache;
    const btnSup=document.createElement('button');
    btnSup.textContent="supprimer";
    btnSup.onclick=function(){
        li.remove();
    }
    li.appendChild(btnSup);
    document.getElementById('liste').appendChild(li);
    tache.textContent="";
    tache.focus();
}