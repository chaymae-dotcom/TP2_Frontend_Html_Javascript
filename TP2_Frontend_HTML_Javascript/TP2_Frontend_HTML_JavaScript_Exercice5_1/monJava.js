const image=document.querySelectorAll(".Carousel img");
const prev=document.getElementById("prev");
const next=document.getElementById("next");
let currentIndex=0;
function showImage(index){
    image.forEach(img => img.classList.remove("active"));
    image[index].classList.add("active");
}
function prevImage(){
    currentIndex=(currentIndex -1 + image.length)%image.length;
    showImage(currentIndex);
}
function nextImage(){
    currentIndex=(currentIndex+1)%image.length;
    showImage(currentIndex);
}
prev.addEventListener("click",prevImage);
next.addEventListener("click",nextImage);