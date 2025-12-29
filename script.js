/* HERO SLIDER */
const heroSlides = document.querySelectorAll(".hero__slide");
let heroIndex = 0;

function showHeroSlide(i) {
  heroSlides.forEach(s => s.classList.remove("hero__slide--active"));
  heroSlides[i].classList.add("hero__slide--active");
}

document.getElementById("heroNext").onclick = () => {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  showHeroSlide(heroIndex);
};

document.getElementById("heroPrev").onclick = () => {
  heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
  showHeroSlide(heroIndex);
};

setInterval(() => {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  showHeroSlide(heroIndex);
}, 5000);

/* Pause animations on hover (logos) */
document.querySelectorAll(".logos__track").forEach(track => {
  track.addEventListener("mouseenter", () => track.style.animationPlayState = "paused");
  track.addEventListener("mouseleave", () => track.style.animationPlayState = "running");
});
