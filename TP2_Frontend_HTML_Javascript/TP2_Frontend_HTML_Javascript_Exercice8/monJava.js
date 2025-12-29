const div=document.getElementById('rectangle');
const div2=document.getElementById('rectangle2');

div.addEventListener('mouseenter',function(){
    div.style.backgroundColor="#FF0800";
});
div.addEventListener('mouseleave',function(){
    div.style.backgroundColor="#FDBCB4";
});
div2.addEventListener('mouseenter',function(){
    div2.style.backgroundColor="#7F1734";
});
div2.addEventListener('mouseleave',function(){
    div2.style.backgroundColor="#58111A";
});

