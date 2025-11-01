const thumbnails = document.querySelectorAll(".thumbnail");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let nowIndex = 0;

function showImge() {
  lightboxImg.src = thumbnails[nowIndex].src;
}
thumbnails.forEach((thumbnail, index) => {
  thumbnail.addEventListener("click", () => {
    nowIndex = index;
    showImge();
    lightbox.style.display = "flex";
  });
});
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});
nextBtn.addEventListener("click", () => {
  nowIndex = (nowIndex + 1) % thumbnails.length;
  showImge();
});
prevBtn.addEventListener("click", () => {
  nowIndex = (nowIndex - 1 + thumbnails.length) % thumbnails.length;
  showImge();
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});
