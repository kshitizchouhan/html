const footer = document.querySelector(".footer");

const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      footer.classList.add("show");
    }
  },
  {
    threshold: 0.3
  }
);

observer.observe(footer);