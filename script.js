// description serials
document.querySelectorAll('.toggle-btn').forEach(button => {
  button.addEventListener('click', () => {
    const desc = button.nextElementSibling;
    desc.classList.toggle('open');
    button.textContent = desc.classList.contains('open') 
      ? 'Hide description' 
      : 'Show description';
  });
});

// movies scroll
$(document).ready(function () {

  $(".movie").css({
    opacity: 0,
    transform: "translateY(60px)"
  });

  
  $(window).on("scroll", function () {
    $(".movie").each(function () {
      const topOfElement = $(this).offset().top;
      const bottomOfWindow = $(window).scrollTop() + $(window).height();

      if (bottomOfWindow > topOfElement + 100) {
        $(this).css({
          opacity: 1,
          transform: "translateY(0)",
          transition: "all 0.7s ease"
        });
      }
    });
  });
});


// to top
$(window).scroll(function () {
  if ($(this).scrollTop() > 300) {
    $("#backToTop").fadeIn();
  } else {
    $("#backToTop").fadeOut();
  }
});

$("#backToTop").click(function () {
  $("html, body").animate({ scrollTop: 0 }, 600);
});


// big image
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".series-card img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
