const scrollList = document.querySelector(".scroll-steps");
const scrollSteps = [...scrollList.children];
const readingLineRatio = 0.72;
let activeStep = -1;

function updateScrollSteps() {
  const readingLine = window.innerHeight * readingLineRatio;
  const dotOffset = parseFloat(getComputedStyle(scrollList).getPropertyValue("--track-center"));
  const current = Math.max(0, scrollSteps.findLastIndex(
    (step) => step.getBoundingClientRect().top + dotOffset <= readingLine
  ));

  if (current === activeStep) return;
  activeStep = current;
  scrollSteps.forEach((step, index) => {
    step.toggleAttribute("data-passed", index < current);
    if (index === current) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  });

  const stepDistance = scrollSteps[current].offsetTop - scrollSteps[0].offsetTop;
  const track = getComputedStyle(scrollList, "::before");
  const currentDistance = parseFloat(track.blockSize);
  const totalDistance = scrollSteps.at(-1).offsetTop - scrollSteps[0].offsetTop;
  const duration = 320 + 500 * Math.abs(stepDistance - currentDistance) / totalDistance;
  scrollList.style.setProperty("--track-duration", `${duration}ms`);
  scrollList.style.setProperty("--track-fill", `${stepDistance}px`);
}

if (!document.documentElement.dataset.demo) {
  const resizeObserver = new ResizeObserver(updateScrollSteps);
  resizeObserver.observe(scrollList);
  window.addEventListener("resize", updateScrollSteps);
  window.addEventListener("scroll", updateScrollSteps, { passive: true });
  updateScrollSteps();
}
