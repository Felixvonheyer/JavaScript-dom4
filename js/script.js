"use strict";

/* -------------------------------------------------
   1) SCROLL-OBSERVER: Tildel .show-animate ved scroll
--------------------------------------------------- */
const sections = document.querySelectorAll("section");

// Overvåg scroll og aktiver .show-animate på sektioner
window.onscroll = () => {
  sections.forEach((sec) => {
    const scrollDistance = window.scrollY;
    const secDistance = sec.offsetTop;

    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

/* -------------------------------------------------
   2) HOVER-EFFEKT PÅ FØRSTE SEKTION (eksempel)
--------------------------------------------------- */
const sectionOne = document.querySelector(".sec1");

if (sectionOne) {
  sectionOne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  sectionOne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}


// NYT NYT Vanilla JS

const soundCar1 = new Audio("../sound/car-engine-sound.mp3");
const soundCar2 = new Audio("../sound/car-engine-sound.mp3");
const soundCar3 = new Audio("../sound/car-engine-sound.mp3");

const carOne = document.querySelector("#car1");
const carTwo = document.querySelector("#car2");
const carThree = document.querySelector("#car3");

if (carOne) {
   car1.addEventListener("click", function() {
      soundCar1.play();
      carOne.classList.toggle("flipped");
   });
}

if (carTwo) {
   car2.addEventListener("click", function() {
      soundCar2.play();
      carTwo.classList.toggle("flipped");
   });
}

if (carThree) {
   car3.addEventListener("click", function() {
      soundCar3.play();
      carThree.classList.toggle("flipped");
   });
}