
/* ================= SIDEBAR ================= */

const menuBtn =
  document.getElementById("menuBtn");

const mobileMenuBtn =
  document.getElementById("mobileMenuBtn");

const sidebar =
  document.getElementById("sidebar");

const overlay =
  document.getElementById("overlay");

const closeBtn =
  document.getElementById("closeBtn");

/* OPEN */

function openSidebar() {

  sidebar.classList.add("active");

  overlay.classList.add("active");

  document.body.style.overflow = "hidden";
}

/* CLOSE */

function closeSidebar() {

  sidebar.classList.remove("active");

  overlay.classList.remove("active");

  document.body.style.overflow = "auto";
}

/* DESKTOP */

menuBtn.addEventListener("click", (e) => {

  e.preventDefault();

  openSidebar();
});

/* MOBILE */

mobileMenuBtn.addEventListener("click",
  openSidebar);

/* CLOSE */

closeBtn.addEventListener("click",
  closeSidebar);

overlay.addEventListener("click",
  closeSidebar);

/* ESC */

document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    closeSidebar();
  }

});






/* =========================
   SLIDER
========================= */

const slides =
  document.getElementById("slides");

const next =
  document.querySelector(".next");

const prev =
  document.querySelector(".prev");

let index = 0;

/* TOTAL SLIDES */

const totalSlides = 3;

/* UPDATE */

function updateSlider() {

  slides.style.transform =
    `translateX(-${index * 100}%)`;
}

/* NEXT */

next.addEventListener("click", () => {

  index++;

  if (index >= totalSlides) {
    index = 0;
  }

  updateSlider();
});

/* PREV */

prev.addEventListener("click", () => {

  index--;

  if (index < 0) {
    index = totalSlides - 1;
  }

  updateSlider();
});

/* AUTO SLIDE */

setInterval(() => {

  index++;

  if (index >= totalSlides) {
    index = 0;
  }

  updateSlider();

}, 5000);




const sliderTrack =
  document.getElementById("sliderTrack");

const prevBtn =
  document.getElementById("prevBtn");

const nextBtn =
  document.getElementById("nextBtn");

/* =========================
   SCROLL AMOUNT
========================= */

function getScrollAmount() {

  if (window.innerWidth < 500) {
    return 260;
  }

  if (window.innerWidth < 768) {
    return 320;
  }

  return 500;
}

/* =========================
   NEXT
========================= */

nextBtn.addEventListener("click", () => {

  sliderTrack.scrollLeft +=
    getScrollAmount();

});

/* =========================
   PREV
========================= */

prevBtn.addEventListener("click", () => {

  sliderTrack.scrollLeft -=
    getScrollAmount();

});

const pkSlider =
  document.getElementById("pkSlider");

const pkNextBtn =
  document.getElementById("pkNextBtn");

const pkPrevBtn =
  document.getElementById("pkPrevBtn");

function getPKScroll() {

  if (window.innerWidth <= 480) {

    return 180;

  }

  if (window.innerWidth <= 768) {

    return 260;

  }

  return 420;

}

pkNextBtn.addEventListener("click", () => {

  pkSlider.scrollBy({

    left: getPKScroll(),

    behavior: "smooth"

  });

});

pkPrevBtn.addEventListener("click", () => {

  pkSlider.scrollBy({

    left: -getPKScroll(),

    behavior: "smooth"

  });

});

const shopSlider =
  document.getElementById("shopSlider");

const shopNextBtn =
  document.getElementById("shopNextBtn");

const shopPrevBtn =
  document.getElementById("shopPrevBtn");

function getShopScroll() {

  if (window.innerWidth <= 480) {

    return 180;

  }

  if (window.innerWidth <= 768) {

    return 260;

  }

  return 420;

}

shopNextBtn.addEventListener("click", () => {

  shopSlider.scrollBy({

    left: getShopScroll(),

    behavior: "smooth"

  });

});

shopPrevBtn.addEventListener("click", () => {

  shopSlider.scrollBy({

    left: -getShopScroll(),

    behavior: "smooth"

  });

});


const resumeTrack =
  document.getElementById("resumeTrack");

const resumeNext =
  document.getElementById("resumeNext");

const resumePrev =
  document.getElementById("resumePrev");

function resumeScroll() {

  if (window.innerWidth <= 480) {

    return 180;

  }

  if (window.innerWidth <= 768) {

    return 300;

  }

  return 550;

}

resumeNext.addEventListener("click", () => {

  resumeTrack.scrollBy({

    left: resumeScroll(),

    behavior: "smooth"

  });

});

resumePrev.addEventListener("click", () => {

  resumeTrack.scrollBy({

    left: -resumeScroll(),

    behavior: "smooth"

  });

});

const historyTrack =
  document.getElementById("historyTrack");

const historyRightBtn =
  document.getElementById("historyRightBtn");

const historyLeftBtn =
  document.getElementById("historyLeftBtn");

/* RIGHT */

historyRightBtn.addEventListener("click", () => {

  historyTrack.scrollBy({

    left: 700,

    behavior: "smooth"

  });

});

/* LEFT */

historyLeftBtn.addEventListener("click", () => {

  historyTrack.scrollBy({

    left: -700,

    behavior: "smooth"

  });

});