const scrollWindow = document.querySelector(".scroll-window");
const scrollList = scrollWindow.querySelector(".scroll-steps");
const steps = [...scrollList.children];
const standalone = document.documentElement.classList.contains("standalone");
const scroller = standalone ? document.scrollingElement : scrollWindow;
const scrollEventTarget = standalone ? document : scrollWindow;
let activeStep = 0;

function updateTrack() {
  const lastReached = steps[Math.min(activeStep, steps.length - 1)];
  scrollList.style.setProperty("--track-fill", (lastReached.offsetTop - steps[0].offsetTop) + "px");
}

function updateScrollSteps() {
  // 手順の先頭がスナップする位置を基準に、現在の手順を求める。
  const scrollPadding = parseFloat(getComputedStyle(scroller).scrollPaddingBlockStart);
  const viewportTop = standalone ? 0 : scrollWindow.getBoundingClientRect().top;
  const readingLine = viewportTop + scrollPadding + 1;
  const scrollEnd = scroller.scrollHeight - scroller.clientHeight;
  const pastLast = scroller.scrollTop >= scrollEnd - 1;
  const current = pastLast
    ? steps.length
    : Math.max(0, steps.findLastIndex((step) => step.getBoundingClientRect().top <= readingLine));
  if (activeStep === current) return;

  activeStep = current;
  steps.forEach((step, index) => {
    step.toggleAttribute("data-passed", index < current);
    if (index === current) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  });
  updateTrack();
}

const trackResizeObserver = new ResizeObserver(updateTrack);
steps.forEach((step) => trackResizeObserver.observe(step));
scrollEventTarget.addEventListener("scrollend", updateScrollSteps);
