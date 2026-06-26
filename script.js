const loader = document.querySelector(".loader");
const cursor = document.querySelector(".cursor");
const progress = document.querySelector(".progress");
const revealElements = document.querySelectorAll(".reveal");
const floatImages = document.querySelectorAll(".float-image");
const galleryTrack = document.querySelector(".gallery-track");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hide");
  }, 900);
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const percentage = (scrollTop / docHeight) * 100;

  progress.style.width = `${percentage}%`;

  floatImages.forEach((image, index) => {
    const speed = index % 2 === 0 ? 0.04 : -0.035;
    const rect = image.getBoundingClientRect();
    const movement = rect.top * speed;

    image.style.transform = `translateY(${movement}px)`;
  });
});

if (cursor) {
  window.addEventListener("mousemove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, .image, .gallery-card").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      cursor.style.width = "64px";
      cursor.style.height = "64px";
      cursor.style.background = "rgba(173, 120, 95, .12)";
    });

    item.addEventListener("mouseleave", () => {
      cursor.style.width = "18px";
      cursor.style.height = "18px";
      cursor.style.background = "transparent";
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

let isDragging = false;
let startX = 0;
let currentTranslate = 0;
let previousTranslate = 0;

if (galleryTrack) {
  galleryTrack.addEventListener("mousedown", startDrag);
  galleryTrack.addEventListener("mouseup", endDrag);
  galleryTrack.addEventListener("mouseleave", endDrag);
  galleryTrack.addEventListener("mousemove", drag);

  galleryTrack.addEventListener("touchstart", startDrag);
  galleryTrack.addEventListener("touchend", endDrag);
  galleryTrack.addEventListener("touchmove", drag);
}

function getPositionX(event) {
  return event.type.includes("mouse")
    ? event.clientX
    : event.touches[0].clientX;
}

function startDrag(event) {
  isDragging = true;
  startX = getPositionX(event);
  galleryTrack.style.cursor = "grabbing";
}

function endDrag() {
  isDragging = false;
  previousTranslate = currentTranslate;
  galleryTrack.style.cursor = "grab";
}

function drag(event) {
  if (!isDragging) return;

  const currentX = getPositionX(event);
  const difference = currentX - startX;

  currentTranslate = previousTranslate + difference;

  const maxMove = 0;
  const minMove = -galleryTrack.scrollWidth + window.innerWidth - 80;

  if (currentTranslate > maxMove) currentTranslate = maxMove;
  if (currentTranslate < minMove) currentTranslate = minMove;

  galleryTrack.style.transform = `translateX(${currentTranslate}px)`;
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});