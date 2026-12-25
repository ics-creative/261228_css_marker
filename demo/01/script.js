const pickupOption = document.querySelector("#add-branch");
const steps = document.querySelector(".branch");
const pickupStep = document.querySelector("#pickup").content;
const regularSteps = [...steps.children];
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const movementTiming = { duration: 280, easing: "ease-out" };
let pickupVisible = false;
let panelMotion;

function updatePickupStep(highlight = false) {
  const playMotion = highlight && motion.matches;
  const previousHeight = playMotion ? steps.getBoundingClientRect().height : 0;
  const previousTops = playMotion
    ? [...steps.children].slice(Number(pickupVisible)).map((step) => step.getBoundingClientRect().top)
    : [];
  panelMotion?.cancel();

  // リストを組み直し、親子の番号はブラウザーに振り直してもらう。
  const items = regularSteps.map((step) => step.cloneNode(true));
  const pickup = pickupOption.checked ? pickupStep.firstElementChild.cloneNode(true) : null;
  steps.replaceChildren(...(pickup ? [pickup, ...items] : items));
  pickupVisible = Boolean(pickup);

  if (playMotion) {
    const nextHeight = steps.getBoundingClientRect().height;
    const offsets = items.map((step, index) => previousTops[index] - step.getBoundingClientRect().top);
    panelMotion = steps.animate(
      [{ blockSize: `${previousHeight}px` }, { blockSize: `${nextHeight}px` }],
      movementTiming,
    );
    items.forEach((step, index) => {
      step.classList.add("shifting");
      const movement = step.animate(
        [{ transform: `translateY(${offsets[index]}px)` }, { transform: "translateY(0)" }],
        movementTiming,
      );
      movement.onfinish = () => step.classList.remove("shifting");
    });
  }

  if (highlight) {
    // チェックインと最初の小項目に注目してもらう。
    const checkIn = items[0];
    checkIn.classList.add("renumbered");
    setTimeout(() => checkIn.classList.remove("renumbered"), 1000);
  }
}

pickupOption.addEventListener("change", () => updatePickupStep(true));
updatePickupStep();
