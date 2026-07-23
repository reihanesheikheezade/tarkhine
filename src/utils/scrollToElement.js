const scrollToElement = (id, extraSpace = 0) => {
  const element = document.getElementById(id);
  const navbar = document.getElementById("navbar");

  if (!element) return;

  const navbarHeight = navbar?.offsetHeight ?? 0;

  window.scrollTo({
    top:
      element.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight -
      extraSpace,
    behavior: "smooth",
  });
};

export default scrollToElement;
