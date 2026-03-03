
window.addEventListener("scroll", function() {
  const navbar = document.getElementById("mainNavbar");

  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }
});


const items = document.querySelectorAll(".timeline-item");

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;

  items.forEach(item => {
    const top = item.getBoundingClientRect().top;
    if(top < trigger){
      item.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const timeline = document.getElementById("timeline");

function revealTimeline(){
  const trigger = window.innerHeight * 0.85;
  const top = timeline.getBoundingClientRect().top;

  if(top < trigger){
    timeline.classList.add("visible");
  }
}

window.addEventListener("scroll", revealTimeline);
revealTimeline();


const elements = document.querySelectorAll(".fade-in");

function reveal(){
  const trigger = window.innerHeight * 0.85;
  elements.forEach(el=>{
    if(el.getBoundingClientRect().top < trigger){
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();

