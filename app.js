const navbar = document.querySelector(".navbar");
const topLink = document.querySelector(".top-link");
const date = document.querySelector(".date");
const navToggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

date.textContent = new Date().getFullYear();

navToggle.addEventListener("click", function () {
  links.classList.toggle("show-links");
});

window.addEventListener("scroll", function () {
  const scrollHeight = window.pageYOffset;
  const navHeight = navbar.getBoundingClientRect().height;
  if (scrollHeight > navHeight) {
    navbar.classList.add("fixed-nav");
  } else {
    navbar.classList.remove("fixed-nav");
  }
  if (scrollHeight > 500) {
    topLink.classList.add("show-link");
  } else {
    topLink.classList.remove("show-link");
  }
});

const scrollLinks = document.querySelectorAll(".scroll-link");
scrollLinks.forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const id = e.currentTarget.getAttribute("href").slice(1);
    const element = document.getElementById(id);
    const navHeight = navbar.getBoundingClientRect().height;
    const position = element.offsetTop - navHeight;
    window.scrollTo({
      left: 0,
      top: position,
    });
    links.classList.remove("show-links");
  });
});
