const scrollList = document.querySelector(".scroll-steps");
const scrollSteps = [...scrollList.children];
let activeStep = -1;
let trackTarget = 0;

/**
 * 丸印の位置から進捗線の到達点を求め、移動距離に応じて時間を調整する。
 * @param {number} current - 現在の手順のインデックス（0始まり）。
 */
function updateTrack(current) {
  const firstTop = scrollSteps[0].offsetTop;
  const stepDistance = scrollSteps[current].offsetTop - firstTop;
  if (stepDistance === trackTarget) return;

  const currentDistance = parseFloat(getComputedStyle(scrollList, "::before").height);
  const totalDistance = scrollSteps.at(-1).offsetTop - firstTop;
  // リサイズ直後に線が旧レイアウトより長くても、時間を320〜820msに収める。
  const distanceRatio = Math.min(1, Math.abs(stepDistance - currentDistance) / totalDistance);
  const duration = 320 + 500 * distanceRatio;

  trackTarget = stepDistance;
  scrollList.style.setProperty("--track-duration", `${duration}ms`);
  scrollList.style.setProperty("--track-fill", `${stepDistance}px`);
}

/** 画面内の判定位置に合わせて、手順番号と進捗線の表示を更新する。 */
function updateScrollSteps() {
  const styles = getComputedStyle(scrollList);
  const readingLine = window.innerHeight * parseFloat(styles.getPropertyValue("--reading-line")) / 100;
  const dotOffset = parseFloat(styles.getPropertyValue("--track-center"));
  const current = Math.max(0, scrollSteps.findLastIndex(
    (step) => step.getBoundingClientRect().top + dotOffset <= readingLine
  ));

  if (current !== activeStep) {
    activeStep = current;
    scrollSteps.forEach((step, index) => {
      step.toggleAttribute("data-passed", index < current);
      if (index === current) {
        step.setAttribute("aria-current", "step");
      } else {
        step.removeAttribute("aria-current");
      }
    });
  }

  // 手順番号が同じでも、折り返しが変わると丸印の位置は変わる。
  updateTrack(current);
}

const embeddedDemo = document.documentElement.dataset.demo;
if (!embeddedDemo || embeddedDemo === "self-check-in") {
  const resizeObserver = new ResizeObserver(updateScrollSteps);
  scrollSteps.forEach((step) => resizeObserver.observe(step));
  window.addEventListener("resize", updateScrollSteps);
  window.addEventListener("scroll", updateScrollSteps, { passive: true });
  updateScrollSteps();
}
