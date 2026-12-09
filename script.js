const slides = document.querySelectorAll(".slide");

let currentIndex = 0;

if(slides.length > 0){
    setInterval(function(){

    slides[currentIndex].classList.remove("active");
    currentIndex++;

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    slides[currentIndex].classList.add("active");

    },5000);

}