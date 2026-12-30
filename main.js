const menuToggle = document.querySelector('.toggle')
const pg1 = document.querySelector('.pg1')

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active')
  pg1.classList.toggle('active')
});

// Slideshow

document.querySelectorAll(".container.slides").forEach((slideshow) => {

  const slider = slideshow.querySelector(".slider");
  const images = slider.querySelectorAll("img");
  const next = slideshow.querySelector(".next");
  const prev = slideshow.querySelector(".prev");

  // Locate the caption container immediately
  // following this slideshow.

  const captionContainer = slideshow.nextElementSibling;

  const captions = captionContainer?.matches(".slide-captions")
    ? captionContainer.querySelectorAll(".caption")
    : [];

  let index = 0;

  if (!images.length) return;

  function updateSlideshow() {

    // Move the slideshow.

    slider.style.transform =
      `translateX(-${index * 100}%)`;

    // Update navigation buttons.

    prev.disabled = index === 0;
    next.disabled = index === images.length - 1;

    // Identify the caption for the current image.

    const captionIndex = Number(images[index].dataset.caption);

    // Display the corresponding caption.

    captions.forEach((caption, i) => {
      caption.hidden = i !== captionIndex;
    });

  }

  // Next photograph.

  next.addEventListener("click", () => {

    if (index < images.length - 1) {
      index++;
      updateSlideshow();
    }

  });

  // Previous photograph.

  prev.addEventListener("click", () => {

    if (index > 0) {
      index--;
      updateSlideshow();
    }

  });

  // Initialize slideshow.

  updateSlideshow();

});

