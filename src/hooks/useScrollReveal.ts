import { useEffect } from "react";

function useScrollReveal() {
  useEffect(() => {
const elements = document.querySelectorAll(
  ".hero, .featured-project, .page-section"
);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});

    return () => observer.disconnect();
  }, []);
}

export default useScrollReveal;