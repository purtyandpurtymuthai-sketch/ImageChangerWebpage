function changeImage(imagePath){
    const displayedImage=document.getElementById("default-image");
    displayedImage.style.opacity=0;
    setTimeout(()=>{
        displayedImage.src=imagePath;
        displayedImage.style.opacity=1;
    },500);
}