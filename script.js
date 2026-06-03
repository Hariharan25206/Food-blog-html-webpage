let currentSlide = 0;
const slides = document.querySelectorAll('.review .slide');
const totalSlides = slides.length;
const slidesWrapper = document.querySelector('.review .slides-wrapper');
let baricon = document.getElementById(bar);
let ul = document.querySelector("ul");

// Function to change slides
function showSlide(index) {
  const slideWidth = slides[0].offsetWidth; // Get the width of a single slide
  const offset = -index * slideWidth; // Calculate the offset
  
  // Apply the transform to the wrapper to shift all slides
  slidesWrapper.style.transform = `translateX(${offset}px)`;
}

// Function to move to the next slide
function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides; // Loop back to the first slide after the last one
  showSlide(currentSlide);
}

// Initial display
showSlide(currentSlide);

// Change slide every 3 seconds
setInterval(nextSlide, 3000); // Change slide every 3 seconds (3000ms)

//navbar

baricon.addEventListener("click", function(){
  ul.classList.toggle("showtime");
  if(ul.className=="showtime"){
    baricon.className ="fa-solid fa-xmark";

  }

  else{
    baricon.className ="fa-solid fa-xmark";
  }

})

let sevetheme = localStorage.getItem('theme') || 'light';
document.body.className = sevetheme;

const toogleLight = document.getElementById('toggleLight');
const toogleDark = document.getElementById('toggleDark');

toggleLight.addEventListener('click', function  (){
  document.body.className = 'light';
  localStorage.setItem('theme', 'light');
  toggleLight.classList.add('active');
  toogleDark.classList.remove('active');
});


toggleDark.addEventListener('click', function  (){
  document.body.className = 'dark';
  localStorage.setItem('theme', 'dark');
  toggleDark.classList.add('active');
  toogleLight.classList.remove('active');
});

if(sevetheme==='light'){
  toggleLight.classList.add('active');

}
else{
  toggleDark.classList.add('active');
  
}