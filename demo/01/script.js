const pickupOption = document.querySelector("#add-branch");
const steps = document.querySelector(".branch");
const pickup = document.querySelector("#pickup").content.firstElementChild.cloneNode(true);
const regularSteps = [...steps.children];
const checkIn = regularSteps[0];
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const movementTiming = { duration: 280, easing: "ease-out" };
let animations = [];
let highlightTimer;

/** 送迎項目の追加・削除に合わせて、既存の項目と枠を移動させる。 */
function updatePickupStep(highlight = false) {
  const playMotion = highlight && motion.matches;
  const previousHeight = playMotion ? steps.getBoundingClientRect().height : 0;
  const previousTops = playMotion
    ? regularSteps.map((step) => step.getBoundingClientRect().top)
    : [];

  // 連続操作では画面上の位置を取得してから、前のアニメーションを解除する。
  animations.forEach((animation) => animation.cancel());
  regularSteps.forEach((step) => step.classList.remove("shifting"));
  animations = [];
  clearTimeout(highlightTimer);
  checkIn.classList.remove("renumbered");

  // 送迎項目を出し入れすると、親子の番号はブラウザーが振り直す。
  if (pickupOption.checked) {
    steps.prepend(pickup);
  } else {
    pickup.remove();
  }

  if (playMotion) {
    const nextHeight = steps.getBoundingClientRect().height;
    const offsets = regularSteps.map((step, index) =>
      previousTops[index] - step.getBoundingClientRect().top
    );
    animations.push(steps.animate(
      [{ height: `${previousHeight}px` }, { height: `${nextHeight}px` }],
      movementTiming,
    ));

    regularSteps.forEach((step, index) => {
      step.classList.add("shifting");
      const movement = step.animate(
        [{ transform: `translateY(${offsets[index]}px)` }, { transform: "translateY(0)" }],
        movementTiming,
      );
      movement.onfinish = () => step.classList.remove("shifting");
      animations.push(movement);
    });
  }

  if (highlight) {
    // チェックインと最初の小項目に注目してもらう。
    checkIn.classList.add("renumbered");
    highlightTimer = setTimeout(() => checkIn.classList.remove("renumbered"), 1000);
  }
}

pickupOption.addEventListener("change", () => updatePickupStep(true));
updatePickupStep();
