document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");
  let currentIndex = 0;

  // THỜI GIAN CHUYỂN ẢNH: 2000ms = 2 giây
  const intervalTime = 2000;

  function nextSlide() {
    // Gỡ bỏ class active ở slide hiện tại
    slides[currentIndex].classList.remove("active");

    // Chuyển sang slide tiếp theo (vòng lặp 0-1)
    currentIndex = (currentIndex + 1) % slides.length;

    // Thêm class active cho slide mới để hiện ra
    slides[currentIndex].classList.add("active");
  }

  // Thiết lập đồng hồ chạy tự động
  setInterval(nextSlide, intervalTime);

  console.log("Website Loaded. Banner switching every 2 seconds.");
});
